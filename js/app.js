// Lógica interactiva del Dashboard Sudeste Asiático 2027

(function () {
  const state = {
    scenarioId: "six-cities", // "six-cities" | ...
    roomMode: "triple", // "triple" | "split"
    intlFlightId: "us-hub",
    bagMode: "20kg", // "20kg" | "carryon"
    fxRate: TRIP_DATA.meta.defaultExchangeRate,
    itineraryFilter: "all",
    activeCityId: "sgn",
    hotelCompareCityId: null,
    selectedHotels: {} // { [cityId]: hotelId } — overrides base hotel per city
  };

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
    if (scenarioId === "five-cities") {
      return {
        meta: sc,
        destinations: sc.destinations,
        internalFlights: sc.internalFlights,
        visas: sc.visas,
        itinerary: sc.itinerary
      };
    }
    if (scenarioId === "six-cities-cnx-end") {
      return {
        meta: sc,
        destinations: sc.destinations,
        internalFlights: sc.internalFlights,
        visas: TRIP_DATA.visas,
        itinerary: sc.itinerary
      };
    }
    if (scenarioId === "six-cities-disney") {
      return {
        meta: sc,
        destinations: sc.destinations,
        internalFlights: TRIP_DATA.internalFlights,
        visas: TRIP_DATA.visas,
        itinerary: sc.itinerary
      };
    }
    if (scenarioId === "budget-6500-no-us") {
      const five = TRIP_DATA.scenarios["five-cities"];
      return {
        meta: sc,
        destinations: sc.destinations,
        internalFlights: five.internalFlights,
        visas: five.visas,
        itinerary: five.itinerary
      };
    }
    if (scenarioId === "six-cities-no-us-smart-bag") {
      return {
        meta: sc,
        destinations: sc.destinations,
        internalFlights: sc.internalFlights,
        visas: TRIP_DATA.visas,
        itinerary: TRIP_DATA.itinerary
      };
    }
    if (scenarioId === "antigravity-signature" || scenarioId === "five-cities-no-kul-cnx-end") {
      return {
        meta: sc,
        destinations: sc.destinations,
        internalFlights: sc.internalFlights,
        visas: sc.visas,
        itinerary: sc.itinerary
      };
    }
    return {
      meta: sc,
      destinations: TRIP_DATA.destinations,
      internalFlights: TRIP_DATA.internalFlights,
      visas: TRIP_DATA.visas,
      itinerary: TRIP_DATA.itinerary
    };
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
              <span class="stop-nights">${d.nights} noches</span>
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
    const pdfMap = {
      "six-cities": { path: "pdfs/Escenario_A_6_Destinos_Original.pdf?v=18", name: "Escenario_A_6_Destinos_Original.pdf", label: "Escenario A · 6 Destinos (Original)" },
      "five-cities": { path: "pdfs/Escenario_B_5_Destinos_Sin_Camboya.pdf?v=18", name: "Escenario_B_5_Destinos_Sin_Camboya.pdf", label: "Escenario B · 5 Destinos (Sin Camboya)" },
      "six-cities-ultra": { path: "pdfs/Escenario_C_6_Destinos_Ultra_Economico_LAX.pdf?v=18", name: "Escenario_C_6_Destinos_Ultra_Economico_LAX.pdf", label: "Escenario C · 6 Destinos (vía LAX)" },
      "six-cities-cnx-end": { path: "pdfs/Escenario_D_6_Destinos_Final_Chiang_Mai.pdf?v=18", name: "Escenario_D_6_Destinos_Final_Chiang_Mai.pdf", label: "Escenario D · Final en Chiang Mai" },
      "six-cities-disney": { path: "pdfs/Escenario_E_6_Destinos_Disneyland_LAX.pdf?v=18", name: "Escenario_E_6_Destinos_Disneyland_LAX.pdf", label: "Escenario E · +Disneyland (LAX)" },
      "budget-6500-no-us": { path: "pdfs/Escenario_F_Meta_6500_Sin_Visa_USA.pdf?v=18", name: "Escenario_F_Meta_6500_Sin_Visa_USA.pdf", label: "Escenario F · Meta ≤$6,500 Sin USA" },
      "six-cities-no-us-smart-bag": { path: "pdfs/Escenario_G_6_Destinos_Sin_Visa_USA_Compras.pdf?v=18", name: "Escenario_G_6_Destinos_Sin_Visa_USA_Compras.pdf", label: "Escenario G · 6 Dest. Sin USA (Compras)" },
      "antigravity-signature": { path: "pdfs/Escenario_H_Propuesta_Autor_Antigravity.pdf?v=18", name: "Escenario_H_Propuesta_Autor_Antigravity.pdf", label: "Escenario H · Propuesta de Autor ✨" },
      "five-cities-no-kul-cnx-end": { path: "pdfs/Escenario_I_5_Destinos_Sin_KUL_Final_Chiang_Mai.pdf?v=19", name: "Escenario_I_5_Destinos_Sin_KUL_Final_Chiang_Mai.pdf", label: "Escenario I · Base G sin KL (Final Chiang Mai)" }
    };
    const pdfInfo = pdfMap[state.scenarioId];
    const pdfBtn = document.getElementById("btn-download-pdf");
    const pdfViewBtn = document.getElementById("btn-view-pdf");
    if (pdfBtn && pdfInfo) {
      pdfBtn.href = pdfInfo.path;
      pdfBtn.setAttribute("download", pdfInfo.name);
      pdfBtn.textContent = `⬇️ Descargar PDF (${pdfInfo.label.split(" · ")[0]})`;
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
        title: "Hospedaje (19 Noches)",
        usd: b.hotelsTotalUsd,
        note: `${state.roomMode === "triple" ? "1 Hab. Triple" : "1 Doble + 1 Sencilla"} · ${fmtUsd(b.hotelsTotalUsd / 19)}/noche prom.`,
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

  // Boot
  document.addEventListener("DOMContentLoaded", () => {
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
