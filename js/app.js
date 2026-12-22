// Lógica interactiva del Dashboard Sudeste Asiático 2027

(function () {
  const DEFAULT_DEPART = "2027-07-16";
  const DEFAULT_RETURN = "2027-08-06";

  const state = {
    scenarioId: "six-cities",
    departDate: DEFAULT_DEPART,
    returnDate: DEFAULT_RETURN,
    roomMode: "triple", // "triple" | "split"
    intlFlightId: "us-hub",
    bagMode: "20kg", // "20kg" | "carryon"
    fxRate: TRIP_DATA.meta.defaultExchangeRate,
    itineraryFilter: "all",
    activeCityId: "sgn",
    hotelCompareCityId: null,
    selectedHotels: {}, // { [cityId]: hotelId } — overrides base hotel per city
    customNights: {} // { [cityId]: number } — overrides nights per city
  };

  // Utilidades de fechas dinámicas (sin problemas de zona horaria usando mediodía UTC)
  const MONTHS_ES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const DAYS_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  function parseIsoDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  }

  function addDays(dateObj, days) {
    const d = new Date(dateObj.getTime());
    d.setUTCDate(d.getUTCDate() + days);
    return d;
  }

  function diffDays(a, b) {
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function fmtShortDate(d, includeYear = false) {
    const day = d.getUTCDate();
    const mon = MONTHS_ES[d.getUTCMonth()];
    return includeYear ? `${day} ${mon} ${d.getUTCFullYear()}` : `${day} ${mon}`;
  }

  function fmtDayDate(d) {
    return `${DAYS_ES[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS_ES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }

  function fmtRangeDates(startD, endD) {
    const sameMonth = startD.getUTCMonth() === endD.getUTCMonth() && startD.getUTCFullYear() === endD.getUTCFullYear();
    if (sameMonth) {
      return `${startD.getUTCDate()} – ${endD.getUTCDate()} ${MONTHS_ES[endD.getUTCMonth()]} ${endD.getUTCFullYear()}`;
    }
    return `${fmtShortDate(startD)} – ${fmtShortDate(endD, true)}`;
  }

  function getSeasonalAdvice(departIso) {
    const d = parseIsoDate(departIso);
    const m = d.getUTCMonth() + 1; // 1..12
    const buyStart = addDays(d, -240);
    const buyEnd = addDays(d, -150);
    const visaWindow = addDays(d, -25);
    const buyStr = `${MONTHS_ES[buyStart.getUTCMonth()]} ${buyStart.getUTCFullYear()} – ${MONTHS_ES[buyEnd.getUTCMonth()]} ${buyEnd.getUTCFullYear()}`;
    const visaStr = fmtShortDate(visaWindow, true);

    if (m >= 11 || m <= 2) {
      return {
        season: "Temporada Seca / Alta (Nov–Feb)",
        weather: "Clima fresco y seco ideal en Bangkok, Chiang Mai, Angkor y Phuket; en Koh Samui puede llover en nov–dic.",
        priceTip: "Vuelos y hoteles suelen subir +15% a +25% (especialmente dic–ene). Reservar con máxima anticipación.",
        buyWindow: buyStr,
        visaDate: visaStr,
        badgeClass: "badge-amber"
      };
    }
    if (m >= 3 && m <= 5) {
      return {
        season: "Temporada Cálida / Intermedia (Mar–May)",
        weather: "Muy soleado y seco (33–38 °C). En abril se celebra Songkran (Año Nuevo Tailandés). Mar calmo en ambas costas.",
        priceTip: "Tarifas intermedias con buenas ofertas hoteleras fuera de Semana Santa / Songkran.",
        buyWindow: buyStr,
        visaDate: visaStr,
        badgeClass: "badge-cyan"
      };
    }
    return {
      season: "Verano / Temporada Verde (Jun–Oct)",
      weather: "Lluvias breves vespertinas en Bangkok/Phuket (monzón Andamán), pero Koh Samui en temporada seca y Angkor verde espectacular.",
      priceTip: "Hoteles en Asia más económicos; vuelos internacionales en temporada alta escolar (jul–ago).",
      buyWindow: buyStr,
      visaDate: visaStr,
      badgeClass: "badge-emerald"
    };
  }

  // Redistribuir noches proporcionalmente si el usuario cambia la duración total
  function allocateNights(baseDests, targetNights) {
    const baseTotal = baseDests.reduce((a, d) => a + d.nights, 0);
    if (targetNights === baseTotal) return baseDests.map((d) => d.nights);

    // Mantener fija 1 noche en Anaheim si es Escenario E
    const fixedLax = baseDests[0] && baseDests[0].id === "lax";
    const poolDests = fixedLax ? baseDests.slice(1) : baseDests;
    const poolTarget = Math.max(poolDests.length, fixedLax ? targetNights - 1 : targetNights);
    const poolBase = poolDests.reduce((a, d) => a + d.nights, 0);

    const raw = poolDests.map((d) => (d.nights / poolBase) * poolTarget);
    const floors = raw.map((v) => Math.max(1, Math.floor(v)));
    let diff = poolTarget - floors.reduce((a, b) => a + b, 0);

    // Repartir sobrante a los decimales más altos (o quitar de los mayores si diff < 0)
    const orderIdx = raw
      .map((v, i) => ({ i, frac: v - Math.floor(v), val: floors[i] }))
      .sort((a, b) => (diff > 0 ? b.frac - a.frac : b.val - a.val));

    let guard = 0;
    while (diff !== 0 && guard < 100) {
      for (const item of orderIdx) {
        if (diff === 0) break;
        if (diff > 0) {
          floors[item.i] += 1;
          diff -= 1;
        } else if (floors[item.i] > 1) {
          floors[item.i] -= 1;
          diff += 1;
        }
      }
      guard += 1;
    }

    return fixedLax ? [1, ...floors] : floors;
  }

  function applyDynamicDates(raw, scenarioId) {
    const depD = parseIsoDate(state.departDate);
    const retD = parseIsoDate(state.returnDate);
    const totalCalDays = Math.max(7, diffDays(depD, retD) + 1);
    const isDisney = scenarioId === "six-cities-disney";
    // En Escenario E llegan a LAX la misma noche (depD), duermen 1n, vuelan a Asia día +1 y llegan día +3 (total noches = retD - depD - 2)
    // En el resto, llegan a Asia depD + 2 días (total noches = retD - (depD + 2))
    const arrivalD = addDays(depD, isDisney ? 0 : 2);
    const effectiveNights = Math.max(
      raw.destinations.length,
      isDisney ? diffDays(depD, retD) - 2 : diffDays(arrivalD, retD)
    );

    const hasCustomNights =
      scenarioId === state.scenarioId &&
      Object.keys(state.customNights).length > 0;

    const newNightsArr = hasCustomNights
      ? raw.destinations.map((d) =>
          typeof state.customNights[d.id] === "number"
            ? state.customNights[d.id]
            : d.nights
        )
      : allocateNights(raw.destinations, effectiveNights);

    let cursor = new Date(arrivalD.getTime());
    const destinations = raw.destinations.map((d, idx) => {
      const n = newNightsArr[idx];
      const start = new Date(cursor.getTime());
      const end = addDays(start, n);
      cursor = isDisney && idx === 0 ? addDays(end, 2) : new Date(end.getTime());
      return {
        ...d,
        nights: n,
        dates: fmtRangeDates(start, end),
        startDateObj: start,
        endDateObj: end
      };
    });

    const computedReturnD = destinations.length > 0 ? destinations[destinations.length - 1].endDateObj : retD;
    const finalRetD = hasCustomNights ? computedReturnD : retD;
    const finalCalDays = Math.max(7, diffDays(depD, finalRetD) + 1);

    // Actualizar fechas de vuelos internos según el checkout de cada ciudad origen
    const asiaDests = destinations.filter((d) => !d.excludeFromAsiaMap);
    const internalFlights = raw.internalFlights.map((f, idx) => {
      const originDest = asiaDests[idx];
      const flightDateStr = originDest ? fmtDayDate(originDest.endDateObj) : f.date;
      return { ...f, date: flightDateStr };
    });

    // Actualizar fechas reales en el itinerario día por día
    const itinerary = raw.itinerary.map((item, idx) => {
      const itemDate = idx === raw.itinerary.length - 1 ? finalRetD : addDays(depD, idx);
      return {
        ...item,
        date: fmtDayDate(itemDate)
      };
    });

    return {
      ...raw,
      destinations,
      internalFlights,
      itinerary,
      tripStats: {
        departDateObj: depD,
        arrivalDateObj: isDisney ? depD : arrivalD,
        returnDateObj: finalRetD,
        totalNights: destinations.reduce((a, d) => a + d.nights, 0),
        totalCalDays: finalCalDays
      }
    };
  }

  function syncUrlParams() {
    try {
      const url = new URL(window.location.href);
      const letterMap = {
        "six-cities": "A",
        "five-cities": "B",
        "six-cities-ultra": "C",
        "six-cities-cnx-end": "D",
        "six-cities-disney": "E",
        "budget-6500-no-us": "F",
        "six-cities-no-us-smart-bag": "G",
        "antigravity-signature": "H",
        "five-cities-no-kul-cnx-end": "I"
      };
      url.searchParams.set("escenario", letterMap[state.scenarioId] || "A");
      url.searchParams.set("salida", state.departDate);
      url.searchParams.set("regreso", state.returnDate);
      const customEntries = Object.entries(state.customNights);
      if (customEntries.length > 0) {
        url.searchParams.set(
          "noches",
          customEntries.map(([k, v]) => `${k}:${v}`).join(",")
        );
      } else {
        url.searchParams.delete("noches");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignorar en file://
    }
  }

  function loadUrlParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      const esc = (params.get("escenario") || "").toUpperCase();
      const idByLetter = {
        A: "six-cities",
        B: "five-cities",
        C: "six-cities-ultra",
        D: "six-cities-cnx-end",
        E: "six-cities-disney",
        F: "budget-6500-no-us",
        G: "six-cities-no-us-smart-bag",
        H: "antigravity-signature",
        I: "five-cities-no-kul-cnx-end"
      };
      if (idByLetter[esc]) {
        state.scenarioId = idByLetter[esc];
        if (state.scenarioId === "six-cities-ultra" || state.scenarioId === "six-cities-disney") {
          state.intlFlightId = "lax-hack";
        } else if (
          state.scenarioId === "budget-6500-no-us" ||
          state.scenarioId === "six-cities-no-us-smart-bag" ||
          state.scenarioId === "antigravity-signature" ||
          state.scenarioId === "five-cities-no-kul-cnx-end"
        ) {
          state.intlFlightId = "turkish-ist";
        }
      }
      const sal = params.get("salida");
      const reg = params.get("regreso");
      if (sal && /^\d{4}-\d{2}-\d{2}$/.test(sal)) state.departDate = sal;
      if (reg && /^\d{4}-\d{2}-\d{2}$/.test(reg)) state.returnDate = reg;
      const nochesParam = params.get("noches");
      if (nochesParam) {
        nochesParam.split(",").forEach((pair) => {
          const [cid, val] = pair.split(":");
          const num = parseInt(val, 10);
          if (cid && !isNaN(num) && num >= 1 && num <= 10) {
            state.customNights[cid] = num;
          }
        });
      }
    } catch {
      // Ignorar
    }
  }

  function getHotelOptionsForDest(dest) {
    const baseOpt = {
      id: "base",
      isBase: true,
      name: dest.hotel.name,
      zone: dest.hotel.zone,
      coords: dest.hotelCoords,
      rating: dest.hotel.rating,
      triplePriceNightUsd: dest.hotel.triplePriceNightUsd,
      doublePlusSingleNightUsd: dest.hotel.doublePlusSingleNightUsd,
      roomConfig: dest.hotel.roomConfig,
      url: dest.hotel.url
    };
    const extras = (TRIP_DATA.budgetHotelCatalog && TRIP_DATA.budgetHotelCatalog[dest.id]) || [];
    // Evitar duplicado exacto por nombre si un escenario ya usa uno económico como base (ej. F/G)
    const filteredExtras = extras.filter(
      (e) => e.name.toLowerCase() !== baseOpt.name.toLowerCase()
    );
    return [baseOpt, ...filteredExtras];
  }

  function getEffectiveHotel(dest) {
    const opts = getHotelOptionsForDest(dest);
    const chosenId = state.selectedHotels[dest.id];
    if (!chosenId) return opts[0];
    return opts.find((o) => o.id === chosenId) || opts[0];
  }

  let map;
  let routeLayerGroup;
  let hotelMarkers = {};

  function getActiveData(scenarioId = state.scenarioId) {
    const sc = TRIP_DATA.scenarios[scenarioId];
    let raw;
    if (scenarioId === "five-cities") {
      raw = { meta: sc, destinations: sc.destinations, internalFlights: sc.internalFlights, visas: sc.visas, itinerary: sc.itinerary };
    } else if (scenarioId === "six-cities-cnx-end") {
      raw = { meta: sc, destinations: sc.destinations, internalFlights: sc.internalFlights, visas: TRIP_DATA.visas, itinerary: sc.itinerary };
    } else if (scenarioId === "six-cities-disney") {
      raw = { meta: sc, destinations: sc.destinations, internalFlights: TRIP_DATA.internalFlights, visas: TRIP_DATA.visas, itinerary: sc.itinerary };
    } else if (scenarioId === "budget-6500-no-us") {
      const five = TRIP_DATA.scenarios["five-cities"];
      raw = { meta: sc, destinations: sc.destinations, internalFlights: five.internalFlights, visas: five.visas, itinerary: five.itinerary };
    } else if (scenarioId === "six-cities-no-us-smart-bag") {
      raw = { meta: sc, destinations: sc.destinations, internalFlights: sc.internalFlights, visas: TRIP_DATA.visas, itinerary: TRIP_DATA.itinerary };
    } else if (scenarioId === "antigravity-signature" || scenarioId === "five-cities-no-kul-cnx-end") {
      raw = { meta: sc, destinations: sc.destinations, internalFlights: sc.internalFlights, visas: sc.visas, itinerary: sc.itinerary };
    } else {
      raw = { meta: sc, destinations: TRIP_DATA.destinations, internalFlights: TRIP_DATA.internalFlights, visas: TRIP_DATA.visas, itinerary: TRIP_DATA.itinerary };
    }
    return applyDynamicDates(raw, scenarioId);
  }

  // Utilidades de formato
  const fmtUsd = (n) =>
    "$" + Math.round(n).toLocaleString("en-US") + " USD";

  const fmtMxn = (usd) =>
    "$" + Math.round(usd * state.fxRate).toLocaleString("es-MX") + " MXN";

  // 1. Inicializar Mapa Leaflet (Dark Matter)
  function initMap() {
    map = L.map("route-map", {
      center: [12.0, 102.0],
      zoom: 5,
      scrollWheelZoom: true
    });

    const primaryTiles = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, OpenStreetMap",
        maxZoom: 18
      }
    ).addTo(map);

    let fallbackLoaded = false;
    primaryTiles.on("tileerror", () => {
      if (fallbackLoaded) return;
      fallbackLoaded = true;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(map);
    });

    routeLayerGroup = L.layerGroup().addTo(map);
    renderMapLayers();
  }

  function renderMapLayers() {
    if (!map || !routeLayerGroup) return;
    routeLayerGroup.clearLayers();
    hotelMarkers = {};

    const active = getActiveData();
    const mapDestinations = active.destinations.filter((d) => !d.excludeFromAsiaMap);
    const routeCoords = mapDestinations.map((d) => d.coords);

    const lineColorMap = {
      "six-cities": "#38bdf8",
      "five-cities": "#10b981",
      "six-cities-ultra": "#f59e0b",
      "six-cities-cnx-end": "#818cf8",
      "six-cities-disney": "#f43f5e",
      "budget-6500-no-us": "#14b8a6",
      "six-cities-no-us-smart-bag": "#06b6d4",
      "antigravity-signature": "#fbbf24",
      "five-cities-no-kul-cnx-end": "#a855f7"
    };
    const pinColorMap = {
      "six-cities": "#0284c7",
      "five-cities": "#059669",
      "six-cities-ultra": "#d97706",
      "six-cities-cnx-end": "#6366f1",
      "six-cities-disney": "#e11d48",
      "budget-6500-no-us": "#0d9488",
      "six-cities-no-us-smart-bag": "#0891b2",
      "antigravity-signature": "#d97706",
      "five-cities-no-kul-cnx-end": "#9333ea"
    };

    // Línea secuencial principal
    L.polyline(routeCoords, {
      color: lineColorMap[state.scenarioId] || "#38bdf8",
      weight: 3,
      opacity: 0.88,
      dashArray: "8, 8"
    }).addTo(routeLayerGroup);

    // Marcadores de ciudad + marcadores diferenciados de hotel
    mapDestinations.forEach((dest) => {
      const cityIcon = L.divIcon({
        className: "custom-city-pin",
        html: `<div style="
          width:26px;height:26px;border-radius:50%;
          background:${pinColorMap[state.scenarioId] || "#0284c7"};color:#fff;font-weight:700;font-size:12px;
          display:grid;place-items:center;border:2px solid #e0f2fe;
          box-shadow:0 0 12px rgba(56,189,248,0.75);
        ">${dest.order}</div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });

      const cityMarker = L.marker(dest.coords, { icon: cityIcon, zIndexOffset: 1000 })
        .addTo(routeLayerGroup)
        .bindTooltip(`${dest.order}. ${dest.city} (${dest.nights} noches)`, {
          direction: "top",
          offset: [0, -12]
        });

      const allOpts = getHotelOptionsForDest(dest);
      const activeH = getEffectiveHotel(dest);

      const buildHotelPopup = (hOpt, isSelected) => `
        <div class="popup-title">${isSelected ? "🏨" : "💸"} ${hOpt.name}</div>
        <div class="popup-city">${dest.order}. ${dest.city}, ${dest.country} · ${dest.dates} (${dest.nights} noches)</div>
        <div class="popup-row"><strong>Zona:</strong> ${hOpt.zone}</div>
        <div class="popup-row"><strong>Calificación:</strong> ★ ${hOpt.rating}/10 (Booking.com)</div>
        <div class="popup-row"><strong>Hab. Triple:</strong> ${fmtUsd(hOpt.triplePriceNightUsd)}/noche (Total: ${fmtUsd(hOpt.triplePriceNightUsd * dest.nights)})</div>
        <div class="popup-row"><strong>Doble + Sencilla:</strong> ${fmtUsd(hOpt.doublePlusSingleNightUsd)}/noche</div>
        <div class="popup-row"><strong>Configuración:</strong> 🚿 Baño privado · ${hOpt.roomConfig}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;">
          <button type="button" onclick="window.__selectHotelFromMap('${dest.id}','${hOpt.id}')" style="background:${isSelected ? "#059669" : "#0284c7"};color:#fff;border:none;border-radius:6px;padding:4px 9px;font-size:11.5px;font-weight:600;cursor:pointer;">
            ${isSelected ? "✓ En presupuesto" : "Usar en presupuesto"}
          </button>
          <a class="popup-link" style="margin-top:0;" href="${hOpt.url}" target="_blank" rel="noopener noreferrer">Booking ↗</a>
        </div>
      `;

      allOpts.forEach((hOpt) => {
        const isSel = hOpt.id === activeH.id;
        const pos = hOpt.coords || dest.hotelCoords;
        const icon = isSel
          ? L.divIcon({
              className: "custom-hotel-pin",
              html: `<div style="
                width:24px;height:24px;border-radius:7px;
                background:#f59e0b;color:#0f172a;font-size:12px;
                display:grid;place-items:center;border:2px solid #fef3c7;
                box-shadow:0 0 10px rgba(245,158,11,0.85);
              ">🏨</div>`,
              iconSize: [24, 24],
              iconAnchor: [-10, 12]
            })
          : L.divIcon({
              className: "custom-alt-hotel-pin",
              html: `<div style="
                width:20px;height:20px;border-radius:50%;
                background:#10b981;color:#052e16;font-size:11px;font-weight:800;
                display:grid;place-items:center;border:2px solid #d1fae5;
                box-shadow:0 0 8px rgba(16,185,129,0.75);
              ">$</div>`,
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            });

        const m = L.marker(pos, { icon, zIndexOffset: isSel ? 700 : 300 })
          .addTo(routeLayerGroup)
          .bindPopup(buildHotelPopup(hOpt, isSel), { maxWidth: 300 });

        if (isSel) {
          hotelMarkers[dest.id] = m;
        }
      });

      cityMarker.bindPopup(buildHotelPopup(activeH, true), { maxWidth: 300 });
    });

    map.fitBounds(L.latLngBounds(routeCoords).pad(0.18));
  }

  // Permitir seleccionar un hotel directo desde el popup del mapa
  window.__selectHotelFromMap = function (cityId, hotelId) {
    state.selectedHotels[cityId] = hotelId;
    renderMapLayers();
    renderBudget();
    const active = getActiveData();
    const dest = active.destinations.find((d) => d.id === cityId);
    if (dest && map) {
      const h = getEffectiveHotel(dest);
      map.setView(h.coords || dest.hotelCoords, 13);
      if (hotelMarkers[cityId]) hotelMarkers[cityId].openPopup();
    }
  };

  // 2. Renderizar Lista Lateral del Mapa
  function renderRouteSidebar() {
    const active = getActiveData();
    const el = document.getElementById("route-sidebar");
    el.innerHTML = active.destinations
      .map((d) => {
        const h = getEffectiveHotel(d);
        const nightly =
          state.roomMode === "triple"
            ? h.triplePriceNightUsd
            : h.doublePlusSingleNightUsd;
        const isActive = d.id === state.activeCityId ? "active" : "";
        return `
          <div class="city-stop-card ${isActive}" data-city="${d.id}">
            <div class="stop-top">
              <div class="stop-title">
                <span class="stop-num">${d.order === 0 ? "🎢" : d.order}</span>
                <span>${d.city}</span>
              </div>
              <div class="nights-stepper" title="Ajustar noches en ${d.city}">
                <button type="button" class="night-step-btn" data-night-city="${d.id}" data-night-delta="-1" aria-label="Quitar 1 noche">−</button>
                <span class="night-step-val mono">${d.nights}n</span>
                <button type="button" class="night-step-btn" data-night-city="${d.id}" data-night-delta="1" aria-label="Agregar 1 noche">+</button>
              </div>
            </div>
            <div class="stop-meta">
              <span>${d.country} (${d.airport})</span>
              <span>${d.dates}</span>
            </div>
            <div class="stop-hotel">
              <span>🏨 ${h.name} · <strong>${fmtUsd(nightly)}/n</strong></span>
              <span class="rating-badge">★ ${h.rating}</span>
            </div>
          </div>
        `;
      })
      .join("");

    el.querySelectorAll(".night-step-btn").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const cid = btn.dataset.nightCity;
        const delta = parseInt(btn.dataset.nightDelta, 10);
        const curDest = active.destinations.find((x) => x.id === cid);
        if (!curDest) return;
        const nextVal = Math.max(1, Math.min(10, curDest.nights + delta));
        if (nextVal === curDest.nights) return;
        // Guardar todas las noches actuales para que solo cambie esta ciudad
        active.destinations.forEach((d) => {
          state.customNights[d.id] = d.id === cid ? nextVal : d.nights;
        });
        const updated = getActiveData();
        const retIso = updated.tripStats.returnDateObj.toISOString().slice(0, 10);
        state.returnDate = retIso;
        const retInput = document.getElementById("input-return-date");
        if (retInput) retInput.value = retIso;
        renderMapLayers();
        renderItinerary();
        renderBudget();
      });
    });

    el.querySelectorAll(".city-stop-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.city;
        state.activeCityId = id;
        const dest = active.destinations.find((x) => x.id === id);
        if (dest && map) {
          map.flyTo(dest.hotelCoords, 12, { duration: 0.9 });
          setTimeout(() => {
            if (hotelMarkers[id]) hotelMarkers[id].openPopup();
          }, 900);
        }
        renderRouteSidebar();
      });
    });
  }

  // 3. Cálculos del Presupuesto (para cualquier escenario y vuelo opcional)
  function computeBudget(scenarioId = state.scenarioId, overrideFlightId = null) {
    const n = TRIP_DATA.meta.travelers;
    const active = getActiveData(scenarioId);
    const flightId = overrideFlightId || state.intlFlightId;
    const intlFlight = TRIP_DATA.internationalFlights.find(
      (f) => f.id === flightId
    );
    const intlTotalUsd = intlFlight.pricePerPersonUsd * n;

    const internalTotalUsd = active.internalFlights.reduce((acc, f) => {
      const baseGroup = f.basePriceUsd * n;
      if (state.bagMode !== "20kg") return acc + baseGroup;
      const bagGroup =
        typeof f.groupBagTotalUsd === "number"
          ? f.groupBagTotalUsd
          : f.baggage20kgUsd * n;
      return acc + baseGroup + bagGroup;
    }, 0);

    const hotelsTripleTotalUsd = active.destinations.reduce((acc, d) => {
      const h = scenarioId === state.scenarioId ? getEffectiveHotel(d) : d.hotel;
      return acc + h.triplePriceNightUsd * d.nights;
    }, 0);
    const hotelsSplitTotalUsd = active.destinations.reduce((acc, d) => {
      const h = scenarioId === state.scenarioId ? getEffectiveHotel(d) : d.hotel;
      return acc + h.doublePlusSingleNightUsd * d.nights;
    }, 0);
    const hotelsTotalUsd =
      state.roomMode === "triple" ? hotelsTripleTotalUsd : hotelsSplitTotalUsd;

    const visasPerPersonUsd = active.visas.reduce(
      (acc, v) => acc + v.costUsd,
      0
    );
    const needsUsVisa = Boolean(intlFlight.requiresUsVisa || scenarioId === "six-cities-disney");
    const usVisaMxnTotal = needsUsVisa ? TRIP_DATA.meta.usVisaManagementMxn : 0;
    const usVisaMgmtUsd = needsUsVisa ? usVisaMxnTotal / state.fxRate : 0;
    const usVisaTotalUsd = needsUsVisa ? TRIP_DATA.meta.usVisaFeeUsd * n + usVisaMgmtUsd : 0;
    const visasTotalUsd = visasPerPersonUsd * n + usVisaTotalUsd;

    const extraActivityUsd = active.meta.extraActivityUsd || 0;

    const grandTotalUsd =
      intlTotalUsd + internalTotalUsd + hotelsTotalUsd + visasTotalUsd + extraActivityUsd;

    return {
      intlFlight,
      intlTotalUsd,
      internalTotalUsd,
      hotelsTotalUsd,
      hotelsTripleTotalUsd,
      hotelsSplitTotalUsd,
      roomSavingsUsd: hotelsSplitTotalUsd - hotelsTripleTotalUsd,
      visasTotalUsd,
      needsUsVisa,
      usVisaMgmtUsd,
      usVisaTotalUsd,
      extraActivityUsd,
      extraActivityLabel: active.meta.extraActivityLabel || "",
      grandTotalUsd,
      perPersonUsd: grandTotalUsd / n,
      internalCount: active.internalFlights.length,
      destCount: active.destinations.filter((d) => !d.excludeFromAsiaMap).length
    };
  }

  // 4. Renderizar Presupuesto y Tablas Dinámicas
  function renderBudget() {
    const active = getActiveData();
    const b = computeBudget(state.scenarioId);
    const baseProtectedFlight = state.intlFlightId === "lax-hack" ? "us-hub" : state.intlFlightId;
    const bSix = computeBudget("six-cities", baseProtectedFlight);
    const bFive = computeBudget("five-cities", baseProtectedFlight);
    const bUltra = computeBudget("six-cities-ultra", "lax-hack");
    const bCnx = computeBudget("six-cities-cnx-end", baseProtectedFlight);
    const bDisney = computeBudget("six-cities-disney", "lax-hack");
    const bNoUs = computeBudget("budget-6500-no-us", "turkish-ist");
    const bSmartBag = computeBudget("six-cities-no-us-smart-bag", "turkish-ist");
    const bSignature = computeBudget("antigravity-signature", "turkish-ist");
    const bNoKulCnx = computeBudget("five-cities-no-kul-cnx-end", "turkish-ist");
    const diffFiveUsd = bSix.grandTotalUsd - bFive.grandTotalUsd;
    const diffUltraUsd = bSix.grandTotalUsd - bUltra.grandTotalUsd;
    const diffDisneyUsd = bDisney.grandTotalUsd - bSix.grandTotalUsd;
    const n = TRIP_DATA.meta.travelers;

    // Actualizar pestañas del Scenario Switcher y Hero
    document.getElementById("tab-six-total").textContent = fmtUsd(bSix.grandTotalUsd);
    document.getElementById("tab-five-total").textContent = fmtUsd(bFive.grandTotalUsd);
    document.getElementById("tab-five-savings").textContent = fmtUsd(diffFiveUsd);
    document.getElementById("tab-ultra-total").textContent = fmtUsd(bUltra.grandTotalUsd);
    document.getElementById("tab-ultra-savings").textContent = fmtUsd(diffUltraUsd);
    document.getElementById("tab-cnx-total").textContent = fmtUsd(bCnx.grandTotalUsd);
    document.getElementById("tab-disney-total").textContent = fmtUsd(bDisney.grandTotalUsd);
    document.getElementById("tab-f-total").textContent = fmtUsd(bNoUs.grandTotalUsd);
    document.getElementById("tab-g-total").textContent = fmtUsd(bSmartBag.grandTotalUsd);
    document.getElementById("tab-h-total").textContent = fmtUsd(bSignature.grandTotalUsd);
    document.getElementById("tab-i-total").textContent = fmtUsd(bNoKulCnx.grandTotalUsd);

    document.getElementById("hero-badge").textContent = active.meta.badge;
    document.getElementById("hero-headline").textContent = active.meta.headline;
    document.getElementById("hero-summary").textContent = active.meta.summary;
    document.getElementById("hero-cities-count").textContent = active.meta.citiesCount;
    document.getElementById("hero-flights-sub").textContent = active.meta.flightsSub;

    // Actualizar fechas dinámicas en Header, Barra de Fechas, Asesor Estacional y Hero
    const ts = active.tripStats;
    const spanRange = fmtRangeDates(ts.departDateObj, ts.returnDateObj);
    const brandSpan = document.getElementById("brand-date-span");
    if (brandSpan) brandSpan.textContent = `Viaje Familiar · 3 Adultos · ${spanRange}`;
    const heroNightsVal = document.getElementById("hero-nights-val");
    if (heroNightsVal) heroNightsVal.textContent = `${ts.totalNights} Noches`;
    const heroDatesSub = document.getElementById("hero-dates-sub");
    if (heroDatesSub) heroDatesSub.textContent = `${fmtShortDate(ts.arrivalDateObj)} – ${fmtShortDate(ts.returnDateObj)} (${ts.totalCalDays} días totales)`;
    const paramLabel = document.getElementById("param-nights-label");
    if (paramLabel) paramLabel.textContent = `${ts.totalNights} noches en destino (${ts.totalCalDays} días)`;
    const adv = getSeasonalAdvice(state.departDate);
    const advEl = document.getElementById("season-advisor-strip");
    if (advEl) {
      advEl.innerHTML = `
        <span class="badge ${adv.badgeClass}">${adv.season}</span>
        <span>🌦️ <strong>Clima:</strong> ${adv.weather}</span>
        <span>🎟️ <strong>Ventana óptima de compra:</strong> ${adv.buyWindow} (¡ya hay tarifas reales disponibles!)</span>
        <span>🛂 <strong>Tramitar e-Visas:</strong> ~${adv.visaDate}</span>
      `;
    }
    // Actualizar enlace en vivo de Google Flights para cotizar y activar alertas de precio
    const gfBtn = document.getElementById("btn-google-flights-alert");
    if (gfBtn) {
      const asiaDests = active.destinations.filter((d) => !d.excludeFromAsiaMap);
      const firstHub = (asiaDests[0]?.airport || "SGN").split(" ")[0];
      const lastHub = (asiaDests[asiaDests.length - 1]?.airport || "KUL").split(" ")[0];
      const q = encodeURIComponent(
        `Flights from MEX to ${firstHub} on ${state.departDate} and from ${lastHub} to MEX on ${state.returnDate} for 3 adults`
      );
      gfBtn.href = `https://www.google.com/travel/flights?q=${q}`;
    }
    syncUrlParams();
    const pdfMap = {
      "six-cities": { path: "pdfs/Escenario_A_6_Destinos_Original.pdf?v=25", name: "Escenario_A_6_Destinos_Original.pdf", label: "Escenario A · 6 Destinos (Original)" },
      "five-cities": { path: "pdfs/Escenario_B_5_Destinos_Sin_Camboya.pdf?v=25", name: "Escenario_B_5_Destinos_Sin_Camboya.pdf", label: "Escenario B · 5 Destinos (Sin Camboya)" },
      "six-cities-ultra": { path: "pdfs/Escenario_C_6_Destinos_Ultra_Economico_LAX.pdf?v=25", name: "Escenario_C_6_Destinos_Ultra_Economico_LAX.pdf", label: "Escenario C · 6 Destinos (vía LAX)" },
      "six-cities-cnx-end": { path: "pdfs/Escenario_D_6_Destinos_Final_Chiang_Mai.pdf?v=25", name: "Escenario_D_6_Destinos_Final_Chiang_Mai.pdf", label: "Escenario D · Final en Chiang Mai" },
      "six-cities-disney": { path: "pdfs/Escenario_E_6_Destinos_Disneyland_LAX.pdf?v=25", name: "Escenario_E_6_Destinos_Disneyland_LAX.pdf", label: "Escenario E · +Disneyland (LAX)" },
      "budget-6500-no-us": { path: "pdfs/Escenario_F_Meta_6500_Sin_Visa_USA.pdf?v=25", name: "Escenario_F_Meta_6500_Sin_Visa_USA.pdf", label: "Escenario F · Meta ≤$6,500 Sin USA" },
      "six-cities-no-us-smart-bag": { path: "pdfs/Escenario_G_6_Destinos_Sin_Visa_USA_Compras.pdf?v=25", name: "Escenario_G_6_Destinos_Sin_Visa_USA_Compras.pdf", label: "Escenario G · 6 Dest. Sin USA (Compras)" },
      "antigravity-signature": { path: "pdfs/Escenario_H_Propuesta_Autor_Antigravity.pdf?v=25", name: "Escenario_H_Propuesta_Autor_Antigravity.pdf", label: "Escenario H · Propuesta de Autor ✨" },
      "five-cities-no-kul-cnx-end": { path: "pdfs/Escenario_I_5_Destinos_Sin_KUL_Final_Chiang_Mai.pdf?v=25", name: "Escenario_I_5_Destinos_Sin_KUL_Final_Chiang_Mai.pdf", label: "Escenario I · Base G sin KL (Final Chiang Mai)" }
    };
    const pdfInfo = pdfMap[state.scenarioId];
    const pdfBtn = document.getElementById("btn-download-pdf");
    const pdfViewBtn = document.getElementById("btn-view-pdf");
    if (pdfBtn && pdfInfo) {
      pdfBtn.href = pdfInfo.path;
      pdfBtn.setAttribute("download", pdfInfo.name);
      pdfBtn.textContent = `⬇️ PDF Base (${pdfInfo.label.split(" · ")[0]})`;
    }
    if (pdfViewBtn && pdfInfo) {
      pdfViewBtn.href = pdfInfo.path;
    }
    const pdfCenter = document.getElementById("pdf-center-grid");
    if (pdfCenter && !pdfCenter.dataset.rendered) {
      pdfCenter.dataset.rendered = "1";
      pdfCenter.innerHTML = Object.values(pdfMap)
        .map(
          (p) => `
          <div class="pdf-card">
            <div class="pdf-card-title">📄 ${p.label}</div>
            <div class="pdf-card-actions">
              <a href="${p.path}" download="${p.name}" class="pdf-download-btn">⬇️ Descargar</a>
              <a href="${p.path}" target="_blank" rel="noopener noreferrer" class="pdf-download-btn pdf-view-btn">👁️ Ver ↗</a>
            </div>
          </div>
        `
        )
        .join("");
    }
    document.getElementById("map-route-badge").textContent =
      `${b.destCount} Destinos · 0 Retrocesos`;
    document.getElementById("internal-flights-heading").textContent =
      `B. Vuelos Internos Directos (${b.internalCount} Tramos)`;

    // Hero KPIs
    document.getElementById("hero-total-usd").textContent = fmtUsd(b.grandTotalUsd);
    document.getElementById("hero-total-mxn").textContent = "~" + fmtMxn(b.grandTotalUsd);
    document.getElementById("hero-pp-usd").textContent = fmtUsd(b.perPersonUsd);
    document.getElementById("hero-config-label").textContent =
      `${state.roomMode === "triple" ? "Hab. Triple" : "Doble + Sencilla"} · ${b.intlFlight.layoverHub.split(" ")[0]}`;

    // Notas dinámicas
    const savingsText =
      state.roomMode === "triple"
        ? `Ahorro activo: ${fmtUsd(b.roomSavingsUsd)} (~${fmtMxn(b.roomSavingsUsd)}) vs. Doble + Sencilla.`
        : `Sobrecosto vs. Triple: +${fmtUsd(b.roomSavingsUsd)} (+${fmtMxn(b.roomSavingsUsd)}) en 19 noches.`;
    document.getElementById("room-savings-note").textContent = savingsText;
    document.getElementById("savings-pill").textContent =
      `Ahorro Triple: ${fmtUsd(b.roomSavingsUsd)}`;
    document.getElementById("flight-layover-note").textContent =
      b.intlFlight.layoverVisaNote;

    const bagDiffPp = active.internalFlights.reduce(
      (acc, f) => acc + f.baggage20kgUsd,
      0
    );
    document.getElementById("bag-savings-note").textContent =
      state.bagMode === "20kg"
        ? `Incluye maleta documentada 20 kg en tramos low-cost (+${fmtUsd(bagDiffPp)}/persona).`
        : `Solo equipaje de mano 7 kg en low-cost: ahorran ${fmtUsd(bagDiffPp * n)} en total.`;

    // KPI Cards
    const kpis = [
      {
        title: `Total 3 Adultos (${b.destCount} Dest.)`,
        usd: b.grandTotalUsd,
        note: `Vuelos + 19 noches + Visas`,
        highlight: true
      },
      {
        title: "Costo por Persona",
        usd: b.perPersonUsd,
        note: "Base individual estimada",
        highlight: true
      },
      {
        title: "Vuelos (Int. + Internos)",
        usd: b.intlTotalUsd + b.internalTotalUsd,
        note: `${fmtUsd((b.intlTotalUsd + b.internalTotalUsd) / n)} / persona (${b.internalCount} internos)`,
        highlight: false
      },
      {
        title: `Hospedaje (${ts.totalNights} Noches)`,
        usd: b.hotelsTotalUsd,
        note: `${state.roomMode === "triple" ? "1 Hab. Triple" : "1 Doble + 1 Sencilla"} · ${fmtUsd(b.hotelsTotalUsd / ts.totalNights)}/noche prom.`,
        highlight: false
      }
    ];

    document.getElementById("kpi-grid").innerHTML = kpis
      .map(
        (k) => `
        <div class="kpi-card ${k.highlight ? "highlight" : ""}">
          <div class="kpi-title">${k.title}</div>
          <div class="kpi-usd mono">${fmtUsd(k.usd)}</div>
          <div class="kpi-mxn mono">${fmtMxn(k.usd)}</div>
          <div class="kpi-note">${k.note}</div>
        </div>
      `
      )
      .join("");

    // Stacked Bar
    const rows = [
      { label: "Vuelos Internacionales", usd: b.intlTotalUsd, color: "#38bdf8" },
      { label: `Vuelos Internos (${b.internalCount} tramos)`, usd: b.internalTotalUsd, color: "#818cf8" },
      { label: `Hospedaje (${state.roomMode === "triple" ? "Triple" : "Doble + Senc."})`, usd: b.hotelsTotalUsd, color: "#f59e0b" },
      {
        label: b.needsUsVisa
          ? `Visas y Trámites (incl. Visa EE. UU. + gestión ${fmtUsd(b.usVisaTotalUsd)})`
          : "Visas y Trámites (sin Visa EE. UU.)",
        usd: b.visasTotalUsd,
        color: "#10b981"
      }
    ];
    if (b.extraActivityUsd > 0) {
      rows.push({
        label: b.extraActivityLabel,
        usd: b.extraActivityUsd,
        color: "#f43f5e"
      });
    }

    document.getElementById("dist-bar").innerHTML = rows
      .map((r) => {
        const pct = (r.usd / b.grandTotalUsd) * 100;
        return `<div class="dist-seg" style="width:${pct.toFixed(1)}%;background:${r.color};" title="${r.label}: ${pct.toFixed(1)}%"></div>`;
      })
      .join("");

    document.getElementById("dist-legend").innerHTML = rows
      .map((r) => {
        const pct = ((r.usd / b.grandTotalUsd) * 100).toFixed(1);
        return `<span class="legend-item"><span class="dot" style="background:${r.color};"></span>${r.label}: <strong>${pct}%</strong></span>`;
      })
      .join("");

    // Budget Table
    const tableBody = document.getElementById("budget-table-body");
    tableBody.innerHTML =
      rows
        .map((r) => {
          const pp = r.usd / n;
          const pct = ((r.usd / b.grandTotalUsd) * 100).toFixed(1);
          return `
            <tr>
              <td><span class="dot" style="background:${r.color};margin-right:8px;"></span><strong>${r.label}</strong></td>
              <td class="mono">${fmtUsd(pp)}</td>
              <td class="mono">${fmtMxn(pp)}</td>
              <td class="mono"><strong>${fmtUsd(r.usd)}</strong></td>
              <td class="mono">${fmtMxn(r.usd)}</td>
              <td class="mono">${pct}%</td>
            </tr>
          `;
        })
        .join("") +
      `
        <tr style="background: rgba(56, 189, 248, 0.08); font-weight: 700;">
          <td>TOTAL CONSOLIDADO BASE</td>
          <td class="mono">${fmtUsd(b.perPersonUsd)}</td>
          <td class="mono">${fmtMxn(b.perPersonUsd)}</td>
          <td class="mono" style="color:var(--accent-cyan);">${fmtUsd(b.grandTotalUsd)}</td>
          <td class="mono" style="color:var(--accent-emerald);">${fmtMxn(b.grandTotalUsd)}</td>
          <td class="mono">100%</td>
        </tr>
      `;

    // Comparativa Directa de los 6 Escenarios (A–F)
    const extraDest = TRIP_DATA.scenarios["five-cities"].extraDestSavingsUsd;
    const cmpBox = document.getElementById("scenario-compare-box");
    if (cmpBox) {
      let reasonsList = TRIP_DATA.scenarios["five-cities"].whyThisCut;
      let cmpSubtitle = "Comparativa de los 6 Escenarios (Ahorro, Visa EE. UU., Ritmo y Disneyland)";
      if (state.scenarioId === "six-cities-ultra") {
        reasonsList = TRIP_DATA.scenarios["six-cities-ultra"].howItWorks;
        cmpSubtitle = "Cómo funciona el Escenario C (Posicionamiento vía LAX · 6 Destinos)";
      } else if (state.scenarioId === "six-cities-cnx-end") {
        reasonsList = TRIP_DATA.scenarios["six-cities-cnx-end"].highlightsNote;
        cmpSubtitle = "Ventajas del Escenario D (Cierre en Chiang Mai después de Phuket)";
      } else if (state.scenarioId === "six-cities-disney") {
        reasonsList = TRIP_DATA.scenarios["six-cities-disney"].disneyNotes;
        cmpSubtitle = "Logística del Escenario E (6 Destinos + 1 Día en Disneyland California)";
      } else if (state.scenarioId === "budget-6500-no-us") {
        reasonsList = TRIP_DATA.scenarios["budget-6500-no-us"].budgetNotes;
        cmpSubtitle = "Ingeniería del Escenario F (Meta ≤ $6,500 USD · Sin Visa de EE. UU.)";
      } else if (state.scenarioId === "six-cities-no-us-smart-bag") {
        reasonsList = TRIP_DATA.scenarios["six-cities-no-us-smart-bag"].smartBagNotes;
        cmpSubtitle = "Estrategia del Escenario G (6 Destinos Sin Visa USA · 2 Maletas 20 kg desde Tailandia)";
      } else if (state.scenarioId === "antigravity-signature") {
        reasonsList = TRIP_DATA.scenarios["antigravity-signature"].signatureNotes;
        cmpSubtitle = "Por qué Antigravity diseñó el Escenario H (Ritmo Familiar · 3 Adultos)";
      } else if (state.scenarioId === "five-cities-no-kul-cnx-end") {
        reasonsList = TRIP_DATA.scenarios["five-cities-no-kul-cnx-end"].noKulCnxNotes;
        cmpSubtitle = "Claves del Escenario I (Base G sin KL · Final Chiang Mai Post-Playa · ≤$6,500)";
      }

      cmpBox.innerHTML = `
        <div class="compare-head">
          <h4>⚖️ ${cmpSubtitle}</h4>
          <span class="badge badge-emerald">Más barato global: Escenario F (${fmtUsd(bNoUs.grandTotalUsd)}) · 6 dest. sin USA: Escenario G (${fmtUsd(bSmartBag.grandTotalUsd)})</span>
        </div>
        <div class="compare-grid">
          <div class="compare-metric">
            <div class="label">Escenario A · 6 Destinos</div>
            <div class="val mono">${fmtUsd(bSix.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bSix.grandTotalUsd)} · Salida KUL</div>
          </div>
          <div class="compare-metric">
            <div class="label">Escenario B · 5 Destinos</div>
            <div class="val mono" style="color:var(--accent-emerald);">${fmtUsd(bFive.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bFive.grandTotalUsd)} · Sin Camboya</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(245, 158, 11, 0.45);">
            <div class="label">Escenario C · 6 Dest. (LAX)</div>
            <div class="val mono" style="color:var(--accent-amber);">${fmtUsd(bUltra.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bUltra.grandTotalUsd)} · Con Visa EE. UU.</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(129, 140, 248, 0.45);">
            <div class="label">Escenario D · Final CNX</div>
            <div class="val mono" style="color:var(--accent-indigo);">${fmtUsd(bCnx.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bCnx.grandTotalUsd)} · Post-playa</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(244, 63, 94, 0.45);">
            <div class="label">Escenario E · +Disneyland</div>
            <div class="val mono" style="color:var(--accent-rose);">${fmtUsd(bDisney.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bDisney.grandTotalUsd)} · +${fmtUsd(diffDisneyUsd)} vs A</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(20, 184, 166, 0.55);">
            <div class="label">Escenario F · 5 Dest. Sin USA</div>
            <div class="val mono" style="color:#14b8a6;">${fmtUsd(bNoUs.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bNoUs.grandTotalUsd)} · Meta ≤$6,500</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(6, 182, 212, 0.55);">
            <div class="label">Escenario G · 6 Dest. Sin USA</div>
            <div class="val mono" style="color:#06b6d4;">${fmtUsd(bSmartBag.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bSmartBag.grandTotalUsd)} · 2×20kg post-BKK</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(251, 191, 36, 0.65);">
            <div class="label">Escenario H · Autor ✨</div>
            <div class="val mono" style="color:#fbbf24;">${fmtUsd(bSignature.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bSignature.grandTotalUsd)} · 1 Visa · Sol seco</div>
          </div>
          <div class="compare-metric" style="border-color: rgba(168, 85, 247, 0.65);">
            <div class="label">Escenario I · Sin KL / CNX</div>
            <div class="val mono" style="color:#a855f7;">${fmtUsd(bNoKulCnx.grandTotalUsd)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${fmtMxn(bNoKulCnx.grandTotalUsd)} · ≤$6,500 · Post-playa</div>
          </div>
        </div>
        <ul class="compare-reasons">
          ${reasonsList.map((r) => `<li>${r}</li>`).join("")}
        </ul>
      `;
    }

    renderSignatureShowcase();
    renderIntlFlightsTable();
    renderLayoverGuides();
    renderInternalFlightsTable();
    renderHotelsTable();
    renderHotelComparator();
    renderVisasAndLinks();
    renderRouteSidebar();
  }

  function renderSignatureShowcase() {
    const el = document.getElementById("signature-showcase");
    if (!el) return;
    const active = getActiveData();
    const isH = state.scenarioId === "antigravity-signature";
    const cards = isH
      ? TRIP_DATA.scenarios["antigravity-signature"].showcaseCards
      : active.destinations
          .map((d) => {
            const meta = TRIP_DATA.destinationShowcase[d.id];
            if (!meta) return null;
            return {
              city: `${d.order === 0 ? "🎢" : d.order + "."} ${d.city}`,
              nights: `${d.nights} ${d.nights === 1 ? "Noche" : "Noches"} (${d.dates.replace(" 2027", "")})`,
              image: meta.image,
              tagline: meta.tagline,
              forAges: meta.forAges,
              experiences: meta.experiences,
              videos: meta.videos
            };
          })
          .filter(Boolean);

    el.style.display = "block";
    el.innerHTML = `
      <div class="section-header">
        <div>
          <h3>📸 Galería Visual de Experiencias y Videos 4K — ${active.meta.shortLabel}</h3>
          <p>Postales, experiencias seleccionadas para 3 adultos (ritmo familiar) y videos en 4K en el orden exacto de este escenario.</p>
        </div>
        <span class="badge badge-amber">${cards.length} Destinos con Fotos & Videos 4K</span>
      </div>
      <div class="signature-grid">
        ${cards
          .map(
            (c) => `
          <article class="signature-card">
            <div class="signature-img-wrap">
              <img src="${c.image}" alt="${c.city}" loading="lazy" />
              <span class="signature-nights-pill">${c.nights}</span>
            </div>
            <div class="signature-body">
              <h4>${c.city}</h4>
              <div class="signature-tagline">${c.tagline}</div>
              <div class="signature-ages">${c.forAges}</div>
              <ul class="signature-exp-list">
                ${c.experiences.map((e) => `<li>${e}</li>`).join("")}
              </ul>
              <div class="signature-videos">
                ${c.videos
                  .map(
                    (v) =>
                      `<a href="${v.url}" target="_blank" rel="noopener noreferrer">${v.label} ↗</a>`
                  )
                  .join("")}
              </div>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // 5. Tablas de Vuelos y Hoteles
  function renderIntlFlightsSelect() {
    const sel = document.getElementById("select-intl-flight");
    sel.innerHTML = TRIP_DATA.internationalFlights
      .map(
        (f) =>
          `<option value="${f.id}">${f.name} (${fmtUsd(f.pricePerPersonUsd)}/p)</option>`
      )
      .join("");
    sel.value = state.intlFlightId;
  }

  function renderIntlFlightsTable() {
    const n = TRIP_DATA.meta.travelers;
    const body = document.getElementById("intl-flights-body");
    body.innerHTML = TRIP_DATA.internationalFlights
      .map((f) => {
        const selected = f.id === state.intlFlightId ? "selected" : "";
        const usVisaBadge = f.requiresUsVisa
          ? '<span class="badge badge-rose">Sí requiere</span>'
          : '<span class="badge badge-emerald">No requiere</span>';
        return `
          <tr class="flight-option-row ${selected}" data-flight="${f.id}" style="cursor:pointer;">
            <td>
              <strong>${f.name}</strong><br/>
              <span style="color:var(--text-secondary);font-size:0.78rem;">${f.airlines}</span><br/>
              <span class="badge badge-cyan" style="margin-top:4px;">${f.badge}</span>
            </td>
            <td class="mono" style="font-size:0.78rem;">
              Ida: ${f.routingOut}<br/>
              Reg: ${f.routingBack}<br/>
              <span style="color:var(--text-muted);">${f.duration}</span>
            </td>
            <td class="mono" style="font-size:0.8rem;color:var(--accent-amber);font-weight:600;">
              ${f.layoverDuration}
            </td>
            <td>${usVisaBadge}</td>
            <td style="font-size:0.8rem;color:var(--text-secondary);">
              <strong style="color:var(--text-primary);">${f.layoverHub}:</strong> ${f.layoverStrategy}<br/>
              <span style="color:var(--accent-emerald);">${f.layoverVisaNote}</span>
            </td>
            <td style="font-size:0.8rem;color:var(--text-secondary);">${f.baggage}</td>
            <td class="mono"><strong>${fmtUsd(f.pricePerPersonUsd)}</strong></td>
            <td class="mono"><strong>${fmtUsd(f.pricePerPersonUsd * n)}</strong></td>
          </tr>
        `;
      })
      .join("");

    body.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        state.intlFlightId = tr.dataset.flight;
        document.getElementById("select-intl-flight").value = state.intlFlightId;
        renderBudget();
      });
    });
  }

  function renderLayoverGuides() {
    const el = document.getElementById("layover-guides-grid");
    if (!el || !TRIP_DATA.layoverGuides) return;
    el.innerHTML = TRIP_DATA.layoverGuides
      .map((g) => {
        const isSelected = g.id === state.intlFlightId ? "active-flight" : "";
        const visaBadgeClass = g.usVisa.startsWith("No")
          ? "badge-emerald"
          : "badge-rose";
        return `
          <article class="layover-card ${isSelected}" data-layover-flight="${g.id}" style="cursor:pointer;">
            <div class="layover-head">
              <div>
                <h4>${g.hub}</h4>
                <div class="layover-airline">${g.airline}</div>
              </div>
              <span class="badge ${visaBadgeClass}">${g.usVisa}</span>
            </div>
            <div class="layover-meta">
              <div>⏱️ <strong>Duración de escala:</strong> ${g.durationWindow}</div>
              <div>🕒 <strong>Tiempo útil en ciudad:</strong> ${g.usefulTime}</div>
              <div>🛂 <strong>Ingreso mexicanos:</strong> ${g.entryRule}</div>
              <div>🚆 <strong>Traslado aeropuerto–ciudad:</strong> ${g.transitToCity}</div>
            </div>
            <ul class="layover-list">
              ${g.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
            <div class="layover-tip">💡 ${g.tip}</div>
          </article>
        `;
      })
      .join("");

    el.querySelectorAll(".layover-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.intlFlightId = card.dataset.layoverFlight;
        document.getElementById("select-intl-flight").value = state.intlFlightId;
        renderBudget();
      });
    });
  }

  function renderInternalFlightsTable() {
    const active = getActiveData();
    document.getElementById("internal-flights-body").innerHTML =
      active.internalFlights
        .map(
          (f) => `
          <tr>
            <td class="mono">${f.order}</td>
            <td style="white-space:nowrap;">${f.date}</td>
            <td><strong>${f.from}</strong> → <strong>${f.to}</strong></td>
            <td>${f.airlines}</td>
            <td style="white-space:nowrap;">${f.suggestedTime}<br/><span style="color:var(--text-muted);font-size:0.76rem;">${f.duration}</span></td>
            <td class="mono">${fmtUsd(f.basePriceUsd)}</td>
            <td class="mono">${typeof f.groupBagTotalUsd === "number" ? (f.groupBagTotalUsd === 0 ? "Solo cabina" : "+$" + f.groupBagTotalUsd + " (2×20kg grupo)") : (f.baggage20kgUsd === 0 ? "Incluida" : "+" + fmtUsd(f.baggage20kgUsd))}</td>
            <td style="font-size:0.8rem;color:var(--text-secondary);">${f.notes}</td>
          </tr>
        `
        )
        .join("");
  }

  function renderHotelsTable() {
    const active = getActiveData();
    const tbody = document.getElementById("hotels-table-body");
    tbody.innerHTML = active.destinations
      .map((d) => {
        const opts = getHotelOptionsForDest(d);
        const h = getEffectiveHotel(d);
        const totalTriple = h.triplePriceNightUsd * d.nights;
        const totalSplit = h.doublePlusSingleNightUsd * d.nights;
        const selectHtml = `
          <select class="hotel-inline-select" data-hotel-city="${d.id}" aria-label="Elegir hotel en ${d.city}">
            ${opts
              .map(
                (o) =>
                  `<option value="${o.id}" ${o.id === h.id ? "selected" : ""}>${o.isBase ? "⭐ " : "💸 "}${o.name} ($${o.triplePriceNightUsd}/n · ★${o.rating})</option>`
              )
              .join("")}
          </select>
        `;
        return `
          <tr>
            <td><strong>${d.order === 0 ? "🎢" : d.order + "."} ${d.city}</strong><br/><span style="color:var(--text-muted);font-size:0.76rem;">${d.dates}</span></td>
            <td class="mono">${d.nights}</td>
            <td>
              ${selectHtml}<br/>
              <span style="color:var(--text-secondary);font-size:0.78rem;">${h.zone}</span><br/>
              <span style="color:var(--accent-emerald);font-size:0.73rem;">🚿 Baño privado · ${h.roomConfig}</span>
            </td>
            <td><span class="badge badge-emerald">★ ${h.rating}</span></td>
            <td class="mono">${fmtUsd(h.triplePriceNightUsd)}</td>
            <td class="mono" style="color:var(--accent-amber);"><strong>${fmtUsd(totalTriple)}</strong></td>
            <td class="mono" style="color:var(--text-secondary);">${fmtUsd(totalSplit)}</td>
            <td><a href="${h.url}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan);font-weight:600;text-decoration:none;">Booking ↗</a></td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".hotel-inline-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        state.selectedHotels[sel.dataset.hotelCity] = sel.value;
        renderMapLayers();
        renderBudget();
      });
    });
  }

  function renderHotelComparator() {
    const active = getActiveData();
    const tabsEl = document.getElementById("hotel-city-tabs");
    const gridEl = document.getElementById("hotel-compare-grid");
    const badgeEl = document.getElementById("hotel-savings-badge");
    if (!tabsEl || !gridEl) return;

    if (
      !state.hotelCompareCityId ||
      !active.destinations.some((d) => d.id === state.hotelCompareCityId)
    ) {
      state.hotelCompareCityId = active.destinations[0].id;
    }

    // Calcular ahorro total actual vs hoteles base del escenario
    const baseTotal = active.destinations.reduce(
      (acc, d) =>
        acc +
        (state.roomMode === "triple"
          ? d.hotel.triplePriceNightUsd
          : d.hotel.doublePlusSingleNightUsd) *
          d.nights,
      0
    );
    const currentTotal = active.destinations.reduce((acc, d) => {
      const h = getEffectiveHotel(d);
      return (
        acc +
        (state.roomMode === "triple"
          ? h.triplePriceNightUsd
          : h.doublePlusSingleNightUsd) *
          d.nights
      );
    }, 0);
    const savedHotels = baseTotal - currentTotal;
    if (badgeEl) {
      badgeEl.textContent =
        savedHotels > 0
          ? `💸 Ahorro activo en hoteles: -${fmtUsd(savedHotels)} (~-${fmtMxn(savedHotels)})`
          : `🚿 100% Baño Privado · 5 opciones/ciudad`;
    }

    tabsEl.innerHTML = active.destinations
      .map(
        (d) => `
        <button type="button" class="filter-pill ${d.id === state.hotelCompareCityId ? "active" : ""}" data-compare-city="${d.id}">
          ${d.order === 0 ? "🎢" : d.order + "."} ${d.city.split(" (")[0]} (${d.nights}n)
        </button>
      `
      )
      .join("");

    tabsEl.querySelectorAll("[data-compare-city]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.hotelCompareCityId = btn.dataset.compareCity;
        renderHotelComparator();
      });
    });

    const dest = active.destinations.find((d) => d.id === state.hotelCompareCityId);
    const opts = getHotelOptionsForDest(dest);
    const current = getEffectiveHotel(dest);
    const baseNightly =
      state.roomMode === "triple"
        ? dest.hotel.triplePriceNightUsd
        : dest.hotel.doublePlusSingleNightUsd;

    gridEl.innerHTML = opts
      .map((o) => {
        const nightly =
          state.roomMode === "triple"
            ? o.triplePriceNightUsd
            : o.doublePlusSingleNightUsd;
        const stayTotal = nightly * dest.nights;
        const diffStay = (baseNightly - nightly) * dest.nights;
        const isSel = o.id === current.id;
        return `
          <article class="hotel-opt-card ${isSel ? "selected" : ""}">
            <div class="hotel-opt-top">
              <div class="hotel-opt-name">${o.isBase ? "⭐ " : ""}${o.name}</div>
              <span class="badge badge-emerald">★ ${o.rating}</span>
            </div>
            <div class="hotel-opt-price mono">${fmtUsd(nightly)}<span style="font-size:0.75rem;color:var(--text-secondary);font-weight:400;"> / noche</span></div>
            <div style="font-size:0.78rem;color:var(--text-primary);">
              Total ${dest.nights}n: <strong class="mono">${fmtUsd(stayTotal)}</strong> (${fmtMxn(stayTotal)})
              ${
                diffStay > 0
                  ? `<br/><span style="color:var(--accent-emerald);font-weight:600;">Ahorras ${fmtUsd(diffStay)} vs. recomendado</span>`
                  : o.isBase
                  ? `<br/><span style="color:var(--accent-cyan);">Opción base recomendada</span>`
                  : ""
              }
            </div>
            <div class="hotel-opt-zone">📍 ${o.zone}</div>
            <div class="hotel-opt-bath">🚿 Baño privado en la habitación · ${o.roomConfig}</div>
            <div class="hotel-opt-actions">
              <button type="button" class="btn-pick-hotel" data-pick-city="${dest.id}" data-pick-hotel="${o.id}">
                ${isSel ? "✓ Seleccionado" : "Usar en Presupuesto"}
              </button>
              <a href="${o.url}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan);font-size:0.78rem;font-weight:600;text-decoration:none;">Booking ↗</a>
            </div>
          </article>
        `;
      })
      .join("");

    gridEl.querySelectorAll(".btn-pick-hotel").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedHotels[btn.dataset.pickCity] = btn.dataset.pickHotel;
        renderMapLayers();
        renderBudget();
      });
    });
  }

  // 6. Itinerario Día por Día
  function renderItinerary() {
    const active = getActiveData();
    const filters = [
      { id: "all", label: "Todos (22 días)" },
      { id: "flight", label: "✈️ Vuelos Int." },
      ...active.destinations.map((d) => ({
        id: d.id,
        label: d.order === 0 ? "🎢 Disneyland" : `${d.order}. ${d.city.split(" (")[0]}`
      }))
    ];

    const filterEl = document.getElementById("itinerary-filters");
    filterEl.innerHTML = filters
      .map(
        (f) => `
        <button type="button" class="filter-pill ${state.itineraryFilter === f.id ? "active" : ""}" data-filter="${f.id}">
          ${f.label}
        </button>
      `
      )
      .join("");

    filterEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.itineraryFilter = btn.dataset.filter;
        renderItinerary();
      });
    });

    const items =
      state.itineraryFilter === "all"
        ? active.itinerary
        : active.itinerary.filter((i) => i.cityId === state.itineraryFilter);

    document.getElementById("itinerary-timeline").innerHTML = items
      .map(
        (item) => `
        <article class="day-card">
          <div class="day-header">
            <span class="day-num">Día ${item.day}</span>
            <span class="day-date">${item.date}</span>
          </div>
          <div class="day-loc">${item.location}</div>
          <div class="day-title">${item.title}</div>
          <div class="day-transport">🚆 ${item.transport}</div>
          <p class="day-details">${item.details}</p>
        </article>
      `
      )
      .join("");
  }

  // 7. Visas y Ligas
  function renderVisasAndLinks() {
    const active = getActiveData();
    const b = computeBudget(state.scenarioId);
    const n = TRIP_DATA.meta.travelers;
    const usVisaRow = {
      country: "Estados Unidos (Visa B1/B2 + Gestión)",
      requirement: b.needsUsVisa ? "Obligatoria en esta ruta" : "No requerida en esta ruta",
      costUsd: b.needsUsVisa ? b.usVisaTotalUsd / n : 0,
      validity: b.needsUsVisa
        ? `MRV oficial $185 USD/p ($555) + gestión $6,000 MXN (~${fmtUsd(b.usVisaMgmtUsd)}) = ${fmtUsd(b.usVisaTotalUsd)} totales (vigencia 10 años).`
        : "Al elegir escala en Estambul, Tokio o Dubái (sin Disneyland) ahorran ~$856 USD de visas EE. UU. + gestión.",
      extraForm: "Formulario DS-160 + gestión + cita CAS y Embajada/Consulado en México.",
      portalName: "Portal Oficial Visa EE. UU.",
      portalUrl: "https://ais.usvisa-info.com/es-mx/niv",
      status: b.needsUsVisa ? "required" : "free"
    };
    const visaRows = [usVisaRow, ...active.visas];
    document.getElementById("visas-table-body").innerHTML = visaRows
      .map(
        (v) => `
        <tr>
          <td><strong>${v.country}</strong></td>
          <td><span class="badge ${v.status === "free" ? "badge-emerald" : "badge-amber"}">${v.requirement}</span></td>
          <td class="mono">${fmtUsd(v.costUsd)}</td>
          <td class="mono"><strong>${fmtUsd(v.costUsd * n)}</strong></td>
          <td style="font-size:0.8rem;color:var(--text-secondary);">${v.validity}<br/><span style="color:var(--text-muted);">${v.extraForm}</span></td>
          <td><a href="${v.portalUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan);font-weight:600;text-decoration:none;">${v.portalName} ↗</a></td>
        </tr>
      `
      )
      .join("");

    const linkGroups = [
      { title: "🛂 Portales Oficiales de Visas y Migración", items: TRIP_DATA.links.visas },
      { title: "✈️ Aerolíneas Sugeridas (Int. y Low-Cost)", items: TRIP_DATA.links.airlines },
      { title: "🎟️ Entradas Oficiales y Recursos Clave", items: TRIP_DATA.links.attractions }
    ];

    document.getElementById("verified-links-grid").innerHTML = linkGroups
      .map(
        (g) => `
        <div class="card">
          <h4>${g.title}</h4>
          <ul class="link-list">
            ${g.items
              .map(
                (i) => `
              <li>
                <a href="${i.url}" target="_blank" rel="noopener noreferrer">
                  <span>${i.label}</span>
                  <span class="badge badge-indigo">${i.tag} ↗</span>
                </a>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  // 8. Checklist Interactivo (localStorage) y Tips Prácticos
  const CHECKLIST_STORAGE_KEY = "sea2027_checklist_v1";

  function loadChecklistState() {
    try {
      return JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveChecklistState(obj) {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(obj));
    } catch {
      // Ignorar si el navegador bloquea storage
    }
  }

  function renderChecklistAndTips() {
    const grid = document.getElementById("checklist-grid");
    const tipsGrid = document.getElementById("practical-tips-grid");
    if (!grid || !TRIP_DATA.checklistGroups) return;

    const checkedMap = loadChecklistState();
    let totalItems = 0;
    let doneItems = 0;

    grid.innerHTML = TRIP_DATA.checklistGroups
      .map((g) => {
        const itemsHtml = g.items
          .map((item) => {
            totalItems += 1;
            const isChecked = Boolean(checkedMap[item.id]);
            if (isChecked) doneItems += 1;
            return `
              <li class="checklist-item ${isChecked ? "done" : ""}">
                <label>
                  <input type="checkbox" data-chk-id="${item.id}" ${isChecked ? "checked" : ""} />
                  <span>${item.text}</span>
                </label>
              </li>
            `;
          })
          .join("");

        return `
          <div class="checklist-group">
            <div class="checklist-group-head">
              <div>
                <h4>${g.phase}</h4>
                <div class="checklist-window">${g.window}</div>
              </div>
              <span class="badge badge-indigo">${g.badge}</span>
            </div>
            <ul class="checklist-items">${itemsHtml}</ul>
          </div>
        `;
      })
      .join("");

    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
    document.getElementById("checklist-progress-badge").textContent =
      `${doneItems} / ${totalItems} completados (${pct}%)`;
    document.getElementById("checklist-progress-fill").style.width = `${pct}%`;

    grid.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const mapState = loadChecklistState();
        mapState[cb.dataset.chkId] = cb.checked;
        saveChecklistState(mapState);
        renderChecklistAndTips();
      });
    });

    if (tipsGrid && TRIP_DATA.practicalTips) {
      tipsGrid.innerHTML = TRIP_DATA.practicalTips
        .map(
          (t) => `
          <article class="tip-card">
            <h5><span>${t.icon}</span> ${t.title}</h5>
            <p>${t.text}</p>
          </article>
        `
        )
        .join("");
    }
  }

  // 9. Observaciones
  function renderObservations() {
    document.getElementById("observations-grid").innerHTML =
      TRIP_DATA.observations
        .map(
          (o) => `
          <div class="obs-card ${o.type}">
            <h4>${o.title}</h4>
            <p>${o.text}</p>
          </div>
        `
        )
        .join("");
  }

  // 9. Listeners de Controles
  function bindControls() {
    document.querySelectorAll("[data-scenario]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scenarioId = btn.dataset.scenario;
        state.itineraryFilter = "all";
        state.activeCityId = "sgn";
        state.customNights = {};
        if (state.scenarioId === "six-cities-ultra" || state.scenarioId === "six-cities-disney") {
          state.intlFlightId = "lax-hack";
        } else if (
          state.scenarioId === "budget-6500-no-us" ||
          state.scenarioId === "six-cities-no-us-smart-bag" ||
          state.scenarioId === "antigravity-signature" ||
          state.scenarioId === "five-cities-no-kul-cnx-end"
        ) {
          state.intlFlightId = "turkish-ist";
        } else if (state.intlFlightId === "lax-hack") {
          state.intlFlightId = "us-hub";
        }
        document.getElementById("select-intl-flight").value = state.intlFlightId;
        document.querySelectorAll("[data-scenario]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderMapLayers();
        renderItinerary();
        renderBudget();
      });
    });

    document.querySelectorAll("[data-room]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.roomMode = btn.dataset.room;
        document.querySelectorAll("[data-room]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBudget();
      });
    });

    document.querySelectorAll("[data-bag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bagMode = btn.dataset.bag;
        document.querySelectorAll("[data-bag]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBudget();
      });
    });

    document.getElementById("select-intl-flight").addEventListener("change", (e) => {
      state.intlFlightId = e.target.value;
      renderBudget();
    });

    document.getElementById("input-fx-rate").addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val >= 10 && val <= 35) {
        state.fxRate = val;
        renderBudget();
      }
    });

    const cheapHotelsBtn = document.getElementById("btn-apply-cheapest-hotels");
    if (cheapHotelsBtn) {
      cheapHotelsBtn.addEventListener("click", () => {
        const active = getActiveData();
        active.destinations.forEach((d) => {
          const opts = getHotelOptionsForDest(d);
          const cheapest = opts.reduce((best, cur) =>
            cur.triplePriceNightUsd < best.triplePriceNightUsd ? cur : best
          );
          state.selectedHotels[d.id] = cheapest.id;
        });
        renderMapLayers();
        renderBudget();
      });
    }

    const resetHotelsBtn = document.getElementById("btn-reset-base-hotels");
    if (resetHotelsBtn) {
      resetHotelsBtn.addEventListener("click", () => {
        state.selectedHotels = {};
        renderMapLayers();
        renderBudget();
      });
    }

    // Listeners de Fechas Parametrizables
    const depInput = document.getElementById("input-depart-date");
    const retInput = document.getElementById("input-return-date");
    const applyDateChange = () => {
      if (!depInput.value || !retInput.value) return;
      const d1 = parseIsoDate(depInput.value);
      const d2 = parseIsoDate(retInput.value);
      if (diffDays(d1, d2) < 9) {
        const minRet = addDays(d1, 10);
        retInput.value = minRet.toISOString().slice(0, 10);
      }
      state.departDate = depInput.value;
      state.returnDate = retInput.value;
      state.customNights = {};
      renderMapLayers();
      renderItinerary();
      renderBudget();
    };
    if (depInput) depInput.addEventListener("change", applyDateChange);
    if (retInput) retInput.addEventListener("change", applyDateChange);

    const resetDatesBtn = document.getElementById("btn-reset-dates");
    if (resetDatesBtn) {
      resetDatesBtn.addEventListener("click", () => {
        state.departDate = DEFAULT_DEPART;
        state.returnDate = DEFAULT_RETURN;
        state.customNights = {};
        if (depInput) depInput.value = DEFAULT_DEPART;
        if (retInput) retInput.value = DEFAULT_RETURN;
        renderMapLayers();
        renderItinerary();
        renderBudget();
      });
    }

    const copyUrlBtn = document.getElementById("btn-copy-share-url");
    if (copyUrlBtn) {
      copyUrlBtn.addEventListener("click", () => {
        syncUrlParams();
        const urlStr = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlStr).then(() => {
            const orig = copyUrlBtn.textContent;
            copyUrlBtn.textContent = "✓ ¡Liga copiada!";
            setTimeout(() => (copyUrlBtn.textContent = orig), 2200);
          });
        } else {
          window.prompt("Copia esta liga con tus fechas:", urlStr);
        }
      });
    }

    // Botones de PDF Dinámico con fechas, noches y hoteles actuales
    const dynPdfTop = document.getElementById("btn-dynamic-pdf-top");
    const dynPdfHero = document.getElementById("btn-dynamic-pdf-hero");
    if (dynPdfTop) dynPdfTop.addEventListener("click", openDynamicPrintPdf);
    if (dynPdfHero) dynPdfHero.addEventListener("click", openDynamicPrintPdf);

    const resetBtn = document.getElementById("btn-reset-checklist");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        saveChecklistState({});
        renderChecklistAndTips();
      });
    }

    // Resaltar link activo en navegación al hacer scroll
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  // Generador de PDF Ejecutivo Dinámico en Vivo (fechas, noches, hoteles y vuelo activos)
  function buildDynamicRouteSvg(destinations, accent) {
    const asiaDests = destinations.filter((d) => !d.excludeFromAsiaMap);
    const W = 720;
    const H = 265;
    const minLon = 96.0;
    const maxLon = 109.5;
    const minLat = 0.0;
    const maxLat = 20.5;
    const proj = ([lat, lon]) => {
      const x = 85 + ((lon - minLon) / (maxLon - minLon)) * (W - 170);
      const y = H - 42 - ((lat - minLat) / (maxLat - minLat)) * (H - 82);
      return [x, y];
    };
    const pts = asiaDests.map((d) => ({ d, xy: proj(d.coords) }));
    const polyPoints = pts.map((p) => `${p.xy[0].toFixed(1)},${p.xy[1].toFixed(1)}`).join(" ");
    const altOffsets = [[-17, -11], [-17, 11], [17, -11], [17, 11]];

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="232" xmlns="http://www.w3.org/2000/svg" style="background:#f8fafc;border-radius:12px;border:1px solid #cbd5e1;">
        <defs>
          <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#e2e8f0" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="${W}" height="${H}" fill="#f8fafc" />
        <rect width="${W}" height="${H}" fill="url(#grid)" />
        <text x="16" y="20" fill="#334155" font-size="10.5" font-family="Segoe UI, Arial, sans-serif" font-weight="700">MAPA ESQUEMÁTICO DE RUTA PERSONALIZADA Y 5 HOTELES POR CIUDAD (0 RETROCESOS)</text>
        <polyline points="${polyPoints}" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="7,6" opacity="0.95" />
        ${pts
          .map(({ d, xy }) => {
            const [x, y] = xy;
            const optsCount = getHotelOptionsForDest(d).length;
            const labelX = x + (x > W - 165 ? -24 : 24);
            const anchor = x > W - 165 ? "end" : "start";
            const altDots = altOffsets
              .slice(0, Math.max(0, optsCount - 1))
              .map(
                ([dx, dy]) =>
                  `<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="4.3" fill="#10b981" stroke="#ffffff" stroke-width="1.2" />`
              )
              .join("");
            return `
              ${altDots}
              <circle cx="${(x + 12).toFixed(1)}" cy="${(y - 12).toFixed(1)}" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.3" />
              <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${accent}" stroke="#ffffff" stroke-width="2" />
              <text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="Segoe UI, Arial">${d.order}</text>
              <text x="${labelX.toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="${anchor}" fill="#0f172a" font-size="10.5" font-weight="700" font-family="Segoe UI, Arial">${d.city.split(" (")[0]} (${d.nights}n)</text>
              <text x="${labelX.toFixed(1)}" y="${(y + 11).toFixed(1)}" text-anchor="${anchor}" fill="#475569" font-size="9" font-family="Segoe UI, Arial">${d.airport} · ${d.dates.replace(" 2027", "")}</text>
            `;
          })
          .join("")}
        <circle cx="24" cy="${H - 14}" r="5.5" fill="${accent}" />
        <text x="34" y="${H - 10}" fill="#334155" font-size="9" font-family="Segoe UI, Arial">Ciudad / Orden</text>
        <circle cx="130" cy="${H - 14}" r="5" fill="#f59e0b" />
        <text x="140" y="${H - 10}" fill="#334155" font-size="9" font-family="Segoe UI, Arial">Hotel Seleccionado</text>
        <circle cx="255" cy="${H - 14}" r="4.5" fill="#10b981" />
        <text x="265" y="${H - 10}" fill="#334155" font-size="9" font-family="Segoe UI, Arial">4 Alternativas Económicas (Baño Privado)</text>
      </svg>
    `;
  }

  function openDynamicPrintPdf() {
    const win = window.open("", "_blank");
    if (!win) {
      alert("Tu navegador bloqueó la ventana emergente. Permite popups para generar el PDF con tus fechas actuales.");
      return;
    }

    const active = getActiveData();
    const b = computeBudget(state.scenarioId);
    const ts = active.tripStats;
    const spanRange = fmtRangeDates(ts.departDateObj, ts.returnDateObj);
    const n = TRIP_DATA.meta.travelers;
    const roomLabel = state.roomMode === "triple" ? "1 Habitación Triple" : "1 Doble + 1 Sencilla";
    const bagLabel = state.bagMode === "20kg" ? "Con equipaje 20 kg" : "Solo equipaje de mano (7–10 kg)";

    const accentMap = {
      "six-cities": "#0284c7",
      "five-cities": "#059669",
      "six-cities-ultra": "#d97706",
      "six-cities-cnx-end": "#4f46e5",
      "six-cities-disney": "#e11d48",
      "budget-6500-no-us": "#0d9488",
      "six-cities-no-us-smart-bag": "#0891b2",
      "antigravity-signature": "#b45309",
      "five-cities-no-kul-cnx-end": "#9333ea"
    };
    const accent = accentMap[state.scenarioId] || "#0284c7";

    const resolveAsset = (rel) => {
      try {
        return new URL(rel, window.location.href).href;
      } catch {
        return rel;
      }
    };

    const isH = state.scenarioId === "antigravity-signature";
    const galleryCards = isH
      ? TRIP_DATA.scenarios["antigravity-signature"].showcaseCards
      : active.destinations
          .map((d) => {
            const m = TRIP_DATA.destinationShowcase && TRIP_DATA.destinationShowcase[d.id];
            if (!m) return null;
            return {
              city: `${d.order === 0 ? "🎢" : d.order + "."} ${d.city}`,
              nights: `${d.nights} ${d.nights === 1 ? "Noche" : "Noches"} (${d.dates.replace(" 2027", "")})`,
              image: m.image,
              tagline: m.tagline,
              experiences: m.experiences
            };
          })
          .filter(Boolean);

    const hotelsSectionHtml = active.destinations
      .map((d) => {
        const opts = getHotelOptionsForDest(d);
        const eff = getEffectiveHotel(d);
        return `
          <div style="margin-bottom:8px;break-inside:avoid;">
            <div style="font-size:9pt;font-weight:700;color:#0f172a;margin-bottom:3px;">
              ${d.order === 0 ? "🎢" : d.order + "."} ${d.city} · ${d.nights} ${d.nights === 1 ? "noche" : "noches"} (${d.dates})
            </div>
            <table>
              <thead>
                <tr>
                  <th>Opción de Hotel (Baño Privado)</th>
                  <th>Zona</th>
                  <th>Calif.</th>
                  <th>Triple / Noche</th>
                  <th>Doble+Senc / Noche</th>
                  <th>Total (${d.nights}n · ${state.roomMode === "triple" ? "Triple" : "D+S"})</th>
                </tr>
              </thead>
              <tbody>
                ${opts
                  .map((h) => {
                    const isSelected = h.id === eff.id || h.name === eff.name;
                    const rate = state.roomMode === "triple" ? h.triplePriceNightUsd : h.doublePlusSingleNightUsd;
                    return `
                      <tr style="${isSelected ? "background:#ecfdf5;font-weight:700;" : ""}">
                        <td>${isSelected ? "✅ " : ""}${h.name}${h.isBase ? " <span style='color:#0284c7;font-size:7.5pt;'>(Base)</span>" : ""}</td>
                        <td>${h.zone}</td>
                        <td>${h.rating}/10</td>
                        <td>${fmtUsd(h.triplePriceNightUsd)}</td>
                        <td>${fmtUsd(h.doublePlusSingleNightUsd)}</td>
                        <td>${fmtUsd(rate * d.nights)}</td>
                      </tr>
                    `;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      })
      .join("");

    const internalRowsHtml = active.internalFlights
      .map((f) => {
        const baseGroup = f.basePriceUsd * n;
        const bagGroup =
          state.bagMode === "20kg"
            ? typeof f.groupBagTotalUsd === "number"
              ? f.groupBagTotalUsd
              : f.baggage20kgUsd * n
            : 0;
        const rowTotal = baseGroup + bagGroup;
        return `
          <tr>
            <td><strong>${f.route}</strong></td>
            <td>${f.date}</td>
            <td>${f.airline}</td>
            <td>${f.duration}</td>
            <td>${fmtUsd(rowTotal)}</td>
          </tr>
        `;
      })
      .join("");

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Pichurrones en Asia 2027 · ${active.meta.shortLabel} (${spanRange})</title>
  <style>
    @page { size: A4; margin: 13mm 12mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; font-size: 9.8pt; line-height: 1.4; padding: 0 14px 24px; }
    .toolbar { position: sticky; top: 0; z-index: 99; background: #0f172a; color: #f8fafc; padding: 10px 16px; margin: 0 -14px 16px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; box-shadow: 0 4px 12px rgba(15,23,42,0.25); }
    .toolbar-info { font-size: 9.5pt; }
    .toolbar-actions { display: flex; gap: 8px; }
    .tb-btn { border: none; border-radius: 8px; padding: 8px 14px; font-weight: 700; font-size: 9.5pt; cursor: pointer; }
    .tb-primary { background: #0284c7; color: #ffffff; }
    .tb-primary:hover { background: #0369a1; }
    .tb-secondary { background: #334155; color: #f8fafc; }
    @media print {
      body { padding: 0; }
      .no-print { display: none !important; }
    }
    .header { background: #f1f5f9 !important; color: #0f172a !important; padding: 15px 18px; border-radius: 12px; border: 1px solid #cbd5e1; border-left: 7px solid ${accent}; margin-bottom: 12px; }
    .header-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 5px; flex-wrap: wrap; }
    .header-meta { font-size: 8.5pt; color: #475569; font-weight: 600; }
    .pill { display: inline-block; font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 3px 9px; border-radius: 999px; background: ${accent}; color: #ffffff; }
    .header h1 { font-size: 15pt; margin-bottom: 4px; color: #0f172a; }
    .header p { font-size: 8.8pt; color: #334155; }
    .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
    .kpi { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; }
    .kpi.main { background: #eff6ff; border-color: ${accent}; }
    .kpi .lbl { font-size: 7.3pt; text-transform: uppercase; color: #475569; font-weight: 700; }
    .kpi .val { font-size: 12.5pt; font-weight: 800; color: #0f172a; margin-top: 2px; }
    .kpi .sub { font-size: 7.8pt; color: #059669; font-weight: 600; }
    h2 { font-size: 11pt; color: #0f172a; border-bottom: 2px solid ${accent}; padding-bottom: 3px; margin: 13px 0 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 8.2pt; margin-bottom: 8px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 6.5px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; color: #334155; font-size: 7.4pt; text-transform: uppercase; }
    tr.total-row { background: #e0f2fe; font-weight: 700; }
    .gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; margin-top: 6px; }
    .photo-card { border: 1px solid #cbd5e1; border-radius: 9px; overflow: hidden; break-inside: avoid; background: #fff; }
    .photo-card img { width: 100%; height: 118px; object-fit: cover; display: block; }
    .photo-body { padding: 7px 9px; }
    .photo-title { font-size: 9pt; font-weight: 700; display: flex; justify-content: space-between; }
    .photo-tag { font-size: 7.8pt; color: ${accent}; font-weight: 600; margin: 2px 0 3px; }
    .photo-body ul { margin-left: 14px; font-size: 7.8pt; color: #334155; }
    .page-break { page-break-before: always; }
    .it-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
    .it-card { border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px; break-inside: avoid; font-size: 7.9pt; }
    .it-head { display: flex; justify-content: space-between; font-weight: 700; color: ${accent}; margin-bottom: 2px; }
    .footer { margin-top: 12px; padding-top: 6px; border-top: 1px solid #cbd5e1; font-size: 7.5pt; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div class="toolbar-info">
      <strong>Vista previa dinámica lista para PDF</strong> · ${active.meta.shortLabel} · ${spanRange} (${ts.totalNights} noches) · ${roomLabel}
    </div>
    <div class="toolbar-actions">
      <button type="button" class="tb-btn tb-primary" onclick="window.print()">🖨️ Guardar como PDF / Imprimir</button>
      <button type="button" class="tb-btn tb-secondary" onclick="window.close()">✕ Cerrar</button>
    </div>
  </div>

  <div class="header">
    <div class="header-top">
      <span class="pill">Pichurrones en Asia 2027 · PDF Dinámico Personalizado</span>
      <span class="header-meta">3 Adultos · ${spanRange} (${ts.totalNights} noches / ${ts.totalCalDays} días) · TC $${state.fxRate.toFixed(2)} MXN</span>
    </div>
    <h1>${active.meta.shortLabel}</h1>
    <p><strong>Ruta:</strong> ${active.meta.headline}</p>
    <p style="margin-top:3px;"><strong>Configuración activa:</strong> ${roomLabel} · ${b.intlFlight.name} · ${bagLabel}</p>
  </div>

  <div class="kpi-row">
    <div class="kpi main">
      <div class="lbl">Total 3 Adultos</div>
      <div class="val">${fmtUsd(b.grandTotalUsd)}</div>
      <div class="sub">${fmtMxn(b.grandTotalUsd)}</div>
    </div>
    <div class="kpi">
      <div class="lbl">Por Persona</div>
      <div class="val">${fmtUsd(b.perPersonUsd)}</div>
      <div class="sub">${fmtMxn(b.perPersonUsd)}</div>
    </div>
    <div class="kpi">
      <div class="lbl">Hospedaje (${ts.totalNights}n)</div>
      <div class="val">${fmtUsd(b.hotelsTotalUsd)}</div>
      <div class="sub">${roomLabel}</div>
    </div>
    <div class="kpi">
      <div class="lbl">Visas y Trámites</div>
      <div class="val">${fmtUsd(b.visasTotalUsd)}</div>
      <div class="sub">${b.needsUsVisa ? "Incluye Visa USA + Gestión" : "$0 Visa EE. UU."}</div>
    </div>
  </div>

  ${buildDynamicRouteSvg(active.destinations, accent)}

  <h2>1. Resumen de Presupuesto Personalizado (3 Adultos)</h2>
  <table>
    <thead>
      <tr>
        <th>Concepto</th>
        <th>Detalle Seleccionado</th>
        <th>Por Persona</th>
        <th>Total 3 Adultos (USD)</th>
        <th>Total (MXN)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Vuelo Internacional</strong></td>
        <td>${b.intlFlight.name} (${b.intlFlight.airlines})</td>
        <td>${fmtUsd(b.intlFlight.pricePerPersonUsd)}</td>
        <td>${fmtUsd(b.intlTotalUsd)}</td>
        <td>${fmtMxn(b.intlTotalUsd)}</td>
      </tr>
      <tr>
        <td><strong>Vuelos Internos (${b.internalCount})</strong></td>
        <td>${bagLabel}</td>
        <td>${fmtUsd(b.internalTotalUsd / n)}</td>
        <td>${fmtUsd(b.internalTotalUsd)}</td>
        <td>${fmtMxn(b.internalTotalUsd)}</td>
      </tr>
      <tr>
        <td><strong>Hospedaje (${ts.totalNights} noches)</strong></td>
        <td>${roomLabel} con hoteles activos seleccionados</td>
        <td>${fmtUsd(b.hotelsTotalUsd / n)}</td>
        <td>${fmtUsd(b.hotelsTotalUsd)}</td>
        <td>${fmtMxn(b.hotelsTotalUsd)}</td>
      </tr>
      <tr>
        <td><strong>Visas y Permisos</strong></td>
        <td>${b.needsUsVisa ? "e-Visas Asia + Visa EE. UU. ($555 + $6,000 MXN gestión)" : "Solo e-Visas / permisos de Asia ($0 Visa EE. UU.)"}</td>
        <td>${fmtUsd(b.visasTotalUsd / n)}</td>
        <td>${fmtUsd(b.visasTotalUsd)}</td>
        <td>${fmtMxn(b.visasTotalUsd)}</td>
      </tr>
      ${
        b.extraActivityUsd > 0
          ? `<tr><td><strong>Actividad Extra</strong></td><td>${b.extraActivityLabel}</td><td>${fmtUsd(b.extraActivityUsd / n)}</td><td>${fmtUsd(b.extraActivityUsd)}</td><td>${fmtMxn(b.extraActivityUsd)}</td></tr>`
          : ""
      }
      <tr class="total-row">
        <td colspan="2">TOTAL ESTIMADO PERSONALIZADO</td>
        <td>${fmtUsd(b.perPersonUsd)}</td>
        <td>${fmtUsd(b.grandTotalUsd)}</td>
        <td>${fmtMxn(b.grandTotalUsd)}</td>
      </tr>
    </tbody>
  </table>

  <h2>2. Vuelos Internos con tus Fechas Actualizadas</h2>
  <table>
    <thead>
      <tr>
        <th>Ruta</th>
        <th>Fecha Calculada</th>
        <th>Aerolínea Sugerida</th>
        <th>Duración</th>
        <th>Total 3 Adultos</th>
      </tr>
    </thead>
    <tbody>${internalRowsHtml}</tbody>
  </table>

  <div class="page-break"></div>
  <h2>3. Comparador de Hoteles con Baño Privado (5 por Ciudad · ✅ Activo)</h2>
  ${hotelsSectionHtml}

  <div class="page-break"></div>
  <h2>4. Destinos y Experiencias del Recorrido</h2>
  <div class="gallery">
    ${galleryCards
      .map(
        (c) => `
      <div class="photo-card">
        <img src="${resolveAsset(c.image)}" alt="${c.city}" />
        <div class="photo-body">
          <div class="photo-title"><span>${c.city}</span><span style="color:${accent};font-size:8pt;">${c.nights}</span></div>
          <div class="photo-tag">${c.tagline}</div>
          <ul>${(c.experiences || []).slice(0, 3).map((e) => `<li>${e}</li>`).join("")}</ul>
        </div>
      </div>
    `
      )
      .join("")}
  </div>

  <div class="page-break"></div>
  <h2>5. Itinerario Día por Día (${spanRange})</h2>
  <div class="it-grid">
    ${active.itinerary
      .map(
        (it) => `
      <div class="it-card">
        <div class="it-head"><span>Día ${it.day} · ${it.date}</span><span>${it.city}</span></div>
        <div><strong>${it.title}</strong></div>
        <div style="color:#475569;margin-top:2px;">${it.details}</div>
      </div>
    `
      )
      .join("")}
  </div>

  <div class="footer">
    Pichurrones en Asia 2027 · PDF dinámico generado desde el dashboard con fechas ${spanRange} · Precios de referencia en USD/MXN sujetos a disponibilidad al reservar.
  </div>
</body>
</html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
  }

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
    loadUrlParams();
    const depInput = document.getElementById("input-depart-date");
    const retInput = document.getElementById("input-return-date");
    if (depInput) depInput.value = state.departDate;
    if (retInput) retInput.value = state.returnDate;
    document.querySelectorAll("[data-scenario]").forEach((b) => {
      b.classList.toggle("active", b.dataset.scenario === state.scenarioId);
    });
    renderIntlFlightsSelect();
    initMap();
    renderInternalFlightsTable();
    renderHotelsTable();
    renderItinerary();
    renderVisasAndLinks();
    renderChecklistAndTips();
    renderObservations();
    bindControls();
    renderBudget();
  });
})();
