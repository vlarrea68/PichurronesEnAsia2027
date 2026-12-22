// Datos estructurados del Plan de Viaje Familiar al Sudeste Asiático (Julio–Agosto 2027)
// Fecha de consulta de referencia: 21 de diciembre de 2026
// Tipo de cambio de referencia Banxico/mercado: 19.95 MXN por 1 USD

const TRIP_DATA = {
  meta: {
    title: "Pichurrones en Asia 2027",
    subtitle: "Planificador Familiar · 3 Adultos",
    travelers: 3,
    usVisaFeeUsd: 185, // Tarifa oficial MRV B1/B2 EE. UU. ($185 USD/adulto, vigencia 10 años)
    usVisaManagementMxn: 6000, // Costo de gestión del trámite de visa EE. UU. ($6,000 MXN total para los 3 ≈ $301 USD)
    defaultExchangeRate: 19.95,
    referenceDate: "21 de diciembre de 2026",
    departureDate: "Viernes 16 de julio de 2027 (noche)",
    returnDate: "Jueves 5 o Viernes 6 de agosto de 2027",
    totalNights: 19,
    routeSummary: "CDMX → Ho Chi Minh → Siem Reap → Bangkok → Chiang Mai → Phuket → Kuala Lumpur → CDMX"
  },

  internationalFlights: [
    {
      id: "lax-hack",
      name: "Ultra-Económica: Posicionamiento vía LAX (2 Boletos)",
      airlines: "Volaris/Viva (MEX↔LAX) + Philippine Airlines / Air China / XiamenAir",
      routingOut: "MEX → LAX (colchón 6–8h) → MNL/PEK/XMN → SGN",
      routingBack: "KUL → MNL/PEK/XMN → LAX (colchón 6–8h) → MEX",
      layoverHub: "Los Ángeles (LAX) + Manila (MNL) o China (PEK/XMN)",
      layoverDuration: "6h – 8h en LAX (self-transfer) + 2–5h en Asia",
      requiresUsVisa: true,
      layoverStrategy: "Truco de posicionamiento: comprar MEX↔LAX aparte (~$260 USD c/maleta) + transpacífico desde LAX (~$790 USD con Philippine Airlines o Air China/XiamenAir). Ahorra $690 USD totales.",
      duration: "32–40 h (incluye colchón de seguridad en LAX)",
      baggage: "1 maleta 23 kg en Volaris/Viva + 1–2 maletas 23 kg en PAL/Air China",
      pricePerPersonUsd: 1050,
      badge: "Ultra-Económica (-$690)",
      isRecommendedBase: false,
      layoverVisaNote: "Requiere visa EE. UU. vigente (obligatorio pasar migración en LAX). Manila airside sin visa; China tránsito sin visa 24h/240h TWOV para mexicanos."
    },
    {
      id: "us-hub",
      name: "Opción Económica (vía EE. UU. + Asia)",
      airlines: "United Airlines / EVA Air / Korean Air (Open-Jaw)",
      routingOut: "MEX → LAX/SFO → TPE/ICN → SGN",
      routingBack: "KUL → TPE/ICN → LAX/SFO → MEX",
      layoverHub: "Los Ángeles (LAX) / San Francisco (SFO) + Taipéi o Seúl",
      layoverDuration: "2h – 4h por escala (técnicas)",
      requiresUsVisa: true,
      layoverStrategy: "Escalas técnicas eficientes (2–4 h), no diseñadas para salir. Si vuelan con Korean Air vía Seúl (ICN), existen escalas de 6–10 h con tours de tránsito gratis.",
      duration: "27–33 h por trayecto",
      baggage: "1 maleta documentada (23 kg) + equipaje de mano (tarifa Economy estándar)",
      pricePerPersonUsd: 1280,
      badge: "Más Económica",
      isRecommendedBase: true,
      layoverVisaNote: "Requiere visa de EE. UU. vigente; tránsito en TPE/ICN sin visa airside."
    },
    {
      id: "turkish-ist",
      name: "Escala Larga en Estambul + Touristanbul",
      airlines: "Turkish Airlines (Open-Jaw)",
      routingOut: "MEX → IST → SGN",
      routingBack: "KUL → IST → MEX",
      layoverHub: "Estambul (IST)",
      layoverDuration: "8h – 14h (Touristanbul: 6–24h)",
      requiresUsVisa: false,
      layoverStrategy: "Escala diurna de 8–14 h aprovechable con Touristanbul GRATIS (transporte, guía, museos y comida sin pagar hotel). Escalas >20 h califican a hotel 4★ gratis.",
      duration: "28–36 h (incl. escala turística)",
      baggage: "1–2 maletas documentadas (23–30 kg según tarifa) + equipaje de mano",
      pricePerPersonUsd: 1380,
      badge: "Mejor Escala Gratis",
      isRecommendedBase: false,
      layoverVisaNote: "NO requiere visa de EE. UU. · e-Visa Turquía: $0 USD (GRATIS en evisa.gov.tr)."
    },
    {
      id: "ana-tokyo",
      name: "Escala Larga Diurna en Tokio (ANA)",
      airlines: "ANA — All Nippon Airways (Open-Jaw)",
      routingOut: "MEX → NRT (NH179) → SGN (NH833)",
      routingBack: "KUL → NRT/HND → MEX (NH180)",
      layoverHub: "Tokio Narita (NRT)",
      layoverDuration: "~7h 45m – 8h (Ida: 11:23–19:15)",
      requiresUsVisa: false,
      layoverStrategy: "Llegada diurna a NRT (~11:23) y salida a SGN (~19:15): ~4.5–5 h útiles para visitar Naritasan (10 min en tren) o Asakusa en Tokio sin pagar hotel.",
      duration: "26–34 h (incl. escala diurna)",
      baggage: "2 maletas documentadas (23 kg c/u) + equipaje de mano",
      pricePerPersonUsd: 1450,
      badge: "Sin Visa en Escala",
      isRecommendedBase: false,
      layoverVisaNote: "NO requiere visa de EE. UU. · Japón exento de visa para mexicanos (hasta 90 días)."
    },
    {
      id: "emirates-dxb",
      name: "Escala Larga en Dubái (Emirates)",
      airlines: "Emirates (vía Barcelona + Dubái)",
      routingOut: "MEX → BCN (1h 45m) → DXB → SGN",
      routingBack: "KUL → DXB → BCN → MEX",
      layoverHub: "Dubái (DXB)",
      layoverDuration: "9h 05m (Ida: 00:30–09:35) o 3h 30m",
      requiresUsVisa: false,
      layoverStrategy: "Escala técnica de 1h 45m en Barcelona + 9h 05m en Dubái (EK392) o escala diurna en regreso. Metro directo desde Terminal 3 a Burj Khalifa / Dubai Mall (~25 min).",
      duration: "30–38 h",
      baggage: "Equipaje documentado (25–30 kg) + equipaje de mano",
      pricePerPersonUsd: 1750,
      badge: "Premium / Sin Visa",
      isRecommendedBase: false,
      layoverVisaNote: "NO requiere visa de EE. UU. · Dubái (EAU) exento de visa para mexicanos."
    }
  ],

  layoverGuides: [
    {
      id: "turkish-ist",
      hub: "Estambul, Turquía (IST)",
      airline: "Turkish Airlines",
      durationWindow: "8h – 14h (Touristanbul aplica de 6h a 24h)",
      usefulTime: "3.5h a 9.5h según turno elegido",
      usVisa: "No requiere visa de EE. UU.",
      entryRule: "e-Visa Turquía GRATIS ($0 USD) en evisa.gov.tr",
      transitToCity: "Autobús privado GRATIS incluido por Turkish Airlines (~45–60 min al casco antiguo)",
      highlights: [
        "Turnos diarios oficiales de Touristanbul: 08:00–11:30, 08:30–15:00, 08:30–18:00, 12:00–18:00, 16:00–21:30 y 18:30–23:00.",
        "Qué incluye gratis: transporte redondo, guía oficial, entradas seleccionadas y desayuno/almuerzo turco.",
        "Lugares clave: Plaza Sultanahmet, Mezquita Azul, exterior de Santa Sofía, Palacio Topkapı y Gran Bazar (o crucero nocturno por el Bósforo).",
        "Tip clave: registrarse en el mostrador Touristanbul (Llegadas, frente a Meeting Point #4) 30 min antes; dejar mínimo 1h 25m antes del siguiente vuelo."
      ],
      tip: "Mejor relación costo-experiencia: conocen Estambul sin gastar en transporte, tours ni hotel. Si su escala supera 20h, pueden optar en su lugar por hotel 4★ gratis (Stopover in Istanbul)."
    },
    {
      id: "ana-tokyo",
      hub: "Tokio Narita, Japón (NRT)",
      airline: "ANA — All Nippon Airways",
      durationWindow: "~7h 45m – 8h en ida (llega ~11:23, sale ~19:15 a SGN)",
      usefulTime: "~4.5h a 5h libres fuera del aeropuerto",
      usVisa: "No requiere visa de EE. UU.",
      entryRule: "Sin visa para mexicanos (registrar Visit Japan Web)",
      transitToCity: "Tren local a Narita: 10 min (~$2 USD) · Skyliner a Tokio (Ueno): 40 min (~$17 USD)",
      highlights: [
        "Plan A (Recomendado y sin estrés para 3 adultos): Pueblo tradicional de Narita y Templo Naritasan Shinsho-ji (a 10 min en tren).",
        "Recorrer la calle histórica Omotesando, probar ramen o anguila asada (unagi) tradicional y pasear por los jardines y pagodas de Naritasan.",
        "Plan B (Exprés a Tokio centro): Keisei Skyliner a Ueno + 10 min en metro a Asakusa para visitar el Templo Senso-ji y compras rápidas en Nakamise.",
        "Tip clave: el equipaje documentado sigue directo a Ho Chi Minh; pueden dejar mochilas en lockers de la Terminal 1 (~$4–6 USD)."
      ],
      tip: "Escala 100% diurna con logística japonesa impecable. En el regreso (KUL → NRT → MEX), verifiquen al cotizar si conecta el mismo día con NH180 (16:50) o si requiere noche en Tokio."
    },
    {
      id: "emirates-dxb",
      hub: "Dubái, Emiratos Árabes Unidos (DXB)",
      airline: "Emirates (vía Barcelona 1h 45m)",
      durationWindow: "9h 05m en ida (00:30–09:35 con EK392) o escala diurna en regreso",
      usefulTime: "~5h a 6h útiles",
      usVisa: "No requiere visa de EE. UU.",
      entryRule: "Sin visa para mexicanos (acuerdo bilateral EAU)",
      transitToCity: "Metro de Dubái Línea Roja directo desde Terminal 3 (~25 min a Burj Khalifa/Dubai Mall, ~$2 USD)",
      highlights: [
        "En escala de madrugada (00:30–09:35): descansar en lounge/hotel de tránsito (revisar elegibilidad a Dubai Connect) y hacer salida corta al amanecer (~06:30).",
        "En escala diurna (ideal en regreso): tomar el Metro Línea Roja hasta estación Burj Khalifa / Dubai Mall (todo con aire acondicionado).",
        "Recorrer el Dubai Mall, ver el Acuario gigante, mirador exterior del Burj Khalifa y parada rápida frente al Museo del Futuro.",
        "Tip clave: en julio y agosto Dubái supera los 42 °C al aire libre; priorizar espacios climatizados y metro conectado."
      ],
      tip: "Excelente servicio a bordo y sin visa, aunque más costosa (+$470 USD/persona vs. base) y con calor extremo en verano."
    },
    {
      id: "us-hub",
      hub: "EE. UU. (LAX/SFO) + Seúl (ICN) / Taipéi (TPE)",
      airline: "United / Korean Air / EVA Air",
      durationWindow: "2h – 4h por escala (técnicas) · Opcional 6h – 10h en Seúl (ICN)",
      usefulTime: "En escala técnica: solo aeropuerto · En Seúl larga: 4h – 6h",
      usVisa: "Sí requiere visa de EE. UU. vigente",
      entryRule: "EE. UU. con visa · Corea del Sur (Seúl) sin visa para mexicanos",
      transitToCity: "En Seúl (ICN): Free Transit Tour oficial del aeropuerto (1h a 5h gratis)",
      highlights: [
        "En la tarifa más barata las escalas suelen ser cortas (2–4 h) para llegar lo antes posible a Vietnam.",
        "Si eligen Korean Air con escala larga diurna en Seúl Incheon (ICN, 6–10 h), pueden tomar el Free Transit Tour oficial del aeropuerto (Palacio Gyeongbokgung, aldea Bukchon o templo tradicional).",
        "Si vuelan con EVA Air vía Taipéi (TPE), recuerden que México requiere visa para salir del aeropuerto de Taiwán (el tránsito sin salir sí es libre)."
      ],
      tip: "Es la opción más económica si ya tienen su visa americana lista y priorizan ahorrar ~$300–$510 USD totales sobre hacer turismo en escala."
    }
  ],

  internalFlights: [
    {
      id: "leg-1",
      order: 1,
      from: "Ciudad Ho Chi Minh (SGN)",
      to: "Siem Reap (SAI)",
      date: "Mié 21 jul 2027",
      airlines: "Cambodia Angkor Air / Vietnam Airlines",
      duration: "1h 15m (Directo)",
      suggestedTime: "11:30 – 12:45",
      basePriceUsd: 115,
      baggage20kgUsd: 0, // aerolínea tradicional suele incluir 20-23 kg
      notes: "Vuelo directo; evita escalas de 12+ h en low-cost. Incluye equipaje documentado en tarifa estándar."
    },
    {
      id: "leg-2",
      order: 2,
      from: "Siem Reap (SAI)",
      to: "Bangkok Don Mueang (DMK)",
      date: "Sáb 24 jul 2027",
      airlines: "Thai AirAsia",
      duration: "1h 10m (Directo)",
      suggestedTime: "10:45 – 11:55",
      basePriceUsd: 95,
      baggage20kgUsd: 22,
      notes: "Primera y ÚNICA entrada a Tailandia (ahorra $160 USD/persona en e-Visa al no requerir entrada múltiple)."
    },
    {
      id: "leg-3",
      order: 3,
      from: "Bangkok (DMK/BKK)",
      to: "Chiang Mai (CNX)",
      date: "Mié 28 jul 2027",
      airlines: "Thai AirAsia / Thai VietJet Air",
      duration: "1h 15m (Directo)",
      suggestedTime: "09:30 – 10:45",
      basePriceUsd: 45,
      baggage20kgUsd: 20,
      notes: "Vuelo doméstico frecuente (más de 20 frecuencias diarias). Llegar 2 h antes a DMK."
    },
    {
      id: "leg-4",
      order: 4,
      from: "Chiang Mai (CNX)",
      to: "Phuket (HKT)",
      date: "Sáb 31 jul 2027",
      airlines: "Thai AirAsia / Thai VietJet Air",
      duration: "2h 05m (Directo)",
      suggestedTime: "10:15 – 12:20",
      basePriceUsd: 65,
      baggage20kgUsd: 20,
      notes: "Vuelo directo norte-sur: evita regresar a Bangkok y ahorra medio día de traslado."
    },
    {
      id: "leg-5",
      order: 5,
      from: "Phuket (HKT)",
      to: "Kuala Lumpur (KUL)",
      date: "Mar 3 ago 2027",
      airlines: "AirAsia / Batik Air",
      duration: "1h 35m (Directo)",
      suggestedTime: "11:00 – 13:35 (+1h huso)",
      basePriceUsd: 60,
      baggage20kgUsd: 22,
      notes: "Salida definitiva de Tailandia. Malasia es libre de visa para mexicanos (solo llenar MDAC)."
    }
  ],

  destinations: [
    {
      order: 1,
      id: "sgn",
      city: "Ciudad Ho Chi Minh (Saigón)",
      country: "Vietnam",
      airport: "SGN",
      dates: "18 – 21 jul 2027",
      nights: 3,
      coords: [10.7769, 106.7009],
      hotelCoords: [10.7725, 106.6980],
      weatherNote: "Lluvias breves vespertinas (25–32 °C), mañanas ideales para caminar.",
      highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Mercado Ben Thanh", "Oficina Central de Correos y Ópera"],
      hotel: {
        name: "Golden Queen Aparthotel",
        zone: "Distrito 1 (Centro histórico, zona tranquila)",
        rating: 9.6,
        platform: "Booking.com",
        triplePriceNightUsd: 58,
        doublePlusSingleNightUsd: 92,
        roomConfig: "1 Habitación Triple / Familiar amplia (1 cama doble + 1 individual)",
        alternative: "KOVA Hotel - Bui Vien Central (~8.8/10, ~$45 USD/noche)",
        url: "https://www.booking.com/searchresults.html?ss=Golden+Queen+Aparthotel+Ho+Chi+Minh+City"
      }
    },
    {
      order: 2,
      id: "sai",
      city: "Siem Reap / Angkor Wat",
      country: "Camboya",
      airport: "SAI",
      dates: "21 – 24 jul 2027",
      nights: 3,
      coords: [13.3633, 103.8564],
      hotelCoords: [13.3548, 103.8555],
      weatherNote: "Templos rodeados de selva verde intensa y menos multitudes que en invierno.",
      highlights: ["Amanecer en Angkor Wat", "Angkor Thom y Bayon", "Ta Prohm", "Pub Street y Old Market"],
      hotel: {
        name: "ibis Styles Siem Reap",
        zone: "Centro (junto a Old Market y Pub Street)",
        rating: 8.8,
        platform: "Booking.com",
        triplePriceNightUsd: 60,
        doublePlusSingleNightUsd: 96,
        roomConfig: "1 Habitación Familiar / Triple moderna con alberca en azotea",
        alternative: "Koulen Central Hotel (~9.3/10, ~$72 USD/noche con desayuno)",
        url: "https://www.booking.com/searchresults.html?ss=ibis+Styles+Siem+Reap"
      }
    },
    {
      order: 3,
      id: "bkk",
      city: "Bangkok",
      country: "Tailandia",
      airport: "DMK / BKK",
      dates: "24 – 28 jul 2027",
      nights: 4,
      coords: [13.7563, 100.5018],
      hotelCoords: [13.7365, 100.5625],
      weatherNote: "Cálido (27–33 °C) con chubascos cortos por la tarde. Excelente conectividad BTS/MRT.",
      highlights: ["Gran Palacio y Wat Phra Kaew", "Wat Pho y Wat Arun", "Crucero por río Chao Phraya", "Excursión a Ayutthaya o Mercado del Tren"],
      hotel: {
        name: "Tints of Blue Hotel",
        zone: "Sukhumvit Soi 27 (cerca de BTS Asok y MRT Sukhumvit)",
        rating: 8.6,
        platform: "Booking.com",
        triplePriceNightUsd: 65,
        doublePlusSingleNightUsd: 105,
        roomConfig: "1 Habitación Triple espaciosa en calle tranquila con alberca",
        alternative: "The Cozi Inn Pratunam (~8.3/10, ~$52 USD/noche)",
        url: "https://www.booking.com/searchresults.html?ss=Tints+of+Blue+Hotel+Bangkok"
      }
    },
    {
      order: 4,
      id: "cnx",
      city: "Chiang Mai",
      country: "Tailandia",
      airport: "CNX",
      dates: "28 – 31 jul 2027",
      nights: 3,
      coords: [18.7883, 98.9853],
      hotelCoords: [18.7877, 98.9931],
      weatherNote: "Más fresco y montañoso que el sur (23–31 °C). Ritmo relajado y cultural.",
      highlights: ["Wat Phra That Doi Suthep", "Templo Blanco (Wat Rong Khun · Chiang Rai)", "Santuario ético de elefantes", "Ciudad Antigua y Night Bazaar"],
      hotel: {
        name: "POR Thapae Gate",
        zone: "Ciudad Antigua (a pasos de Tha Phae Gate)",
        rating: 9.2,
        platform: "Booking.com",
        triplePriceNightUsd: 70,
        doublePlusSingleNightUsd: 112,
        roomConfig: "1 Habitación Triple con alberca, café, agua y snacks todo el día",
        alternative: "Nine Hotel Chiangmai (~8.6/10, ~$58 USD/noche)",
        url: "https://www.booking.com/searchresults.html?ss=POR+Thapae+Gate+Chiang+Mai"
      }
    },
    {
      order: 5,
      id: "hkt",
      city: "Phuket",
      country: "Tailandia",
      airport: "HKT",
      dates: "31 jul – 3 ago 2027",
      nights: 3,
      coords: [7.8804, 98.3923],
      hotelCoords: [7.8206, 98.3012],
      weatherNote: "Temporada de monzón en Mar de Andamán: estancia optimizada a 3 noches con plan flexible de playa/Old Town.",
      highlights: ["Playa Kata y mirador Karon", "Phuket Old Town (arquitectura sino-portuguesa)", "Excursión a Bahía de Phang Nga (aguas más protegidas)", "Gran Buda"],
      hotel: {
        name: "Alura Boutique",
        zone: "Kata Beach (a 9 min caminando de la playa, ambiente familiar)",
        rating: 9.5,
        platform: "Booking.com",
        triplePriceNightUsd: 62,
        doublePlusSingleNightUsd: 98,
        roomConfig: "1 Habitación Triple / Familiar moderna y tranquila",
        alternative: "Twelve 8 Boutique House en Phuket Old Town (~8.4/10, ~$52 USD/noche)",
        url: "https://www.booking.com/searchresults.html?ss=Alura+Boutique+Kata+Beach+Phuket"
      }
    },
    {
      order: 6,
      id: "kul",
      city: "Kuala Lumpur",
      country: "Malasia",
      airport: "KUL",
      dates: "3 – 6 ago 2027",
      nights: 3,
      coords: [3.1390, 101.6869],
      hotelCoords: [3.1462, 101.7010],
      weatherNote: "Clima más seco en la costa oeste peninsular en agosto; cierre cómodo y moderno.",
      highlights: ["Torres Petronas y parque KLCC", "Cuevas de Batu", "Chinatown (Petaling Street) y Jalan Alor", "Mercado Central y compras finales"],
      hotel: {
        name: "AnCasa Hotel Kuala Lumpur",
        zone: "Chinatown / acceso a Bukit Bintang y LRT Plaza Rakyat",
        rating: 8.1,
        platform: "Booking.com",
        triplePriceNightUsd: 55,
        doublePlusSingleNightUsd: 88,
        roomConfig: "1 Habitación Triple / Familiar (+ tasa turística ~RM 10/noche en sitio)",
        alternative: "Hilton Garden Inn Kuala Lumpur South (~8.2/10, ~$62 USD/noche)",
        url: "https://www.booking.com/searchresults.html?ss=AnCasa+Hotel+Kuala+Lumpur"
      }
    }
  ],

  visas: [
    {
      country: "Vietnam",
      requirement: "e-Visa Obligatoria",
      costUsd: 25,
      validity: "Entrada única hasta 90 días",
      extraForm: "Pasaporte vigente ≥ 6 meses",
      portalName: "Portal Oficial e-Visa Vietnam",
      portalUrl: "https://evisa.gov.vn",
      status: "required"
    },
    {
      country: "Camboya",
      requirement: "e-Visa o Visa on Arrival",
      costUsd: 36,
      validity: "Turista Tipo T (30 días). $30 USD en aeropuerto o $36 USD online",
      extraForm: "Cambodia e-Arrival (arrival.gov.kh) obligatorio 7 días antes",
      portalName: "Portal Oficial e-Visa Camboya",
      portalUrl: "https://www.evisa.gov.kh",
      status: "required"
    },
    {
      country: "Tailandia",
      requirement: "e-Visa Obligatoria (Entrada Única)",
      costUsd: 40,
      validity: "Visa Turista TR (entrada única). Ahorra $160 USD/persona vs. múltiple",
      extraForm: "Thailand Digital Arrival Card (TDAC) 3 días antes",
      portalName: "Portal Oficial Thai e-Visa",
      portalUrl: "https://www.thaievisa.go.th",
      status: "required"
    },
    {
      country: "Malasia",
      requirement: "Exento de Visa",
      costUsd: 0,
      validity: "Hasta 30 días de turismo sin visa para mexicanos",
      extraForm: "Malaysia Digital Arrival Card (MDAC) obligatorio 3 días antes",
      portalName: "Portal Oficial MDAC Malasia",
      portalUrl: "https://imigresen-online.imi.gov.my/mdac/main",
      status: "free"
    },
    {
      country: "Escalas (Japón / Turquía / Dubái)",
      requirement: "Sin costo para mexicanos",
      costUsd: 0,
      validity: "Japón y EAU sin visa; Turquía e-Visa GRATIS ($0 USD en evisa.gov.tr)",
      extraForm: "EE. UU. requiere visa americana vigente si se elige escala en LAX/SFO",
      portalName: "Portal Oficial e-Visa Turquía",
      portalUrl: "https://www.evisa.gov.tr",
      status: "free"
    }
  ],

  itinerary: [
    {
      day: 1,
      date: "Vie 16 jul 2027",
      cityId: "flight",
      location: "CDMX (MEX) → En vuelo",
      title: "Salida nocturna desde Ciudad de México",
      transport: "Vuelo internacional Open-Jaw (Opción EE. UU., ANA Tokio o Turkish Estambul)",
      details: "Presentarse 3.5 h antes en MEX. Documentar maletas hasta Ho Chi Minh (SGN) si es boleto único. Llevar ropa cómoda y kit de hidratación para vuelo largo."
    },
    {
      day: 2,
      date: "Sáb 17 jul 2027",
      cityId: "flight",
      location: "En tránsito / Escala larga aprovechable",
      title: "Cruce de husos horarios o escala turística diurna",
      transport: "Escala en Tokio (NRT), Estambul (Touristanbul) o hub de EE. UU.",
      details: "Si eligen Turkish Airlines (6–24 h en IST) toman el Touristanbul gratuito. Si eligen ANA (escala diurna en Tokio), pueden salir sin visa a Naritasan o Tokio centro sin pagar hotel."
    },
    {
      day: 3,
      date: "Dom 18 jul 2027",
      cityId: "sgn",
      location: "Ciudad Ho Chi Minh (Vietnam)",
      title: "Llegada a Saigón y adaptación al horario",
      transport: "Grab o taxi oficial aeropuerto SGN → Distrito 1 (~30–40 min, ~$8 USD)",
      details: "Check-in en Golden Queen Aparthotel. Paseo suave por la calle peatonal Nguyen Hue, café vietnamita con huevo y cena ligera para vencer el jet lag."
    },
    {
      day: 4,
      date: "Lun 19 jul 2027",
      cityId: "sgn",
      location: "Ciudad Ho Chi Minh (Vietnam)",
      title: "Historia y arquitectura del Distrito 1",
      transport: "Caminata + Grab económico (~$2–3 USD por trayecto)",
      details: "Mañana: Palacio de la Reunificación, Catedral de Notre Dame (exterior), Oficina Central de Correos y Museo de Vestigios de la Guerra. Tarde: Mercado Ben Thanh y cena en restaurante local."
    },
    {
      day: 5,
      date: "Mar 20 jul 2027",
      cityId: "sgn",
      location: "Ciudad Ho Chi Minh (Vietnam)",
      title: "Excursión a los Túneles de Cu Chi (medio día)",
      transport: "Tour guiado con A/C (salida 08:00, regreso 14:30)",
      details: "Recorrido histórico por Cu Chi por la mañana antes del calor fuerte. Tarde libre de descanso en el hotel o visita a la terraza Bitexco / Ópera."
    },
    {
      day: 6,
      date: "Mié 21 jul 2027",
      cityId: "sai",
      location: "Ho Chi Minh → Siem Reap (Camboya)",
      title: "Vuelo directo a Camboya y primer contacto",
      transport: "Vuelo SGN → SAI (11:30–12:45, 1h 15m) + traslado aeropuerto SAI al centro (~50 min, ~$25 USD taxi)",
      details: "Check-in en ibis Styles Siem Reap. Tarde en la alberca de la azotea y caminata nocturna por Old Market y Pub Street. Comprar/verificar Angkor 3-Day Pass ($62 USD)."
    },
    {
      day: 7,
      date: "Jue 22 jul 2027",
      cityId: "sai",
      location: "Siem Reap / Angkor Wat (Camboya)",
      title: "Circuito Corto: Angkor Wat, Bayon y Ta Prohm",
      transport: "Tuk-tuk privado o auto con A/C para 3 adultos (~$25–40 USD/día — recomendado auto con A/C por comodidad)",
      details: "Salida temprano (05:00) para amanecer en Angkor Wat. Desayuno/pausa al mediodía para evitar el pico de calor, y por la tarde Angkor Thom (Bayon) y Ta Prohm (templo de las raíces)."
    },
    {
      day: 8,
      date: "Vie 23 jul 2027",
      cityId: "sai",
      location: "Siem Reap / Angkor Wat (Camboya)",
      title: "Circuito Largo y Banteay Srei o Lago Tonlé Sap",
      transport: "Auto privado con A/C",
      details: "Mañana: Banteay Srei (templo rosado tallado en piedra) y Preah Khan. Tarde opcional: descanso, masaje jemer tradicional o pueblo flotante Kampong Phluk."
    },
    {
      day: 9,
      date: "Sáb 24 jul 2027",
      cityId: "bkk",
      location: "Siem Reap → Bangkok (Tailandia)",
      title: "Vuelo a Bangkok (entrada única a Tailandia)",
      transport: "Vuelo Thai AirAsia SAI → DMK (10:45–11:55, 1h 10m) + Grab a Sukhumvit (~45 min)",
      details: "Migración con Thai e-Visa y TDAC. Check-in en Tints of Blue Hotel (Sukhumvit Soi 27). Tarde-noche: centro comercial Terminal 21 (food court Pier 21 súper económico) o paseo en BTS."
    },
    {
      day: 10,
      date: "Dom 25 jul 2027",
      cityId: "bkk",
      location: "Bangkok (Tailandia)",
      title: "Bangkok Histórico y Río Chao Phraya",
      transport: "BTS + barco público Chao Phraya Express (bandera naranja, ~$0.50 USD)",
      details: "Gran Palacio y Wat Phra Kaew (ir 08:30 con ropa cubierta), Wat Pho (Buda Reclinado) y cruzar en ferry al Wat Arun. Atardecer frente al río y cena en Chinatown (Yaowarat)."
    },
    {
      day: 11,
      date: "Lun 26 jul 2027",
      cityId: "bkk",
      location: "Bangkok (Tailandia)",
      title: "Excursión de día completo a Ayutthaya",
      transport: "Van privada o tren desde Krung Thep Aphiwat (~1h 15m)",
      details: "Visita a las ruinas históricas Patrimonio de la Humanidad (Wat Mahathat, Wat Chaiwatthanaram). Regreso a Bangkok a media tarde para descansar."
    },
    {
      day: 12,
      date: "Mar 27 jul 2027",
      cityId: "bkk",
      location: "Bangkok (Tailandia)",
      title: "Mercados, Casa de Jim Thompson y compras",
      transport: "BTS Skytrain / Grab",
      details: "Mañana flexible: Mercado del Tren Maeklong + Damnoen Saduak (opcional) o Casa de Jim Thompson y Parque Lumphini. Tarde en ICONSIAM (mercado flotante interior con A/C)."
    },
    {
      day: 13,
      date: "Mié 28 jul 2027",
      cityId: "cnx",
      location: "Bangkok → Chiang Mai (Tailandia)",
      title: "Vuelo al norte y Ciudad Antigua",
      transport: "Vuelo doméstico DMK → CNX (09:30–10:45, 1h 15m) + Grab al hotel (15 min)",
      details: "Check-in en POR Thapae Gate. Caminata tranquila por los templos de la Ciudad Antigua (Wat Chedi Luang y Wat Phra Singh). Cena de Khao Soi tradicional."
    },
    {
      day: 14,
      date: "Jue 29 jul 2027",
      cityId: "cnx",
      location: "Chiang Mai (Tailandia)",
      title: "Templo Doi Suthep y artesanías",
      transport: "Auto privado / Grab ida y vuelta a la montaña (~40 min)",
      details: "Subida por la mañana al templo dorado Wat Phra That Doi Suthep (tiene elevador/funicular para evitar los 300 escalones). Tarde en barrio Nimman o Night Bazaar."
    },
    {
      day: 15,
      date: "Vie 30 jul 2027",
      cityId: "cnx",
      location: "Chiang Mai / Chiang Rai (Tailandia)",
      title: "Templo Blanco (Wat Rong Khun · Chiang Rai) o Santuario de Elefantes",
      transport: "Van privada con A/C a Chiang Rai (~3 h c/sentido) o traslado al santuario",
      details: "Excursión de día completo al famoso Templo Blanco (Wat Rong Khun) y Templo Azul en Chiang Rai (a ~3 h en van cómoda con A/C), o experiencia ética de elefantes en Elephant Nature Park. Si agregan 1 noche extra en Chiang Mai con el selector +, pueden hacer ambos sin prisa."
    },
    {
      day: 16,
      date: "Sáb 31 jul 2027",
      cityId: "hkt",
      location: "Chiang Mai → Phuket (Tailandia)",
      title: "Vuelo directo al sur y llegada a Kata Beach",
      transport: "Vuelo directo CNX → HKT (10:15–12:20, 2h 05m) + traslado a Kata Beach (~1h 10m, ~$28 USD)",
      details: "Check-in en Alura Boutique (estancia optimizada a 3 noches). Tarde de descanso en Kata Beach y atardecer relajado."
    },
    {
      day: 17,
      date: "Dom 1 ago 2027",
      cityId: "hkt",
      location: "Phuket (Tailandia)",
      title: "Bahía de Phang Nga (aguas protegidas en julio/agosto)",
      transport: "Tour en barco grande / lancha con salida desde muelle este",
      details: "En época de monzón del Andamán, la Bahía de Phang Nga (Isla James Bond, cuevas marinas en kayak) es mucho más estable y tranquila que Phi Phi. Noche: Mercado Dominical de Phuket Old Town."
    },
    {
      day: 18,
      date: "Lun 2 ago 2027",
      cityId: "hkt",
      location: "Phuket (Tailandia)",
      title: "Phuket Old Town, miradores y descanso de playa",
      transport: "Grab / taxi local por horas",
      details: "Mañana: arquitectura sino-portuguesa en Thalang Road, Templo Wat Chalong y miradores Karon/Promthep. Tarde libre de playa y masaje tailandés."
    },
    {
      day: 19,
      date: "Mar 3 ago 2027",
      cityId: "kul",
      location: "Phuket → Kuala Lumpur (Malasia)",
      title: "Vuelo a Malasia y llegada al centro",
      transport: "Vuelo AirAsia HKT → KUL (11:00–13:35, 1h 35m) + KLIA Ekspres o Grab (~55 min)",
      details: "Entrada libre de visa con MDAC. Check-in en AnCasa Hotel Kuala Lumpur. Tarde-noche: caminata por Chinatown (Petaling Street) y cena callejera en Jalan Alor."
    },
    {
      day: 20,
      date: "Mié 4 ago 2027",
      cityId: "kul",
      location: "Kuala Lumpur (Malasia)",
      title: "Cuevas de Batu y Torres Petronas",
      transport: "Grab o tren KTM Komuter (~25 min a Batu Caves)",
      details: "Mañana temprano en las coloridas Cuevas de Batu (evitar calor). Tarde en KLCC Park, Torres Petronas (reservar boletos oficiales con anticipación) y show nocturno de fuentes."
    },
    {
      day: 21,
      date: "Jue 5 ago 2027",
      cityId: "kul",
      location: "Kuala Lumpur (Malasia)",
      title: "Mercado Central, Mezquita Nacional y compras finales",
      transport: "LRT / caminata desde el hotel",
      details: "Plaza Merdeka, Mercado Central (souvenirs de calidad), Bukit Bintang y empaque tranquilo. (Nota: si prefieren regresar el jueves 5 por la noche, pueden tomar vuelo nocturno desde KUL)."
    },
    {
      day: 22,
      date: "Vie 6 ago 2027",
      cityId: "flight",
      location: "Kuala Lumpur (KUL) → CDMX (MEX)",
      title: "Vuelo de regreso a Ciudad de México",
      transport: "Vuelo internacional Open-Jaw KUL → (NRT / IST / LAX) → MEX",
      details: "Traslado a KLIA (3.5 h antes). Si regresan vía Tokio o EE. UU., llegan a CDMX el mismo viernes 6 de agosto por la diferencia horaria; vía Estambul/Dubái llegan el sábado 7."
    }
  ],

  links: {
    visas: [
      { label: "Vietnam e-Visa Oficial ($25 USD)", url: "https://evisa.gov.vn", tag: "Oficial" },
      { label: "Camboya e-Visa Oficial ($36 USD)", url: "https://www.evisa.gov.kh", tag: "Oficial" },
      { label: "Camboya e-Arrival Card (Gratis)", url: "https://www.arrival.gov.kh", tag: "Oficial" },
      { label: "Tailandia Thai e-Visa ($40 USD)", url: "https://www.thaievisa.go.th", tag: "Oficial" },
      { label: "Tailandia TDAC — Digital Arrival Card", url: "https://tdac.immigration.go.th", tag: "Oficial" },
      { label: "Malasia MDAC — Digital Arrival Card", url: "https://imigresen-online.imi.gov.my/mdac/main", tag: "Oficial" },
      { label: "Visa EE. UU. B1/B2 Oficial ($185 USD · 10 años)", url: "https://ais.usvisa-info.com/es-mx/niv", tag: "EE. UU." },
      { label: "Turquía e-Visa Oficial ($0 USD mexicanos)", url: "https://www.evisa.gov.tr", tag: "Escala IST" },
      { label: "Visit Japan Web (registro rápido Tokio)", url: "https://www.vjw.digital.go.jp", tag: "Escala NRT" }
    ],
    airlines: [
      { label: "ANA — All Nippon Airways (vía Tokio)", url: "https://www.ana.co.jp/en/mx/", tag: "Internacional" },
      { label: "Turkish Airlines + Touristanbul", url: "https://www.turkishairlines.com/en-int/flights/fly-different/touristanbul/", tag: "Internacional" },
      { label: "Emirates (vía Dubái)", url: "https://www.emirates.com/mx/spanish/", tag: "Internacional" },
      { label: "United Airlines (vía EE. UU.)", url: "https://www.united.com", tag: "Internacional" },
      { label: "AirAsia MOVE (vuelos internos)", url: "https://www.airasia.com", tag: "Low-Cost" },
      { label: "VietJet Air (vuelos internos)", url: "https://www.vietjetair.com", tag: "Low-Cost" },
      { label: "Cambodia Angkor Air (SGN → SAI)", url: "https://www.cambodiaangkorair.com", tag: "Regional" }
    ],
    attractions: [
      { label: "Angkor Enterprise — Boletos Oficiales Angkor Wat ($62 USD 3 días)", url: "https://tickets.angkorenterprise.gov.kh", tag: "Camboya" },
      { label: "Petronas Twin Towers — Boletos Oficiales", url: "https://eticket.petronastwintowers.com.my", tag: "Malasia" },
      { label: "KLIA Ekspres — Tren Aeropuerto Kuala Lumpur", url: "https://www.kliaekspres.com", tag: "Malasia" },
      { label: "Elephant Nature Park (Santuario Ético Chiang Mai)", url: "https://www.elephantnaturepark.org", tag: "Tailandia" },
      { label: "Guía del Viajero SRE México", url: "https://guiadelviajero.sre.gob.mx", tag: "Consular" }
    ]
  },

  observations: [
    {
      type: "warning",
      title: "Clima en Phuket (Monzón del Mar de Andamán)",
      text: "Julio y agosto corresponden a temporada de monzón en Phuket (oleaje fuerte y lluvias intermitentes). Reducir Phuket a 3 noches fue una gran decisión: permite disfrutar Bahía de Phang Nga (aguas protegidas) y Old Town sin arriesgar demasiados días de playa. Para la 2ª iteración, podrían evaluar sustituir Phuket por Koh Samui (Golfo de Tailandia, temporada seca en julio-agosto)."
    },
    {
      type: "success",
      title: "Ahorro de $480 USD gracias al orden de Tailandia",
      text: "Al visitar Bangkok → Chiang Mai → Phuket de manera consecutiva, solo se entra una vez a Tailandia (e-Visa Single Entry de $40 USD vs. Multiple Entry de $200 USD), ahorrando $160 USD por adulto ($480 USD / ~$9,576 MXN en total)."
    },
    {
      type: "info",
      title: "Ritmo de 6 destinos en 19 noches (5 vuelos internos)",
      text: "Con 3 noches por ciudad (4 en Bangkok), el ritmo es ágil pero factible si se viaja ligero (1 maleta de 20 kg o carry-on) y se usan vuelos directos por la mañana. Si en la 2ª iteración buscan menos días de aeropuerto para mayor descanso, eliminar 1 destino (ej. Phuket o Ho Chi Minh) daría un ritmo aún más relajado."
    },
    {
      type: "tip",
      title: "Ventana óptima de compra de boletos",
      text: "Las tarifas para julio–agosto 2027 (temporada alta vacacional) se liberan ~11 meses antes (agosto–septiembre 2026) y suelen ofrecer mejores precios entre 5 y 8 meses antes de la salida (noviembre 2026 – febrero 2027). Activar alertas en Google Flights desde ahora."
    },
    {
      type: "info",
      title: "Conectividad (3 iPhones / eSIM) y Seguro Médico (Gasto Adicional)",
      text: "Adicional al presupuesto base, conviene considerar: 3 eSIM regionales de Asia de 10–20 GB por 30 días (~$60–$110 USD total por los 3 iPhones, más ~$4–$5 USD opcional de 1 GB para Estambul si hacen Touristanbul) y seguro médico internacional (~$180–$270 USD total si no lo cubre la tarjeta de crédito). Verificar antes del viaje que los 3 iPhones estén liberados (sin bloqueo de operador)."
    }
  ],

  checklistGroups: [
    {
      phase: "8 a 6 meses antes",
      window: "Noviembre 2026 – Febrero 2027",
      badge: "Prioridad Alta",
      items: [
        { id: "chk-passports", text: "Verificar vigencia de los 3 pasaportes mexicanos (mínimo hasta febrero 2028, ≥ 6 meses al entrar)." },
        { id: "chk-us-visa", text: "Confirmar trámite de visa de EE. UU. si eligen Opción 1 (Turkish, ANA y Emirates NO la requieren)." },
        { id: "chk-intl-flight", text: "Comprar vuelo internacional Open-Jaw (MEX → SGN / KUL → MEX) en boleto único (through-ticket)." },
        { id: "chk-hotels", text: "Reservar los 6 hoteles con cancelación gratuita filtrando por '3 adultos' y confirmando camas de habitación triple." }
      ]
    },
    {
      phase: "4 a 3 meses antes",
      window: "Marzo – Abril 2027",
      badge: "Vuelos y Entradas",
      items: [
        { id: "chk-internal-flights", text: "Comprar los 5 vuelos internos directos (SGN→SAI, SAI→DMK, DMK→CNX, CNX→HKT, HKT→KUL)." },
        { id: "chk-baggage", text: "Añadir equipaje documentado (20 kg) al comprar en AirAsia / VietJet (en mostrador cuesta el doble)." },
        { id: "chk-petronas", text: "Reservar boletos oficiales de Torres Petronas y Santuario Ético de Elefantes en Chiang Mai." }
      ]
    },
    {
      phase: "4 a 2 semanas antes",
      window: "Junio – Inicios de Julio 2027",
      badge: "e-Visas, iPhones y Seguro",
      items: [
        { id: "chk-vn-visa", text: "Tramitar Vietnam e-Visa ($25 USD/persona) en evisa.gov.vn (entrada única)." },
        { id: "chk-th-visa", text: "Tramitar Tailandia e-Visa ($40 USD/persona) en thaievisa.go.th (entrada única TR)." },
        { id: "chk-kh-visa", text: "Tramitar Camboya e-Visa ($36 USD/persona) en evisa.gov.kh (o llevar $30 USD en efectivo para VoA)." },
        { id: "chk-tr-visa", text: "Si vuelan con Turkish Airlines: tramitar e-Visa Turquía GRATIS ($0 USD) en evisa.gov.tr." },
        { id: "chk-angkor", text: "Comprar Angkor Wat 3-Day Pass ($62 USD/persona) en tickets.angkorenterprise.gov.kh." },
        { id: "chk-insurance", text: "Contratar seguro médico de viaje internacional con cobertura en Asia y retrasos (o confirmar cobertura de tarjeta de crédito)." },
        { id: "chk-iphones-unlock", text: "Confirmar que los 3 iPhones estén liberados (Configuración → General → Información → Bloqueo de operador: Sin restricciones de SIM)." },
        { id: "chk-esim-asia", text: "Comprar e instalar eSIM regional de Asia (Airalo Asialink / Holafly / Nomad / Saily · 10–20 GB / 30 días) + eSIM opcional de 1 GB para Estambul." },
        { id: "chk-apps-mx", text: "Instalar y verificar desde México (piden SMS): Grab con tarjeta vinculada, Google Translate offline (tailandés, vietnamita, jemer, malayo) y mapas offline en Google Maps." },
        { id: "chk-adapters-bank", text: "Empacar 2 adaptadores universales con USB-C (Malasia/Singapur Tipo G; Turquía Tipo C/F), avisar al banco del viaje y llevar USD en billetes nuevos sin doblar." }
      ]
    },
    {
      phase: "7 a 3 días antes",
      window: "Julio – Agosto 2027",
      badge: "Formularios Digitales",
      items: [
        { id: "chk-vjw", text: "Si escalan en Tokio (ANA): registrar Visit Japan Web (vjw.digital.go.jp)." },
        { id: "chk-kh-arrival", text: "Llenar Cambodia e-Arrival Card (obligatoria 7 días antes de SAI) en arrival.gov.kh." },
        { id: "chk-tdac", text: "Llenar Thailand Digital Arrival Card — TDAC (3 días antes de DMK) en tdac.immigration.go.th." },
        { id: "chk-mdac", text: "Llenar Malaysia Digital Arrival Card — MDAC (3 días antes de KUL) en imigresen-online.imi.gov.my/mdac/main." }
      ]
    }
  ],

  practicalTips: [
    {
      icon: "📱",
      title: "3 iPhones en Asia: eSIM Regional sin Roaming",
      text: "Usar eSIM regional de Asia (Airalo Asialink / Holafly / Nomad / Saily · 10–20 GB, ~$20–$37 USD c/u): cubre Tailandia, Vietnam, Camboya, Malasia y Singapur sin cambiar chip. Dejar la línea mexicana con Roaming de Datos APAGADO y datos en la eSIM (WhatsApp mantiene el mismo número). Para Estambul, agregar 1 GB de Turquía (~$4–$5 USD) en un iPhone o usar Wi-Fi de IST."
    },
    {
      icon: "🔌",
      title: "Adaptadores, Pagos y Clima (Julio–Agosto)",
      text: "Tailandia y Vietnam aceptan clavija mexicana (Tipo A/B), pero Malasia/Singapur usan Tipo G británico y Turquía Tipo C/F: llevar 2 adaptadores universales con USB-C. Llevar tarjeta sin comisión por divisa (Nu/Wise), dólares en billetes nuevos sin dobleces, calzado fácil de quitar para templos y poncho compacto."
    },
    {
      icon: "🚗",
      title: "Angkor Wat con Aire Acondicionado",
      text: "Para mayor comodidad del grupo, rentar auto privado con A/C (~$35–40 USD/día dividido entre 3) en lugar de tuk-tuk abierto todo el día, con pausa en hotel/alberca de 12:30 a 15:00."
    },
    {
      icon: "🚡",
      title: "Chiang Mai sin Esfuerzo Extra",
      text: "El templo Wat Phra That Doi Suthep cuenta con funicular/elevador para subir cómodamente sin hacer los 300 escalones bajo el sol."
    },
    {
      icon: "⛵",
      title: "Phuket en Época de Monzón",
      text: "Si hay bandera roja en playas del oeste, priorizar Bahía de Phang Nga (aguas calmas protegidas todo el año) y el encanto cultural de Phuket Old Town."
    },
    {
      icon: "🍜",
      title: "Presupuesto Variable en Destino",
      text: "Adicional al presupuesto base fijo, calcular ~$45–$65 USD/persona/día para comidas, transporte local y entradas (~$2,565–$3,705 USD totales para los 3 adultos en 19 días)."
    }
  ],

  destinationShowcase: {
    lax: {
      image: "assets/d-disneyland.jpg",
      tagline: "Un día mágico en Disneyland California aprovechando el paso por LAX sin jet lag",
      forAges: "Cero diferencia horaria fuerte con CDMX: energía al 100% para disfrutar atracciones clásicas, Star Wars: Galaxy's Edge y fuegos artificiales antes del vuelo nocturno.",
      experiences: [
        "Día completo en Disneyland Park desde apertura (08:00) con hotel a 15 min a pie.",
        "Star Wars: Galaxy's Edge, Piratas del Caribe, Indiana Jones y desfile vespertino.",
        "Fuegos artificiales sobre el castillo antes de recoger maletas y dormir 14h en el vuelo a Asia."
      ],
      videos: [
        { label: "▶ Video en español: Disneyland California recorrido y consejos", url: "https://www.youtube.com/results?search_query=Disneyland+California+guia+recorrido+completo+en+español" },
        { label: "▶ Video en español: Star Wars Galaxy's Edge Anaheim", url: "https://www.youtube.com/results?search_query=Disneyland+Star+Wars+Galaxys+Edge+California+en+español" }
      ]
    },
    sgn: {
      image: "assets/d-ho-chi-minh.jpg",
      tagline: "Historia viva, arquitectura francesa, café con huevo y el Delta del Mekong",
      forAges: "Ritmo ágil con traslados en Grab súper económicos (~$2–$3 USD): historia fascinante, cafés de diseño y vida nocturna segura para toda la familia.",
      experiences: [
        "Palacio de la Reunificación, Oficina Central de Correos y Museo de Vestigios de la Guerra.",
        "Excursión matutina en van con A/C a los históricos Túneles de Cu Chi (y Delta del Mekong en rutas de 4 noches).",
        "Paseo nocturno por Nguyen Hue, Mercado Ben Thanh y gastronomía vietnamita (pho, banh mi y café con huevo)."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Ciudad Ho Chi Minh (Saigón)", url: "https://www.youtube.com/results?search_query=que+ver+en+Ho+Chi+Minh+Saigon+Vietnam+guia+de+viaje+en+español" },
        { label: "▶ Video en español: Túneles de Cu Chi y Delta del Mekong", url: "https://www.youtube.com/results?search_query=Tuneles+de+Cu+Chi+y+Delta+del+Mekong+Vietnam+en+español" }
      ]
    },
    sai: {
      image: "assets/d-siem-reap.jpg",
      tagline: "El amanecer más icónico del Sudeste Asiático entre templos milenarios y selva",
      forAges: "Recomendado recorrer Angkor en auto privado con A/C (~$35–40 USD/día entre los 3) con pausa de alberca al mediodía para disfrutarlo sin desgaste.",
      experiences: [
        "Amanecer inolvidable reflejado en el estanque de Angkor Wat (Pase oficial 3 días $62 USD).",
        "Rostros gigantes de piedra en Bayon (Angkor Thom) y las raíces gigantes de Ta Prohm.",
        "Templo rosado Banteay Srei y veladas relajadas en Old Market y Pub Street."
      ],
      videos: [
        { label: "▶ Video en español: Amanecer en Angkor Wat y Ta Prohm", url: "https://www.youtube.com/results?search_query=Angkor+Wat+Camboya+amanecer+guia+de+viaje+en+español" },
        { label: "▶ Video en español: Qué ver en Siem Reap y templos de Angkor", url: "https://www.youtube.com/results?search_query=que+ver+en+Siem+Reap+templos+de+Angkor+Camboya+en+español" }
      ]
    },
    bkk: {
      image: "assets/h-bangkok.jpg",
      tagline: "Crucero nocturno frente a Wat Arun iluminado, templos reales y compras increíbles",
      forAges: "Ideal para los 3: paseos en barco con brisa por el río Chao Phraya, Gran Palacio por la mañana y tardes climatizadas en ICONSIAM o compras en Pratunam.",
      experiences: [
        "Crucero nocturno con cena tailandesa navegando frente a Wat Arun iluminado en oro.",
        "Gran Palacio, Wat Phra Kaew y el Buda Reclinado de Wat Pho + excursión a Ayutthaya.",
        "Mercado flotante interior de ICONSIAM, Chinatown (Yaowarat) y ropa a súper precio en Pratunam / Platinum Mall."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Bangkok y Wat Arun", url: "https://www.youtube.com/results?search_query=que+ver+en+Bangkok+Tailandia+Wat+Arun+guia+de+viaje+en+español" },
        { label: "▶ Video en español: Comida callejera e ICONSIAM Bangkok", url: "https://www.youtube.com/results?search_query=Bangkok+ICONSIAM+mercado+flotante+comida+en+español" }
      ]
    },
    cnx: {
      image: "assets/h-chiangmai.jpg",
      tagline: "Montañas verdes, elefantes éticos, cocina orgánica, templos dorados y arte",
      forAges: "El favorito familiar: clima más fresco, templos con funicular, cafés, mercados nocturnos, santuario ético de elefantes y estudios de tatuaje de gran calidad.",
      experiences: [
        "Santuario Ético de Elefantes (Elephant Nature Park — observación respetuosa sin montar).",
        "Templo Dorado Wat Phra That Doi Suthep (con funicular/elevador) y Ciudad Antigua.",
        "Clase de cocina en granja orgánica, Sunday Walking Street, noche de Jazz y opción de Templo Blanco (Chiang Rai)."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Chiang Mai, Doi Suthep y Elefantes", url: "https://www.youtube.com/results?search_query=que+ver+en+Chiang+Mai+Tailandia+santuario+elefantes+en+español" },
        { label: "▶ Video en español: Templo Blanco de Chiang Rai", url: "https://www.youtube.com/results?search_query=Templo+Blanco+Chiang+Rai+Tailandia+guia+en+español" }
      ]
    },
    hkt: {
      image: "assets/d-phuket.jpg",
      tagline: "Acantilados esmeralda en Bahía de Phang Nga, arquitectura sino-portuguesa y playa",
      forAges: "En julio–agosto priorizamos Bahía de Phang Nga (aguas calmas protegidas todo el año), miradores y el colorido Phuket Old Town con mercado dominical.",
      experiences: [
        "Excursión en barco por la Bahía de Phang Nga (Isla James Bond y cuevas marinas en kayak).",
        "Caminata cultural por Thalang Road en Phuket Old Town y su famoso Mercado Dominical.",
        "Tardes relajadas en Kata Beach, Templo Wat Chalong y atardecer en Cabo Promthep."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Phuket y Bahía de Phang Nga", url: "https://www.youtube.com/results?search_query=que+ver+en+Phuket+Bahia+Phang+Nga+Tailandia+en+español" },
        { label: "▶ Video en español: Phuket Old Town y playas", url: "https://www.youtube.com/results?search_query=Phuket+Old+Town+playas+consejos+viaje+en+español" }
      ]
    },
    kul: {
      image: "assets/d-kuala-lumpur.jpg",
      tagline: "Torres Petronas iluminadas, Cuevas de Batu y la mejor comida callejera de Malasia",
      forAges: "Ciudad moderna, económica y libre de visa para mexicanos: metro fácil, compras de calidad en Mercado Central y cenas inolvidables en Jalan Alor.",
      experiences: [
        "Torres Petronas (puente aéreo + mirador) y espectáculo nocturno gratuito de fuentes en KLCC Park.",
        "Excursión matutina a las coloridas Cuevas de Batu (santuario hindú en montaña de piedra caliza).",
        "Chinatown (Petaling Street), Mercado Central y gastronomía malaya/china/india en Jalan Alor."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Kuala Lumpur y Torres Petronas", url: "https://www.youtube.com/results?search_query=que+ver+en+Kuala+Lumpur+Torres+Petronas+Malasia+en+español" },
        { label: "▶ Video en español: Cuevas de Batu y comida en Jalan Alor", url: "https://www.youtube.com/results?search_query=Cuevas+de+Batu+Jalan+Alor+Kuala+Lumpur+en+español" }
      ]
    },
    usm: {
      image: "assets/h-kohsamui.jpg",
      tagline: "Sol de verano garantizado en el Golfo de Tailandia + Parque Marino Ang Thong",
      forAges: "Temporada seca y mar turquesa calmo en julio–agosto: ideal para disfrutar playa, snorkel y cenas frente al mar en Fisherman's Village (Bophut).",
      experiences: [
        "Excursión en barco cómodo al Parque Nacional Marino Ang Thong (42 islas y laguna Emerald Lake).",
        "Atardeceres y cenas con pies en la arena en el malecón peatonal de Fisherman's Village.",
        "Templo del Gran Buda, Wat Plai Laem y vuelos boutique con sala VIP de Bangkok Airways gratis."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Koh Samui y Fisherman's Village", url: "https://www.youtube.com/results?search_query=que+ver+en+Koh+Samui+Tailandia+guia+de+viaje+en+español" },
        { label: "▶ Video en español: Excursión Parque Marino Ang Thong", url: "https://www.youtube.com/results?search_query=Parque+Nacional+Marino+Ang+Thong+Koh+Samui+en+español" }
      ]
    },
    sin: {
      image: "assets/h-singapore.jpg",
      tagline: "Gardens by the Bay, gastronomía Michelin accesible y la cascada de Jewel Changi",
      forAges: "La ciudad más limpia, segura y climatizada de Asia: maravilla futurista, metro impecable y máxima comodidad (sin visa) para los 3 viajeros.",
      experiences: [
        "Gardens by the Bay (domos climatizados Cloud Forest y show gratuito Garden Rhapsody).",
        "Marina Bay Sands, show nocturno Spectra y Hawker Centres con estrella Michelin ($4–$6 USD).",
        "Cierre inolvidable en Jewel Changi Airport (cascada interior Rain Vortex de 40 m)."
      ],
      videos: [
        { label: "▶ Video en español: Qué ver en Singapur y Gardens by the Bay", url: "https://www.youtube.com/results?search_query=que+ver+en+Singapur+Gardens+by+the+Bay+guia+en+español" },
        { label: "▶ Video en español: Aeropuerto Jewel Changi y cascada", url: "https://www.youtube.com/results?search_query=Aeropuerto+Jewel+Changi+Singapur+cascada+en+español" }
      ]
    }
  },

  // 4 opciones económicas adicionales VERIFICADAS con BAÑO PRIVADO en la habitación por destino
  // Fecha de consulta de referencia: 22 de diciembre de 2026
  budgetHotelCatalog: {
    sgn: [
      {
        id: "sgn-nu",
        name: "Nu Hotel (Distrito 1)",
        zone: "Distrito 1 (cerca de Pham Ngu Lao, calle tranquila)",
        coords: [10.7689, 106.6928],
        rating: 8.1,
        triplePriceNightUsd: 30,
        doublePlusSingleNightUsd: 50,
        roomConfig: "Hab. Triple económica con baño privado, A/C y Wi-Fi",
        url: "https://www.booking.com/searchresults.html?ss=Nu+Hotel+Ho+Chi+Minh+City"
      },
      {
        id: "sgn-mimosa",
        name: "Chez Mimosa Local",
        zone: "Distrito 1 (céntrico y moderno)",
        coords: [10.7654, 106.6952],
        rating: 8.7,
        triplePriceNightUsd: 34,
        doublePlusSingleNightUsd: 56,
        roomConfig: "Hab. Triple/Familiar con baño privado, A/C y lavandería gratis",
        url: "https://www.booking.com/searchresults.html?ss=Chez+Mimosa+Local+Ho+Chi+Minh"
      },
      {
        id: "sgn-indochine",
        name: "Indochine Ben Thanh Hotel & Apartments",
        zone: "Distrito 1 (a pasos del Mercado Ben Thanh)",
        coords: [10.7720, 106.6968],
        rating: 8.2,
        triplePriceNightUsd: 38,
        doublePlusSingleNightUsd: 62,
        roomConfig: "Hab. Triple amplia con baño privado y ducha moderna",
        url: "https://www.booking.com/searchresults.html?ss=Indochine+Ben+Thanh+Hotel+Ho+Chi+Minh"
      },
      {
        id: "sgn-kova",
        name: "KOVA Hotel - Bui Vien Central",
        zone: "Distrito 1 (zona Bui Vien, con terraza)",
        coords: [10.7676, 106.6939],
        rating: 8.8,
        triplePriceNightUsd: 45,
        doublePlusSingleNightUsd: 74,
        roomConfig: "Hab. Triple funcional con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=KOVA+Hotel+Bui+Vien+Central+Ho+Chi+Minh"
      }
    ],
    sai: [
      {
        id: "sai-onederz",
        name: "Onederz Siem Reap (Hab. Privada Triple)",
        zone: "Centro (a pasos de Pub Street y Night Market)",
        coords: [13.3562, 103.8543],
        rating: 9.0,
        triplePriceNightUsd: 30,
        doublePlusSingleNightUsd: 48,
        roomConfig: "Hab. Privada Triple con baño privado en suite + alberca",
        url: "https://www.booking.com/searchresults.html?ss=Onederz+Siem+Reap"
      },
      {
        id: "sai-twizt",
        name: "The Twizt Lifestyle (Hab. Privada)",
        zone: "Centro Siem Reap (zona tranquila con rooftop)",
        coords: [13.3578, 103.8518],
        rating: 8.9,
        triplePriceNightUsd: 34,
        doublePlusSingleNightUsd: 55,
        roomConfig: "Hab. Privada Familiar/Triple con baño privado + alberca en azotea",
        url: "https://www.booking.com/searchresults.html?ss=The+Twizt+Lifestyle+Hostel+Siem+Reap"
      },
      {
        id: "sai-watbo",
        name: "Villa Wat Bo",
        zone: "Wat Bo (barrio tranquilo cruzando el río de Pub Street)",
        coords: [13.3589, 103.8615],
        rating: 8.6,
        triplePriceNightUsd: 38,
        doublePlusSingleNightUsd: 62,
        roomConfig: "Hab. Triple boutique con baño privado + alberca y jardín",
        url: "https://www.booking.com/searchresults.html?ss=Villa+Wat+Bo+Siem+Reap"
      },
      {
        id: "sai-lubd",
        name: "Lub d Siem Reap (Hab. Privada)",
        zone: "Wat Bo (a 5 min caminando de Old Market)",
        coords: [13.3568, 103.8602],
        rating: 9.4,
        triplePriceNightUsd: 48,
        doublePlusSingleNightUsd: 78,
        roomConfig: "Hab. Privada Familiar/Triple con baño privado + alberca moderna",
        url: "https://www.booking.com/searchresults.html?ss=Lub+d+Siem+Reap"
      }
    ],
    bkk: [
      {
        id: "bkk-398",
        name: "398 Hostel (Hab. Privada Triple · MRT Bang O)",
        zone: "Junto a estación MRT Bang O (Línea Azul)",
        coords: [13.7931, 100.5065],
        rating: 8.4,
        triplePriceNightUsd: 32,
        doublePlusSingleNightUsd: 54,
        roomConfig: "Hab. Privada Triple (3 camas ind.) con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=398+Hostel+Bangkok"
      },
      {
        id: "bkk-hide",
        name: "Hide Bangkok (Comfort Triple Privada)",
        zone: "Cerca de BTS On Nut (acceso directo en tren aéreo)",
        coords: [13.7062, 100.6015],
        rating: 8.5,
        triplePriceNightUsd: 36,
        doublePlusSingleNightUsd: 60,
        roomConfig: "Comfort Triple Privada (3 camas) con baño privado y TV",
        url: "https://www.booking.com/searchresults.html?ss=Hide+Bangkok+Hostel"
      },
      {
        id: "bkk-travelier",
        name: "Travelier Hostel (Hab. Privada Triple · BTS)",
        zone: "A 5 min caminando de estación BTS Phaya Thai",
        coords: [13.7575, 100.5338],
        rating: 8.7,
        triplePriceNightUsd: 40,
        doublePlusSingleNightUsd: 66,
        roomConfig: "Hab. Privada Triple (1 Queen + 1 ind.) con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Travelier+Hostel+Bangkok"
      },
      {
        id: "bkk-cozi",
        name: "The Cozi Inn Hotel Pratunam",
        zone: "Pratunam (a pasos de Platinum Fashion Mall y mercados)",
        coords: [13.7516, 100.5415],
        rating: 8.3,
        triplePriceNightUsd: 52,
        doublePlusSingleNightUsd: 86,
        roomConfig: "Hab. Triple/Familiar con baño privado en zona de compras",
        url: "https://www.booking.com/searchresults.html?ss=The+Cozi+Inn+Hotel+Pratunam+Bangkok"
      }
    ],
    cnx: [
      {
        id: "cnx-allin1",
        name: "All in 1 Guest House & Tours",
        zone: "Ciudad Antigua (a pasos de Tha Phae Gate)",
        coords: [18.7886, 98.9922],
        rating: 8.3,
        triplePriceNightUsd: 28,
        doublePlusSingleNightUsd: 46,
        roomConfig: "Hab. Triple con baño privado, A/C y agencia de tours local",
        url: "https://www.booking.com/searchresults.html?ss=All+in+1+Guesthouse+Chiang+Mai"
      },
      {
        id: "cnx-collectiono",
        name: "Collection O Chiangmai Old City",
        zone: "Ciudad Antigua (acceso directo a templos)",
        coords: [18.7845, 98.9835],
        rating: 8.0,
        triplePriceNightUsd: 34,
        doublePlusSingleNightUsd: 56,
        roomConfig: "Hab. Triple/Familiar económica con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Collection+O+Chiangmai+Old+City"
      },
      {
        id: "cnx-ma",
        name: "Ma Guesthouse Chiang Mai",
        zone: "Zona Wat Phra Singh (corazón de la Ciudad Antigua)",
        coords: [18.7892, 98.9815],
        rating: 8.5,
        triplePriceNightUsd: 38,
        doublePlusSingleNightUsd: 62,
        roomConfig: "Hab. Triple estilo Lanna tradicional con baño privado",
        url: "https://www.booking.com/searchresults.html?ss=Ma+Guesthouse+Chiang+Mai"
      },
      {
        id: "cnx-oldcity",
        name: "The Old City Rooms",
        zone: "Centro de la Ciudad Antigua (patio tranquilo)",
        coords: [18.7871, 98.9868],
        rating: 8.8,
        triplePriceNightUsd: 42,
        doublePlusSingleNightUsd: 68,
        roomConfig: "Hab. Triple moderna y limpia con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=The+Old+City+Rooms+Chiang+Mai"
      }
    ],
    hkt: [
      {
        id: "hkt-gp",
        name: "GP House Phuket",
        zone: "Patong (zona tranquila caminable a la playa)",
        coords: [7.8842, 98.2948],
        rating: 8.1,
        triplePriceNightUsd: 34,
        doublePlusSingleNightUsd: 56,
        roomConfig: "Hab. Triple sencilla y limpia con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=GP+House+Phuket"
      },
      {
        id: "hkt-kataview",
        name: "Kata View Guest House",
        zone: "Kata Beach (a pasos de tiendas y caminata a la playa)",
        coords: [7.8228, 98.3025],
        rating: 8.3,
        triplePriceNightUsd: 38,
        doublePlusSingleNightUsd: 62,
        roomConfig: "Hab. Triple con baño privado, balcón y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Kata+View+Guest+House+Phuket"
      },
      {
        id: "hkt-baansutra",
        name: "Baan Sutra Guest House",
        zone: "Phuket Old Town (junto a Soi Romanee y mercado dominical)",
        coords: [7.8851, 98.3886],
        rating: 8.5,
        triplePriceNightUsd: 42,
        doublePlusSingleNightUsd: 68,
        roomConfig: "Hab. Triple sino-portuguesa con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Baan+Sutra+Guest+House+Phuket"
      },
      {
        id: "hkt-nonnee",
        name: "Nonnee Hotel Kata Beach",
        zone: "Kata Beach (moderno con alberca exterior)",
        coords: [7.8185, 98.3038],
        rating: 8.6,
        triplePriceNightUsd: 45,
        doublePlusSingleNightUsd: 74,
        roomConfig: "Hab. Triple moderna con baño privado + alberca",
        url: "https://www.booking.com/searchresults.html?ss=Nonnee+Hotel+Kata+Beach+Phuket"
      }
    ],
    kul: [
      {
        id: "kul-elite",
        name: "Elite Hotel KL Sentral",
        zone: "Brickfields (a pasos de la estación central KL Sentral)",
        coords: [3.1332, 101.6884],
        rating: 7.9,
        triplePriceNightUsd: 32,
        doublePlusSingleNightUsd: 54,
        roomConfig: "Hab. Triple práctica con baño privado y conexión directa al aeropuerto",
        url: "https://www.booking.com/searchresults.html?ss=Elite+Hotel+KL+Sentral+Kuala+Lumpur"
      },
      {
        id: "kul-scc",
        name: "SCC Gateway Chinatown Hotel",
        zone: "Chinatown (a pasos de Petaling Street y MRT)",
        coords: [3.1445, 101.6982],
        rating: 8.1,
        triplePriceNightUsd: 36,
        doublePlusSingleNightUsd: 60,
        roomConfig: "Hab. Triple minimalista con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=SCC+Gateway+Chinatown+Hotel+Kuala+Lumpur"
      },
      {
        id: "kul-nu",
        name: "NU Hotel @ KL Sentral",
        zone: "KL Sentral (junto al centro comercial NU Sentral y tren KLIA)",
        coords: [3.1325, 101.6871],
        rating: 8.2,
        triplePriceNightUsd: 42,
        doublePlusSingleNightUsd: 68,
        roomConfig: "Hab. Triple moderna con baño privado y excelente conectividad",
        url: "https://www.booking.com/searchresults.html?ss=NU+Hotel+KL+Sentral+Kuala+Lumpur"
      },
      {
        id: "kul-mov",
        name: "MOV Hotel Kuala Lumpur",
        zone: "Bukit Bintang (corazón comercial y gastronómico)",
        coords: [3.1476, 101.7082],
        rating: 8.1,
        triplePriceNightUsd: 50,
        doublePlusSingleNightUsd: 82,
        roomConfig: "Hab. Familiar/Triple boutique con baño privado + alberca en azotea",
        url: "https://www.booking.com/searchresults.html?ss=MOV+Hotel+Kuala+Lumpur"
      }
    ],
    usm: [
      {
        id: "usm-chaweng",
        name: "Chaweng Budget Hotel",
        zone: "Chaweng (cerca de la playa y acceso a alberca hermana)",
        coords: [9.5284, 100.0598],
        rating: 8.0,
        triplePriceNightUsd: 48,
        doublePlusSingleNightUsd: 78,
        roomConfig: "Hab. Triple económica con baño privado, refrigerador y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Chaweng+Budget+Hotel+Koh+Samui"
      },
      {
        id: "usm-socialtel",
        name: "SocialTel Koh Samui (Hab. Privada)",
        zone: "Centro de Chaweng (caminable a la playa)",
        coords: [9.5326, 100.0628],
        rating: 8.3,
        triplePriceNightUsd: 55,
        doublePlusSingleNightUsd: 88,
        roomConfig: "Hab. Privada Triple moderna con baño privado + alberca",
        url: "https://www.booking.com/searchresults.html?ss=SocialTel+Koh+Samui"
      },
      {
        id: "usm-cosi",
        name: "COSI Samui Chaweng Beach",
        zone: "Chaweng (hotel moderno de cadena Centara)",
        coords: [9.5305, 100.0612],
        rating: 8.6,
        triplePriceNightUsd: 62,
        doublePlusSingleNightUsd: 98,
        roomConfig: "Hab. Familiar/Triple moderna con baño privado + alberca en azotea",
        url: "https://www.booking.com/searchresults.html?ss=COSI+Samui+Chaweng+Beach"
      },
      {
        id: "usm-goodthings",
        name: "GOODTHINGS Cafe & Hotel",
        zone: "Fisherman's Village, Bophut (a pasos de la playa)",
        coords: [9.5588, 100.0324],
        rating: 8.9,
        triplePriceNightUsd: 72,
        doublePlusSingleNightUsd: 115,
        roomConfig: "Hab. Triple boutique con baño privado en zona familiar",
        url: "https://www.booking.com/searchresults.html?ss=GOODTHINGS+Cafe+Hotel+Koh+Samui"
      }
    ],
    sin: [
      {
        id: "sin-h81princess",
        name: "Hotel 81 Premier Princess",
        zone: "Geylang (zona económica, 10 min en MRT al centro)",
        coords: [1.3125, 103.8785],
        rating: 7.6,
        triplePriceNightUsd: 88,
        doublePlusSingleNightUsd: 142,
        roomConfig: "Hab. Triple compacta con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Hotel+81+Premier+Princess+Singapore"
      },
      {
        id: "sin-h81elegance",
        name: "Hotel 81 Elegance",
        zone: "Lavender / borde de Bugis (cerca de MRT Lavender)",
        coords: [1.3095, 103.8608],
        rating: 7.8,
        triplePriceNightUsd: 95,
        doublePlusSingleNightUsd: 154,
        roomConfig: "Hab. Triple práctica con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Hotel+81+Elegance+Singapore"
      },
      {
        id: "sin-ibisbugis",
        name: "ibis budget Singapore Bugis",
        zone: "Bugis (Middle Rd, a 7 min a pie de Bugis MRT)",
        coords: [1.2981, 103.8562],
        rating: 7.9,
        triplePriceNightUsd: 102,
        doublePlusSingleNightUsd: 164,
        roomConfig: "Hab. Triple estándar internacional con baño privado",
        url: "https://www.booking.com/searchresults.html?ss=ibis+budget+Singapore+Bugis"
      },
      {
        id: "sin-classic",
        name: "Hotel Classic by Venue",
        zone: "Joo Chiat (barrio patrimonial tranquilo y seguro)",
        coords: [1.3106, 103.9022],
        rating: 8.1,
        triplePriceNightUsd: 108,
        doublePlusSingleNightUsd: 172,
        roomConfig: "Hab. Triple limpia con baño privado y A/C",
        url: "https://www.booking.com/searchresults.html?ss=Hotel+Classic+by+Venue+Singapore"
      }
    ],
    lax: [
      {
        id: "lax-budgetinn",
        name: "Budget Inn Anaheim near Disneyland Dr",
        zone: "Anaheim (a 10 min caminando de Disneyland)",
        coords: [33.8165, -117.9265],
        rating: 7.8,
        triplePriceNightUsd: 125,
        doublePlusSingleNightUsd: 220,
        roomConfig: "2 camas Queen con baño privado, microondas, frigo y alberca",
        url: "https://www.booking.com/searchresults.html?ss=Budget+Inn+Anaheim+Disneyland+Drive"
      },
      {
        id: "lax-ramada",
        name: "Ramada by Wyndham Convention Center",
        zone: "Anaheim (10–15 min a pie de Disneyland)",
        coords: [33.8012, -117.9154],
        rating: 8.1,
        triplePriceNightUsd: 135,
        doublePlusSingleNightUsd: 235,
        roomConfig: "2 camas Queen con baño privado y alberca exterior",
        url: "https://www.booking.com/searchresults.html?ss=Ramada+by+Wyndham+Anaheim+Convention+Center"
      },
      {
        id: "lax-astoria",
        name: "Anaheim Astoria Inn & Suites",
        zone: "Anaheim (15 min a pie de Disneyland)",
        coords: [33.8178, -117.9252],
        rating: 8.0,
        triplePriceNightUsd: 145,
        doublePlusSingleNightUsd: 255,
        roomConfig: "2 camas Queen con baño privado, cafetera y alberca",
        url: "https://www.booking.com/searchresults.html?ss=Anaheim+Astoria+Inn+Suites"
      },
      {
        id: "lax-travelodge",
        name: "Travelodge Inn & Suites on Disneyland Dr",
        zone: "Anaheim (sobre Disneyland Dr, ~12 min a pie)",
        coords: [33.8152, -117.9258],
        rating: 8.0,
        triplePriceNightUsd: 155,
        doublePlusSingleNightUsd: 270,
        roomConfig: "2 camas Queen con baño privado y alberca climatizada",
        url: "https://www.booking.com/searchresults.html?ss=Travelodge+Inn+Suites+Anaheim+Disneyland+Dr"
      }
    ]
  },

  scenarios: {
    "six-cities": {
      id: "six-cities",
      shortLabel: "Escenario A · 6 Destinos (Original)",
      badge: "Ruta Open-Jaw Completa · 1ª Iteración",
      headline: "CDMX → Ho Chi Minh → Siem Reap → Bangkok → Chiang Mai → Phuket → Kuala Lumpur → CDMX",
      summary: "Incluye los 6 destinos obligatorios (con Angkor Wat) en 19 noches, entrada única a Tailandia (ahorro de $480 USD en e-Visas) y 3 noches en Phuket.",
      citiesCount: "6 Ciudades · 4 Países",
      flightsSub: "5 vuelos internos directos",
      extraDestSavingsUsd: 0
    },
    "five-cities": {
      id: "five-cities",
      shortLabel: "Escenario B · 5 Destinos (Mayor Ahorro)",
      badge: "2ª Búsqueda · Optimizado Sin Camboya",
      headline: "CDMX → Ho Chi Minh → Bangkok → Chiang Mai → Phuket → Kuala Lumpur → CDMX",
      summary: "Elimina Siem Reap (Camboya), el destino con mayor impacto en vuelos internos y trámites. Ahorra $509 USD directos en presupuesto base + ~$316 USD en entradas/traslados de Angkor (~$825 USD totales) y suma días más relajados en Vietnam y Tailandia.",
      citiesCount: "5 Ciudades · 3 Países",
      flightsSub: "4 vuelos internos directos",
      extraDestSavingsUsd: 316,
      whyThisCut: [
        "Elimina los 2 tramos internos más costosos (SGN→SAI $115 + SAI→DMK $117 = $232/p) y los reemplaza por 1 solo vuelo directo low-cost SGN→DMK ($94/p con 20 kg): ahorro de $414 USD en vuelos internos.",
        "Elimina la e-Visa de Camboya ($36 × 3 = $108 USD) y el formulario Cambodia e-Arrival.",
        "Ahorra ~$316 USD extra en gastos en destino: 3 pases Angkor Wat ($186 USD) + traslados largos al aeropuerto SAI (~$50 USD) + auto privado 2 días (~$80 USD).",
        "vs. quitar Phuket: quitar Phuket solo ahorraría ~$145 USD en presupuesto base (porque mantiene los 4 países y los vuelos caros a Camboya), aunque sigue siendo alternativa si desean evitar el monzón y conservar Angkor Wat."
      ],
      internalFlights: [
        {
          id: "b-leg-1",
          order: 1,
          from: "Ciudad Ho Chi Minh (SGN)",
          to: "Bangkok Don Mueang (DMK/BKK)",
          date: "Jue 22 jul 2027",
          airlines: "Thai AirAsia / VietJet Air",
          duration: "1h 35m (Directo)",
          suggestedTime: "10:30 – 12:05",
          basePriceUsd: 72,
          baggage20kgUsd: 22,
          notes: "Reemplaza SGN→SAI + SAI→DMK por un solo vuelo barato. Entrada única a Tailandia (ahorra $480 USD en e-Visas)."
        },
        {
          id: "b-leg-2",
          order: 2,
          from: "Bangkok (DMK/BKK)",
          to: "Chiang Mai (CNX)",
          date: "Mar 27 jul 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "1h 15m (Directo)",
          suggestedTime: "09:30 – 10:45",
          basePriceUsd: 45,
          baggage20kgUsd: 20,
          notes: "Vuelo doméstico frecuente (más de 20 frecuencias diarias)."
        },
        {
          id: "b-leg-3",
          order: 3,
          from: "Chiang Mai (CNX)",
          to: "Phuket (HKT)",
          date: "Sáb 31 jul 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "2h 05m (Directo)",
          suggestedTime: "10:15 – 12:20",
          basePriceUsd: 65,
          baggage20kgUsd: 20,
          notes: "Vuelo directo norte–sur sin regresar a Bangkok."
        },
        {
          id: "b-leg-4",
          order: 4,
          from: "Phuket (HKT)",
          to: "Kuala Lumpur (KUL)",
          date: "Mar 3 ago 2027",
          airlines: "AirAsia / Batik Air",
          duration: "1h 35m (Directo)",
          suggestedTime: "11:00 – 13:35 (+1h huso)",
          basePriceUsd: 60,
          baggage20kgUsd: 22,
          notes: "Salida definitiva de Tailandia; entrada libre de visa a Malasia (+MDAC)."
        }
      ],
      destinations: [
        {
          order: 1,
          id: "sgn",
          city: "Ciudad Ho Chi Minh (Saigón)",
          country: "Vietnam",
          airport: "SGN",
          dates: "18 – 22 jul 2027",
          nights: 4,
          coords: [10.7769, 106.7009],
          hotelCoords: [10.7725, 106.6980],
          weatherNote: "Con 4 noches se suma excursión relajada al Delta del Mekong sin prisas.",
          highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Excursión al Delta del Mekong", "Mercado Ben Thanh y Distrito 1"],
          hotel: {
            name: "Golden Queen Aparthotel",
            zone: "Distrito 1 (Centro histórico, zona tranquila)",
            rating: 9.6,
            platform: "Booking.com",
            triplePriceNightUsd: 58,
            doublePlusSingleNightUsd: 92,
            roomConfig: "1 Habitación Triple / Familiar amplia (1 cama doble + 1 individual)",
            alternative: "KOVA Hotel - Bui Vien Central (~8.8/10, ~$45 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Golden+Queen+Aparthotel+Ho+Chi+Minh+City"
          }
        },
        {
          order: 2,
          id: "bkk",
          city: "Bangkok",
          country: "Tailandia",
          airport: "DMK / BKK",
          dates: "22 – 27 jul 2027",
          nights: 5,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7365, 100.5625],
          weatherNote: "5 noches permiten combinar templos, Ayutthaya, Mercado del Tren y tardes de descanso.",
          highlights: ["Gran Palacio, Wat Pho y Wat Arun", "Ayutthaya (Patrimonio UNESCO)", "Mercado del Tren Maeklong", "Chinatown y crucero por Chao Phraya"],
          hotel: {
            name: "Tints of Blue Hotel",
            zone: "Sukhumvit Soi 27 (cerca de BTS Asok y MRT Sukhumvit)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 65,
            doublePlusSingleNightUsd: 105,
            roomConfig: "1 Habitación Triple espaciosa en calle tranquila con alberca",
            alternative: "The Cozi Inn Pratunam (~8.3/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Tints+of+Blue+Hotel+Bangkok"
          }
        },
        {
          order: 3,
          id: "cnx",
          city: "Chiang Mai",
          country: "Tailandia",
          airport: "CNX",
          dates: "27 – 31 jul 2027",
          nights: 4,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7877, 98.9931],
          weatherNote: "4 noches dan margen ideal para Doi Suthep, santuario de elefantes y excursión de día completo al Templo Blanco (Chiang Rai).",
          highlights: ["Templo Blanco (Wat Rong Khun · Chiang Rai)", "Wat Phra That Doi Suthep", "Santuario ético de elefantes", "Ciudad Antigua y Night Bazaar"],
          hotel: {
            name: "POR Thapae Gate",
            zone: "Ciudad Antigua (a pasos de Tha Phae Gate)",
            rating: 9.2,
            platform: "Booking.com",
            triplePriceNightUsd: 70,
            doublePlusSingleNightUsd: 112,
            roomConfig: "1 Habitación Triple con alberca, café, agua y snacks todo el día",
            alternative: "Nine Hotel Chiangmai (~8.6/10, ~$58 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=POR+Thapae+Gate+Chiang+Mai"
          }
        },
        {
          order: 4,
          id: "hkt",
          city: "Phuket",
          country: "Tailandia",
          airport: "HKT",
          dates: "31 jul – 3 ago 2027",
          nights: 3,
          coords: [7.8804, 98.3923],
          hotelCoords: [7.8206, 98.3012],
          weatherNote: "Estancia optimizada a 3 noches priorizando Bahía de Phang Nga (aguas protegidas) y Old Town.",
          highlights: ["Playa Kata y mirador Karon", "Bahía de Phang Nga (aguas calmas)", "Phuket Old Town", "Gran Buda y Wat Chalong"],
          hotel: {
            name: "Alura Boutique",
            zone: "Kata Beach (a 9 min caminando de la playa, ambiente familiar)",
            rating: 9.5,
            platform: "Booking.com",
            triplePriceNightUsd: 62,
            doublePlusSingleNightUsd: 98,
            roomConfig: "1 Habitación Triple / Familiar moderna y tranquila",
            alternative: "Twelve 8 Boutique House en Phuket Old Town (~8.4/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Alura+Boutique+Kata+Beach+Phuket"
          }
        },
        {
          order: 5,
          id: "kul",
          city: "Kuala Lumpur",
          country: "Malasia",
          airport: "KUL",
          dates: "3 – 6 ago 2027",
          nights: 3,
          coords: [3.1390, 101.6869],
          hotelCoords: [3.1462, 101.7010],
          weatherNote: "Cierre cómodo en agosto con clima más seco y conexión rápida KLIA Ekspres.",
          highlights: ["Torres Petronas y parque KLCC", "Cuevas de Batu", "Chinatown y Jalan Alor", "Mercado Central y compras finales"],
          hotel: {
            name: "AnCasa Hotel Kuala Lumpur",
            zone: "Chinatown / acceso a Bukit Bintang y LRT Plaza Rakyat",
            rating: 8.1,
            platform: "Booking.com",
            triplePriceNightUsd: 55,
            doublePlusSingleNightUsd: 88,
            roomConfig: "1 Habitación Triple / Familiar (+ tasa turística ~RM 10/noche en sitio)",
            alternative: "Hilton Garden Inn Kuala Lumpur South (~8.2/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=AnCasa+Hotel+Kuala+Lumpur"
          }
        }
      ],
      visas: [
        {
          country: "Vietnam",
          requirement: "e-Visa Obligatoria",
          costUsd: 25,
          validity: "Entrada única hasta 90 días",
          extraForm: "Pasaporte vigente ≥ 6 meses",
          portalName: "Portal Oficial e-Visa Vietnam",
          portalUrl: "https://evisa.gov.vn",
          status: "required"
        },
        {
          country: "Tailandia",
          requirement: "e-Visa Obligatoria (Entrada Única)",
          costUsd: 40,
          validity: "Visa Turista TR (entrada única). Ahorra $160 USD/persona vs. múltiple",
          extraForm: "Thailand Digital Arrival Card (TDAC) 3 días antes",
          portalName: "Portal Oficial Thai e-Visa",
          portalUrl: "https://www.thaievisa.go.th",
          status: "required"
        },
        {
          country: "Malasia",
          requirement: "Exento de Visa",
          costUsd: 0,
          validity: "Hasta 30 días de turismo sin visa para mexicanos",
          extraForm: "Malaysia Digital Arrival Card (MDAC) obligatorio 3 días antes",
          portalName: "Portal Oficial MDAC Malasia",
          portalUrl: "https://imigresen-online.imi.gov.my/mdac/main",
          status: "free"
        },
        {
          country: "Escalas (Japón / Turquía / Dubái)",
          requirement: "Sin costo para mexicanos",
          costUsd: 0,
          validity: "Japón y EAU sin visa; Turquía e-Visa GRATIS ($0 USD en evisa.gov.tr)",
          extraForm: "EE. UU. requiere visa americana vigente si se elige escala en LAX/SFO",
          portalName: "Portal Oficial e-Visa Turquía",
          portalUrl: "https://www.evisa.gov.tr",
          status: "free"
        }
      ],
      itinerary: [
        { day: 1, date: "Vie 16 jul 2027", cityId: "flight", location: "CDMX (MEX) → En vuelo", title: "Salida nocturna desde Ciudad de México", transport: "Vuelo internacional Open-Jaw (Opción EE. UU., Turkish Estambul o ANA Tokio)", details: "Presentarse 3.5 h antes en MEX. Documentar maletas hasta Ho Chi Minh (SGN)." },
        { day: 2, date: "Sáb 17 jul 2027", cityId: "flight", location: "En tránsito / Escala larga aprovechable", title: "Cruce de husos horarios o escala turística diurna", transport: "Escala en Estambul (Touristanbul gratis), Tokio (Naritasan) o hub EE. UU.", details: "Aprovechar la escala diurna sin pagar hotel según la aerolínea elegida." },
        { day: 3, date: "Dom 18 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Llegada a Saigón y adaptación", transport: "Grab / taxi oficial aeropuerto SGN → Distrito 1 (~35 min, ~$8 USD)", details: "Check-in en Golden Queen Aparthotel (4 noches). Paseo tranquilo por Nguyen Hue y cena vietnamita ligera." },
        { day: 4, date: "Lun 19 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Historia y arquitectura del Distrito 1", transport: "Caminata + Grab económico", details: "Palacio de la Reunificación, Oficina Central de Correos, Museo de Vestigios de la Guerra y Mercado Ben Thanh." },
        { day: 5, date: "Mar 20 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Excursión a los Túneles de Cu Chi", transport: "Tour guiado con A/C (08:00–14:30)", details: "Recorrido histórico por la mañana y tarde libre de descanso o mirador Bitexco." },
        { day: 6, date: "Mié 21 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Día extra: Excursión al Delta del Mekong", transport: "Tour con A/C + paseo en bote por canales", details: "Gracias al ritmo de 5 destinos, disfrutan un día completo navegando por el Mekong, aldeas artesanales y frutas tropicales." },
        { day: 7, date: "Jue 22 jul 2027", cityId: "bkk", location: "Ho Chi Minh → Bangkok (Tailandia)", title: "Vuelo directo a Bangkok (entrada única a Tailandia)", transport: "Vuelo Thai AirAsia / VietJet SGN → DMK (10:30–12:05, 1h 35m) + Grab a Sukhumvit", details: "Migración con Thai e-Visa + TDAC. Check-in en Tints of Blue Hotel (5 noches). Tarde relajada en Terminal 21." },
        { day: 8, date: "Vie 23 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Bangkok Histórico y Río Chao Phraya", transport: "BTS + barco público Chao Phraya Express", details: "Gran Palacio, Wat Phra Kaew, Wat Pho (Buda Reclinado) y ferry a Wat Arun. Cena en Chinatown (Yaowarat)." },
        { day: 9, date: "Sáb 24 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Mercado de Fin de Semana Chatuchak y descanso", transport: "MRT directo a Chatuchak (~20 min)", details: "Al caer en sábado, aprovechan el famoso mercado de Chatuchak por la mañana y tarde tranquila en la alberca del hotel o Parque Lumphini." },
        { day: 10, date: "Dom 25 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Excursión a las ruinas de Ayutthaya", transport: "Van privada con A/C o tren (~1h 15m)", details: "Templos Patrimonio UNESCO (Wat Mahathat, Wat Chaiwatthanaram) regresando a media tarde." },
        { day: 11, date: "Lun 26 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Mercado del Tren Maeklong e ICONSIAM", transport: "Tour medio día + ferry por el río", details: "Visita matutina al Mercado del Tren Maeklong / mercado flotante; tarde con aire acondicionado en ICONSIAM." },
        { day: 12, date: "Mar 27 jul 2027", cityId: "cnx", location: "Bangkok → Chiang Mai (Tailandia)", title: "Vuelo al norte y Ciudad Antigua", transport: "Vuelo doméstico DMK → CNX (09:30–10:45, 1h 15m) + Grab (15 min)", details: "Check-in en POR Thapae Gate (4 noches). Templos de la Ciudad Antigua (Wat Chedi Luang y Wat Phra Singh) y cena de Khao Soi." },
        { day: 13, date: "Mié 28 jul 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Templo Doi Suthep y barrio Nimman", transport: "Auto privado / Grab (~40 min)", details: "Subida en funicular/elevador a Wat Phra That Doi Suthep. Tarde de cafés y artesanías en Nimman o Night Bazaar." },
        { day: 14, date: "Jue 29 jul 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Santuario ético de elefantes", transport: "Traslado incluido (Elephant Nature Park)", details: "Experiencia ética de observación en las montañas verdes del norte." },
        { day: 15, date: "Vie 30 jul 2027", cityId: "cnx", location: "Chiang Mai → Chiang Rai (Excursión)", title: "Templo Blanco (Wat Rong Khun) y Templo Azul en Chiang Rai", transport: "Van privada con A/C (~3 h por trayecto, salida 07:30)", details: "Día completo dedicado al espectacular Templo Blanco (Wat Rong Khun) y Templo Azul (Wat Rong Suea Ten) en Chiang Rai, con parada en aguas termales y regreso a Chiang Mai para cenar." },
        { day: 16, date: "Sáb 31 jul 2027", cityId: "hkt", location: "Chiang Mai → Phuket (Tailandia)", title: "Vuelo directo al sur y Kata Beach", transport: "Vuelo directo CNX → HKT (10:15–12:20, 2h 05m) + traslado a Kata (~1h 10m)", details: "Check-in en Alura Boutique (3 noches). Tarde de descanso en Kata Beach." },
        { day: 17, date: "Dom 1 ago 2027", cityId: "hkt", location: "Phuket (Tailandia)", title: "Bahía de Phang Nga y Mercado Dominical", transport: "Tour en barco en aguas protegidas", details: "Excursión por Bahía de Phang Nga (ideal en julio–agosto) y caminata nocturna por el Mercado Dominical de Phuket Old Town." },
        { day: 18, date: "Lun 2 ago 2027", cityId: "hkt", location: "Phuket (Tailandia)", title: "Phuket Old Town, miradores y playa", transport: "Grab / taxi local por horas", details: "Thalang Road, Wat Chalong, miradores Karon/Promthep y tarde libre de playa." },
        { day: 19, date: "Mar 3 ago 2027", cityId: "kul", location: "Phuket → Kuala Lumpur (Malasia)", title: "Vuelo a Malasia y llegada al centro", transport: "Vuelo AirAsia HKT → KUL (11:00–13:35, 1h 35m) + KLIA Ekspres o Grab", details: "Entrada sin visa con MDAC. Check-in en AnCasa Hotel Kuala Lumpur (3 noches). Paseo por Chinatown y Jalan Alor." },
        { day: 20, date: "Mié 4 ago 2027", cityId: "kul", location: "Kuala Lumpur (Malasia)", title: "Cuevas de Batu y Torres Petronas", transport: "Grab / tren KTM (~25 min)", details: "Cuevas de Batu por la mañana, KLCC Park y subida a las Torres Petronas (reservar con anticipación)." },
        { day: 21, date: "Jue 5 ago 2027", cityId: "kul", location: "Kuala Lumpur (Malasia)", title: "Mercado Central, Plaza Merdeka y compras", transport: "LRT / caminata", details: "Recorrido cultural y compras finales en Bukit Bintang / Mercado Central." },
        { day: 22, date: "Vie 6 ago 2027", cityId: "flight", location: "Kuala Lumpur (KUL) → CDMX (MEX)", title: "Vuelo de regreso a Ciudad de México", transport: "Vuelo internacional Open-Jaw KUL → (IST / NRT / LAX) → MEX", details: "Traslado a KLIA 3.5 h antes. Llegada a CDMX el mismo viernes 6 (vía Tokio/EE. UU.) o sábado 7 (vía Estambul/Dubái)." }
      ]
    },
    "six-cities-ultra": {
      id: "six-cities-ultra",
      shortLabel: "Escenario C · 6 Destinos (Vuelo Ultra-Económico)",
      badge: "3ª Opción · 6 Destinos con Posicionamiento vía LAX",
      headline: "CDMX → [LAX] → Ho Chi Minh → Siem Reap → Bangkok → Chiang Mai → Phuket → Kuala Lumpur → [LAX] → CDMX",
      summary: "Mantiene los 6 destinos originales (incluyendo Angkor Wat y Phuket) atacando el rubro más caro: los vuelos intercontinentales. Combinando Volaris/Viva a Los Ángeles (~$260) + Philippine Airlines o Air China desde LAX (~$790), ahorran $690 USD totales (~$13,766 MXN) vs. Escenario A.",
      citiesCount: "6 Ciudades · 4 Países",
      flightsSub: "2 boletos int. (vía LAX) + 5 internos",
      defaultIntlFlightId: "lax-hack",
      extraDestSavingsUsd: 0,
      howItWorks: [
        "Boleto 1 (Posicionamiento): MEX/NLU ↔ LAX en Volaris o VivaAerobus (~$260 USD redondo por persona ya con maleta documentada de 23 kg).",
        "Boleto 2 (Transpacífico desde LAX): LAX → SGN / KUL → LAX con Philippine Airlines (vía Manila, desde $776–$808 USD) o Air China / XiamenAir (vía Pekín/Xiamen, desde $750–$820 USD, con 24h/240h tránsito sin visa para mexicanos).",
        "Resultado: $1,050 USD/persona ($3,150 USD total) vs. $3,840 USD del Escenario A → ahorro directo de $690 USD (~$13,766 MXN) conservando los 6 destinos.",
        "Regla de seguridad obligatoria (Self-Transfer): al ser boletos separados sin protección entre aerolíneas, dejar SIEMPRE mínimo 6 a 8 horas de colchón en LAX (pasar migración con visa de EE. UU., recoger maletas y documentar de nuevo) y contratar seguro con cobertura por retraso."
      ]
    },
    "six-cities-cnx-end": {
      id: "six-cities-cnx-end",
      shortLabel: "Escenario D · 6 Destinos (Final en Chiang Mai)",
      badge: "4ª Opción · Cierre en Chiang Mai después de la Playa",
      headline: "CDMX → Ho Chi Minh → Siem Reap → Kuala Lumpur → Bangkok → Phuket (Playa) → Chiang Mai → CDMX",
      summary: "Basado en el Escenario A (6 destinos, 19 noches, boleto único), pero reorganizado para cerrar en Chiang Mai justo después de la playa de Phuket. Mantiene 1 sola entrada a Tailandia (ahorro $480 USD en e-Visas) y regreso internacional desde CNX vía Taipéi (EVA Air) o Seúl (Korean Air).",
      citiesCount: "6 Ciudades · 4 Países",
      flightsSub: "5 vuelos internos directos · Salida por CNX",
      extraDestSavingsUsd: 0,
      highlightsNote: [
        "Cierre perfecto post-playa: vuelan directo Phuket (HKT) → Chiang Mai (CNX) para terminar el viaje en un clima más fresco, templos, cafés y mercados nocturnos.",
        "Entrada única a Tailandia conservada: al visitar Kuala Lumpur antes que Bangkok, los 3 destinos tailandeses (Bangkok → Phuket → Chiang Mai) quedan juntos al final (ahorra $480 USD en e-Visas).",
        "Costo prácticamente idéntico al Escenario A ($6,695 USD vs. $6,710 USD, -$15 USD en vuelos internos).",
        "Regreso internacional desde Chiang Mai (CNX): EVA Air (vía Taipéi) y Korean Air (vía Seúl) vuelan directo desde CNX; también existe conexión Star Alliance vía BKK (puede variar ±$40–$60 USD/persona según fecha)."
      ],
      internalFlights: [
        {
          id: "d-leg-1",
          order: 1,
          from: "Ciudad Ho Chi Minh (SGN)",
          to: "Siem Reap (SAI)",
          date: "Mié 21 jul 2027",
          airlines: "Cambodia Angkor Air / Vietnam Airlines",
          duration: "1h 15m (Directo)",
          suggestedTime: "11:30 – 12:45",
          basePriceUsd: 115,
          baggage20kgUsd: 0,
          notes: "Vuelo directo; evita escalas largas en low-cost. Incluye equipaje documentado."
        },
        {
          id: "d-leg-2",
          order: 2,
          from: "Siem Reap (SAI)",
          to: "Kuala Lumpur (KUL)",
          date: "Sáb 24 jul 2027",
          airlines: "AirAsia Cambodia / AirAsia",
          duration: "2h 10m (Directo)",
          suggestedTime: "11:15 – 14:25 (+1h huso)",
          basePriceUsd: 75,
          baggage20kgUsd: 22,
          notes: "Vuelo directo a Malasia (exento de visa para mexicanos; solo llenar MDAC)."
        },
        {
          id: "d-leg-3",
          order: 3,
          from: "Kuala Lumpur (KUL)",
          to: "Bangkok Don Mueang (DMK)",
          date: "Mar 27 jul 2027",
          airlines: "AirAsia / Batik Air",
          duration: "2h 15m (Directo)",
          suggestedTime: "10:00 – 11:15 (-1h huso)",
          basePriceUsd: 75,
          baggage20kgUsd: 22,
          notes: "Primera y ÚNICA entrada a Tailandia (Thai e-Visa entrada única + TDAC)."
        },
        {
          id: "d-leg-4",
          order: 4,
          from: "Bangkok (DMK/BKK)",
          to: "Phuket (HKT)",
          date: "Sáb 31 jul 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "1h 25m (Directo)",
          suggestedTime: "09:45 – 11:10",
          basePriceUsd: 45,
          baggage20kgUsd: 20,
          notes: "Vuelo doméstico frecuente a la playa (3 noches en Kata Beach)."
        },
        {
          id: "d-leg-5",
          order: 5,
          from: "Phuket (HKT)",
          to: "Chiang Mai (CNX)",
          date: "Mar 3 ago 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "2h 05m (Directo)",
          suggestedTime: "11:00 – 13:05",
          basePriceUsd: 65,
          baggage20kgUsd: 20,
          notes: "Directo sur–norte después de la playa para cerrar el viaje en Chiang Mai."
        }
      ],
      destinations: [
        {
          order: 1,
          id: "sgn",
          city: "Ciudad Ho Chi Minh (Saigón)",
          country: "Vietnam",
          airport: "SGN",
          dates: "18 – 21 jul 2027",
          nights: 3,
          coords: [10.7769, 106.7009],
          hotelCoords: [10.7725, 106.6980],
          weatherNote: "Lluvias breves vespertinas (25–32 °C), mañanas ideales para caminar.",
          highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Mercado Ben Thanh", "Distrito 1"],
          hotel: {
            name: "Golden Queen Aparthotel",
            zone: "Distrito 1 (Centro histórico, zona tranquila)",
            rating: 9.6,
            platform: "Booking.com",
            triplePriceNightUsd: 58,
            doublePlusSingleNightUsd: 92,
            roomConfig: "1 Habitación Triple / Familiar amplia (1 cama doble + 1 individual)",
            alternative: "KOVA Hotel - Bui Vien Central (~8.8/10, ~$45 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Golden+Queen+Aparthotel+Ho+Chi+Minh+City"
          }
        },
        {
          order: 2,
          id: "sai",
          city: "Siem Reap / Angkor Wat",
          country: "Camboya",
          airport: "SAI",
          dates: "21 – 24 jul 2027",
          nights: 3,
          coords: [13.3633, 103.8564],
          hotelCoords: [13.3548, 103.8555],
          weatherNote: "Templos rodeados de selva verde intensa y menos multitudes.",
          highlights: ["Amanecer en Angkor Wat", "Angkor Thom y Bayon", "Ta Prohm", "Pub Street y Old Market"],
          hotel: {
            name: "ibis Styles Siem Reap",
            zone: "Centro (junto a Old Market y Pub Street)",
            rating: 8.8,
            platform: "Booking.com",
            triplePriceNightUsd: 60,
            doublePlusSingleNightUsd: 96,
            roomConfig: "1 Habitación Familiar / Triple moderna con alberca en azotea",
            alternative: "Koulen Central Hotel (~9.3/10, ~$72 USD/noche con desayuno)",
            url: "https://www.booking.com/searchresults.html?ss=ibis+Styles+Siem+Reap"
          }
        },
        {
          order: 3,
          id: "kul",
          city: "Kuala Lumpur",
          country: "Malasia",
          airport: "KUL",
          dates: "24 – 27 jul 2027",
          nights: 3,
          coords: [3.1390, 101.6869],
          hotelCoords: [3.1462, 101.7010],
          weatherNote: "Parada moderna a mitad del viaje antes de entrar a Tailandia.",
          highlights: ["Torres Petronas y parque KLCC", "Cuevas de Batu", "Chinatown y Jalan Alor", "Mercado Central"],
          hotel: {
            name: "AnCasa Hotel Kuala Lumpur",
            zone: "Chinatown / acceso a Bukit Bintang y LRT Plaza Rakyat",
            rating: 8.1,
            platform: "Booking.com",
            triplePriceNightUsd: 55,
            doublePlusSingleNightUsd: 88,
            roomConfig: "1 Habitación Triple / Familiar (+ tasa turística ~RM 10/noche en sitio)",
            alternative: "Hilton Garden Inn Kuala Lumpur South (~8.2/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=AnCasa+Hotel+Kuala+Lumpur"
          }
        },
        {
          order: 4,
          id: "bkk",
          city: "Bangkok",
          country: "Tailandia",
          airport: "DMK / BKK",
          dates: "27 – 31 jul 2027",
          nights: 4,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7365, 100.5625],
          weatherNote: "Entrada única a Tailandia; 4 noches para templos, río Chao Phraya y Ayutthaya.",
          highlights: ["Gran Palacio y Wat Phra Kaew", "Wat Pho y Wat Arun", "Ayutthaya", "ICONSIAM y Chinatown"],
          hotel: {
            name: "Tints of Blue Hotel",
            zone: "Sukhumvit Soi 27 (cerca de BTS Asok y MRT Sukhumvit)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 65,
            doublePlusSingleNightUsd: 105,
            roomConfig: "1 Habitación Triple espaciosa en calle tranquila con alberca",
            alternative: "The Cozi Inn Pratunam (~8.3/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Tints+of+Blue+Hotel+Bangkok"
          }
        },
        {
          order: 5,
          id: "hkt",
          city: "Phuket (Playa)",
          country: "Tailandia",
          airport: "HKT",
          dates: "31 jul – 3 ago 2027",
          nights: 3,
          coords: [7.8804, 98.3923],
          hotelCoords: [7.8206, 98.3012],
          weatherNote: "3 noches de playa y Bahía de Phang Nga antes de volar al norte.",
          highlights: ["Playa Kata y mirador Karon", "Bahía de Phang Nga", "Phuket Old Town (Mercado Dominical)", "Wat Chalong"],
          hotel: {
            name: "Alura Boutique",
            zone: "Kata Beach (a 9 min caminando de la playa, ambiente familiar)",
            rating: 9.5,
            platform: "Booking.com",
            triplePriceNightUsd: 62,
            doublePlusSingleNightUsd: 98,
            roomConfig: "1 Habitación Triple / Familiar moderna y tranquila",
            alternative: "Twelve 8 Boutique House en Phuket Old Town (~8.4/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Alura+Boutique+Kata+Beach+Phuket"
          }
        },
        {
          order: 6,
          id: "cnx",
          city: "Chiang Mai (Cierre)",
          country: "Tailandia",
          airport: "CNX",
          dates: "3 – 6 ago 2027",
          nights: 3,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7877, 98.9931],
          weatherNote: "Cierre fresco y relajado en las montañas después de la playa (23–31 °C).",
          highlights: ["Templo Blanco (Wat Rong Khun · Chiang Rai)", "Wat Phra That Doi Suthep (con funicular)", "Santuario ético de elefantes", "Ciudad Antigua y Night Bazaar"],
          hotel: {
            name: "POR Thapae Gate",
            zone: "Ciudad Antigua (a pasos de Tha Phae Gate)",
            rating: 9.2,
            platform: "Booking.com",
            triplePriceNightUsd: 70,
            doublePlusSingleNightUsd: 112,
            roomConfig: "1 Habitación Triple con alberca, café, agua y snacks todo el día",
            alternative: "Nine Hotel Chiangmai (~8.6/10, ~$58 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=POR+Thapae+Gate+Chiang+Mai"
          }
        }
      ],
      itinerary: [
        { day: 1, date: "Vie 16 jul 2027", cityId: "flight", location: "CDMX (MEX) → En vuelo", title: "Salida nocturna desde Ciudad de México", transport: "Vuelo internacional Open-Jaw (MEX → SGN / CNX → MEX)", details: "Presentarse 3.5 h antes en MEX. Documentar maletas hasta Ho Chi Minh (SGN)." },
        { day: 2, date: "Sáb 17 jul 2027", cityId: "flight", location: "En tránsito / Escala larga aprovechable", title: "Cruce de husos horarios o escala turística diurna", transport: "Escala en Estambul, Tokio o hub EE. UU./Asia", details: "Aprovechar la escala diurna sin pagar hotel según la aerolínea elegida." },
        { day: 3, date: "Dom 18 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Llegada a Saigón y adaptación", transport: "Grab / taxi oficial aeropuerto SGN → Distrito 1 (~35 min)", details: "Check-in en Golden Queen Aparthotel (3 noches). Paseo suave por Nguyen Hue y cena ligera." },
        { day: 4, date: "Lun 19 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Historia y arquitectura del Distrito 1", transport: "Caminata + Grab económico", details: "Palacio de la Reunificación, Oficina Central de Correos, Museo de Vestigios de la Guerra y Mercado Ben Thanh." },
        { day: 5, date: "Mar 20 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Túneles de Cu Chi (medio día)", transport: "Tour guiado con A/C (08:00–14:30)", details: "Recorrido histórico por la mañana y tarde libre de descanso." },
        { day: 6, date: "Mié 21 jul 2027", cityId: "sai", location: "Ho Chi Minh → Siem Reap (Camboya)", title: "Vuelo directo a Camboya", transport: "Vuelo SGN → SAI (11:30–12:45, 1h 15m) + taxi a centro (~50 min)", details: "Check-in en ibis Styles Siem Reap (3 noches). Alberca y caminata nocturna por Pub Street / Old Market." },
        { day: 7, date: "Jue 22 jul 2027", cityId: "sai", location: "Siem Reap / Angkor Wat (Camboya)", title: "Circuito Corto: Angkor Wat, Bayon y Ta Prohm", transport: "Auto privado con A/C para 3 adultos", details: "Amanecer en Angkor Wat, pausa al mediodía en el hotel y por la tarde Bayon y Ta Prohm." },
        { day: 8, date: "Vie 23 jul 2027", cityId: "sai", location: "Siem Reap / Angkor Wat (Camboya)", title: "Circuito Largo y Banteay Srei", transport: "Auto privado con A/C", details: "Templo rosado Banteay Srei y Preah Khan por la mañana; tarde de descanso o masaje jemer." },
        { day: 9, date: "Sáb 24 jul 2027", cityId: "kul", location: "Siem Reap → Kuala Lumpur (Malasia)", title: "Vuelo directo a Malasia", transport: "Vuelo AirAsia SAI → KUL (11:15–14:25, 2h 10m) + KLIA Ekspres o Grab", details: "Entrada libre de visa con MDAC. Check-in en AnCasa Hotel Kuala Lumpur (3 noches). Cena en Jalan Alor." },
        { day: 10, date: "Dom 25 jul 2027", cityId: "kul", location: "Kuala Lumpur (Malasia)", title: "Cuevas de Batu y Torres Petronas", transport: "Grab / tren KTM (~25 min)", details: "Mañana en Cuevas de Batu, tarde en KLCC Park, subida a Torres Petronas y show nocturno de fuentes." },
        { day: 11, date: "Lun 26 jul 2027", cityId: "kul", location: "Kuala Lumpur (Malasia)", title: "Mercado Central, Plaza Merdeka y Bukit Bintang", transport: "LRT / caminata", details: "Recorrido cultural por Mezquita Nacional, Plaza Merdeka y tarde de compras/descanso." },
        { day: 12, date: "Mar 27 jul 2027", cityId: "bkk", location: "Kuala Lumpur → Bangkok (Tailandia)", title: "Vuelo a Bangkok (entrada única a Tailandia)", transport: "Vuelo AirAsia KUL → DMK (10:00–11:15, 2h 15m) + Grab a Sukhumvit", details: "Migración con Thai e-Visa entrada única + TDAC. Check-in en Tints of Blue Hotel (4 noches). Tarde en Terminal 21." },
        { day: 13, date: "Mié 28 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Bangkok Histórico y Río Chao Phraya", transport: "BTS + barco Chao Phraya Express", details: "Gran Palacio, Wat Phra Kaew, Wat Pho y ferry a Wat Arun. Cena en Chinatown." },
        { day: 14, date: "Jue 29 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Excursión a Ayutthaya", transport: "Van privada con A/C o tren (~1h 15m)", details: "Ruinas históricas Patrimonio UNESCO y regreso por la tarde para descansar." },
        { day: 15, date: "Vie 30 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Mercado del Tren / Jim Thompson e ICONSIAM", transport: "BTS / ferry", details: "Mañana flexible (Maeklong o Casa Jim Thompson) y tarde con A/C en ICONSIAM." },
        { day: 16, date: "Sáb 31 jul 2027", cityId: "hkt", location: "Bangkok → Phuket (Tailandia · Playa)", title: "Vuelo a la playa y llegada a Kata Beach", transport: "Vuelo doméstico DMK → HKT (09:45–11:10, 1h 25m) + traslado a Kata", details: "Check-in en Alura Boutique (3 noches). Tarde relajada de playa y atardecer en Kata." },
        { day: 17, date: "Dom 1 ago 2027", cityId: "hkt", location: "Phuket (Playa)", title: "Bahía de Phang Nga y Mercado Dominical", transport: "Excursión en barco en aguas protegidas", details: "Navegación por Bahía de Phang Nga (ideal en verano) y noche en el Mercado Dominical de Phuket Old Town." },
        { day: 18, date: "Lun 2 ago 2027", cityId: "hkt", location: "Phuket (Playa)", title: "Phuket Old Town, miradores y descanso", transport: "Grab / taxi por horas", details: "Thalang Road, Wat Chalong, miradores Karon/Promthep y última tarde de playa." },
        { day: 19, date: "Mar 3 ago 2027", cityId: "cnx", location: "Phuket → Chiang Mai (Cierre post-playa)", title: "Vuelo directo al norte y Ciudad Antigua", transport: "Vuelo directo HKT → CNX (11:00–13:05, 2h 05m) + Grab (15 min)", details: "Check-in en POR Thapae Gate (3 noches). Caminata tranquila por Wat Chedi Luang y Wat Phra Singh + cena de Khao Soi." },
        { day: 20, date: "Mié 4 ago 2027", cityId: "cnx", location: "Chiang Mai (Cierre)", title: "Templo Doi Suthep y barrio Nimman", transport: "Auto privado / Grab (~40 min)", details: "Subida cómoda en funicular/elevador a Doi Suthep y tarde de cafés/artesanías en Nimman." },
        { day: 21, date: "Jue 5 ago 2027", cityId: "cnx", location: "Chiang Mai / Chiang Rai (Cierre)", title: "Templo Blanco (Wat Rong Khun · Chiang Rai) o Santuario de Elefantes", transport: "Van privada con A/C a Chiang Rai (~3 h) o traslado a Elephant Nature Park", details: "Último día completo para elegir entre la excursión al famoso Templo Blanco (Wat Rong Khun) y Templo Azul en Chiang Rai, o el santuario ético de elefantes; cierre con compras en Night Bazaar." },
        { day: 22, date: "Vie 6 ago 2027", cityId: "flight", location: "Chiang Mai (CNX) → CDMX (MEX)", title: "Regreso internacional desde Chiang Mai", transport: "Vuelo Open-Jaw CNX → TPE (EVA Air) / ICN (Korean Air) / BKK → MEX", details: "Traslado a CNX (solo 15 min del hotel, súper cómodo). Llegada a CDMX el mismo viernes 6 (vía Pacífico) o sábado 7." }
      ]
    },
    "six-cities-disney": {
      id: "six-cities-disney",
      shortLabel: "Escenario E · 6 Destinos + Disneyland (LAX)",
      badge: "5ª Opción · Base A + 1 Día en Disneyland California",
      headline: "CDMX → Disneyland (LAX, 1 día) → Ho Chi Minh → Siem Reap → Bangkok (3n) → Chiang Mai → Phuket → Kuala Lumpur → CDMX",
      summary: "Modo más económico para incluir 1 día completo en Disneyland California (Anaheim) + los 6 destinos en Asia: como ya bajan en LAX a la ida (24h de colchón natural y cero jet lag), aprovechan el vuelo posicionado económico ($1,050/p en vez de $1,280/p) y el total queda en $6,837 USD — ¡solo +$127 USD sobre el Escenario A sin Disney!",
      citiesCount: "6 Asia + Disneyland LAX",
      flightsSub: "2 boletos vía LAX + 5 vuelos internos",
      extraDestSavingsUsd: 0,
      extraActivityLabel: "Disneyland Park (3 boletos Tier 5 + traslados LAX)",
      extraActivityUsd: 717, // 3 x $199 boletos verano Tier 5 ($597) + $120 UberXL redondo LAX<->Anaheim
      disneyNotes: [
        "¿Por qué sale tan barato? Como ya bajan en Los Ángeles (LAX) para ir a Disneyland, aprovechan automáticamente el vuelo posicionado económico ($260 Volaris/Viva + $790 Philippine Airlines/Air China = $1,050/p), ahorrando $690 USD en vuelos que casi cubren por completo las entradas y hotel de Disney.",
        "Cero jet lag y cero estrés de conexión a la ida: llegan viernes 16 jul noche, duermen 1 noche en Alamo Inn & Suites (9.0/10, 15 min a pie de Disneyland, 2 camas Queen, $165), disfrutan todo el sábado 17 en el parque y abordan el vuelo nocturno LAX → Asia (~23:30) con 24h de margen.",
        "Ajuste en Bangkok: pasa de 4 a 3 noches (-$65 USD) para mantener 19 noches totales (1 en Anaheim + 18 en Asia) y el mismo regreso del 5–6 de agosto.",
        "Incluye 3 boletos oficiales Disneyland verano Tier 5 ($199 × 3 = $597 USD) + $120 USD traslados UberXL LAX↔Anaheim. Requiere visa de EE. UU. vigente y dejar colchón de 6–8h en LAX al regreso."
      ],
      destinations: [
        {
          order: 0,
          id: "lax",
          city: "Anaheim / Disneyland (Escala LAX)",
          country: "EE. UU.",
          airport: "LAX",
          dates: "16 – 17 jul 2027",
          nights: 1,
          excludeFromAsiaMap: true,
          coords: [33.8121, -117.9190],
          hotelCoords: [33.8035, -117.9188],
          weatherNote: "Verano soleado en California (20–29 °C). Cero jet lag al hacerlo a la ida.",
          highlights: ["Disneyland Park (1 día completo)", "Star Wars: Galaxy's Edge", "Desfile y fuegos artificiales nocturnos"],
          hotel: {
            name: "Alamo Inn and Suites - Convention Center",
            zone: "Anaheim (a 15 min caminando de la entrada de Disneyland)",
            rating: 9.0,
            platform: "Booking.com",
            triplePriceNightUsd: 165,
            doublePlusSingleNightUsd: 290,
            roomConfig: "1 Habitación con 2 camas Queen (ideal 3 adultos) + resguardo de maletas el sábado",
            alternative: "Travelodge Inn & Suites on Disneyland Dr (~8.0/10, ~$160 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Alamo+Inn+and+Suites+Anaheim"
          }
        },
        {
          order: 1,
          id: "sgn",
          city: "Ciudad Ho Chi Minh (Saigón)",
          country: "Vietnam",
          airport: "SGN",
          dates: "19 – 22 jul 2027",
          nights: 3,
          coords: [10.7769, 106.7009],
          hotelCoords: [10.7725, 106.6980],
          weatherNote: "Lluvias breves vespertinas (25–32 °C).",
          highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Mercado Ben Thanh", "Distrito 1"],
          hotel: {
            name: "Golden Queen Aparthotel",
            zone: "Distrito 1 (Centro histórico, zona tranquila)",
            rating: 9.6,
            platform: "Booking.com",
            triplePriceNightUsd: 58,
            doublePlusSingleNightUsd: 92,
            roomConfig: "1 Habitación Triple / Familiar amplia",
            alternative: "KOVA Hotel - Bui Vien Central (~8.8/10, ~$45 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Golden+Queen+Aparthotel+Ho+Chi+Minh+City"
          }
        },
        {
          order: 2,
          id: "sai",
          city: "Siem Reap / Angkor Wat",
          country: "Camboya",
          airport: "SAI",
          dates: "22 – 25 jul 2027",
          nights: 3,
          coords: [13.3633, 103.8564],
          hotelCoords: [13.3548, 103.8555],
          weatherNote: "Templos rodeados de selva verde intensa.",
          highlights: ["Amanecer en Angkor Wat", "Angkor Thom y Bayon", "Ta Prohm", "Pub Street"],
          hotel: {
            name: "ibis Styles Siem Reap",
            zone: "Centro (junto a Old Market y Pub Street)",
            rating: 8.8,
            platform: "Booking.com",
            triplePriceNightUsd: 60,
            doublePlusSingleNightUsd: 96,
            roomConfig: "1 Habitación Familiar / Triple moderna con alberca en azotea",
            alternative: "Koulen Central Hotel (~9.3/10, ~$72 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=ibis+Styles+Siem+Reap"
          }
        },
        {
          order: 3,
          id: "bkk",
          city: "Bangkok (Ajustado a 3 noches)",
          country: "Tailandia",
          airport: "DMK / BKK",
          dates: "25 – 28 jul 2027",
          nights: 3,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7365, 100.5625],
          weatherNote: "Ajustado de 4 a 3 noches para ceder el día a Disneyland sin extender fechas.",
          highlights: ["Gran Palacio y Wat Phra Kaew", "Wat Pho y Wat Arun", "Río Chao Phraya", "Chinatown e ICONSIAM"],
          hotel: {
            name: "Tints of Blue Hotel",
            zone: "Sukhumvit Soi 27 (cerca de BTS Asok y MRT Sukhumvit)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 65,
            doublePlusSingleNightUsd: 105,
            roomConfig: "1 Habitación Triple espaciosa en calle tranquila con alberca",
            alternative: "The Cozi Inn Pratunam (~8.3/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Tints+of+Blue+Hotel+Bangkok"
          }
        },
        {
          order: 4,
          id: "cnx",
          city: "Chiang Mai",
          country: "Tailandia",
          airport: "CNX",
          dates: "28 – 31 jul 2027",
          nights: 3,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7877, 98.9931],
          weatherNote: "Más fresco y montañoso (23–31 °C).",
          highlights: ["Templo Blanco (Wat Rong Khun · Chiang Rai)", "Wat Phra That Doi Suthep", "Santuario ético de elefantes", "Ciudad Antigua y Night Bazaar"],
          hotel: {
            name: "POR Thapae Gate",
            zone: "Ciudad Antigua (a pasos de Tha Phae Gate)",
            rating: 9.2,
            platform: "Booking.com",
            triplePriceNightUsd: 70,
            doublePlusSingleNightUsd: 112,
            roomConfig: "1 Habitación Triple con alberca, café, agua y snacks todo el día",
            alternative: "Nine Hotel Chiangmai (~8.6/10, ~$58 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=POR+Thapae+Gate+Chiang+Mai"
          }
        },
        {
          order: 5,
          id: "hkt",
          city: "Phuket",
          country: "Tailandia",
          airport: "HKT",
          dates: "31 jul – 3 ago 2027",
          nights: 3,
          coords: [7.8804, 98.3923],
          hotelCoords: [7.8206, 98.3012],
          weatherNote: "3 noches priorizando Bahía de Phang Nga y Old Town.",
          highlights: ["Playa Kata", "Bahía de Phang Nga", "Phuket Old Town", "Gran Buda"],
          hotel: {
            name: "Alura Boutique",
            zone: "Kata Beach (a 9 min caminando de la playa)",
            rating: 9.5,
            platform: "Booking.com",
            triplePriceNightUsd: 62,
            doublePlusSingleNightUsd: 98,
            roomConfig: "1 Habitación Triple / Familiar moderna y tranquila",
            alternative: "Twelve 8 Boutique House (~8.4/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Alura+Boutique+Kata+Beach+Phuket"
          }
        },
        {
          order: 6,
          id: "kul",
          city: "Kuala Lumpur",
          country: "Malasia",
          airport: "KUL",
          dates: "3 – 6 ago 2027",
          nights: 3,
          coords: [3.1390, 101.6869],
          hotelCoords: [3.1462, 101.7010],
          weatherNote: "Cierre cómodo en agosto con conexión KLIA Ekspres.",
          highlights: ["Torres Petronas y KLCC", "Cuevas de Batu", "Chinatown y Jalan Alor", "Mercado Central"],
          hotel: {
            name: "AnCasa Hotel Kuala Lumpur",
            zone: "Chinatown / acceso a Bukit Bintang y LRT Plaza Rakyat",
            rating: 8.1,
            platform: "Booking.com",
            triplePriceNightUsd: 55,
            doublePlusSingleNightUsd: 88,
            roomConfig: "1 Habitación Triple / Familiar (+ tasa turística ~RM 10/noche)",
            alternative: "Hilton Garden Inn Kuala Lumpur South (~8.2/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=AnCasa+Hotel+Kuala+Lumpur"
          }
        }
      ],
      itinerary: [
        { day: 1, date: "Vie 16 jul 2027", cityId: "lax", location: "CDMX (MEX) → Los Ángeles / Anaheim", title: "Vuelo nocturno a Los Ángeles y llegada a Anaheim", transport: "Vuelo MEX → LAX (~3h 45m) + UberXL a Anaheim (~45 min, ~$60 USD)", details: "Migración con visa de EE. UU. Check-in en Alamo Inn & Suites (1 noche, a 15 min a pie de Disneyland) para dormir bien sin jet lag." },
        { day: 2, date: "Sáb 17 jul 2027", cityId: "lax", location: "Disneyland California → Vuelo a Asia", title: "🎢 Día completo en Disneyland Park + vuelo nocturno a Asia", transport: "Caminata al parque (maletas en resguardo del hotel) → UberXL a LAX (~20:30)", details: "Entrada desde apertura (08:00) en Disneyland Park (boleto 1-Day Tier 5 = $199 USD/p). Al salir (~19:30), recoger maletas en el hotel y tomar vuelo nocturno LAX → TPE/ICN → SGN (~23:30–00:30)." },
        { day: 3, date: "Dom 18 jul 2027", cityId: "flight", location: "En vuelo transpacífico", title: "Cruce de la Línea Internacional de Cambio de Fecha", transport: "Vuelo nocturno LAX → Asia (dormir tras día en Disney)", details: "Tránsito en Taipéi/Seúl/Manila rumbo a Vietnam." },
        { day: 4, date: "Lun 19 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Llegada a Saigón y adaptación", transport: "Grab / taxi oficial aeropuerto SGN → Distrito 1 (~35 min)", details: "Check-in en Golden Queen Aparthotel (3 noches). Paseo tranquilo por Nguyen Hue y cena ligera." },
        { day: 5, date: "Mar 20 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Historia y arquitectura del Distrito 1", transport: "Caminata + Grab económico", details: "Palacio de la Reunificación, Oficina Central de Correos, Museo de Vestigios de la Guerra y Mercado Ben Thanh." },
        { day: 6, date: "Mié 21 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Túneles de Cu Chi (medio día)", transport: "Tour guiado con A/C (08:00–14:30)", details: "Recorrido histórico por la mañana y tarde libre de descanso." },
        { day: 7, date: "Jue 22 jul 2027", cityId: "sai", location: "Ho Chi Minh → Siem Reap (Camboya)", title: "Vuelo directo a Camboya", transport: "Vuelo SGN → SAI (11:30–12:45, 1h 15m) + taxi a centro (~50 min)", details: "Check-in en ibis Styles Siem Reap (3 noches). Alberca y caminata por Pub Street / Old Market." },
        { day: 8, date: "Vie 23 jul 2027", cityId: "sai", location: "Siem Reap / Angkor Wat (Camboya)", title: "Circuito Corto: Angkor Wat, Bayon y Ta Prohm", transport: "Auto privado con A/C para 3 adultos", details: "Amanecer en Angkor Wat, pausa al mediodía en el hotel y por la tarde Bayon y Ta Prohm." },
        { day: 9, date: "Sáb 24 jul 2027", cityId: "sai", location: "Siem Reap / Angkor Wat (Camboya)", title: "Circuito Largo y Banteay Srei", transport: "Auto privado con A/C", details: "Templo rosado Banteay Srei y Preah Khan; tarde de descanso o masaje jemer." },
        { day: 10, date: "Dom 25 jul 2027", cityId: "bkk", location: "Siem Reap → Bangkok (Tailandia)", title: "Vuelo a Bangkok (3 noches · entrada única)", transport: "Vuelo Thai AirAsia SAI → DMK (10:45–11:55) + Grab a Sukhumvit", details: "Migración con Thai e-Visa entrada única + TDAC. Check-in en Tints of Blue Hotel (3 noches, ajustado por Disneyland). Tarde en Terminal 21 / Chinatown." },
        { day: 11, date: "Lun 26 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Bangkok Histórico y Río Chao Phraya", transport: "BTS + barco Chao Phraya Express", details: "Gran Palacio, Wat Phra Kaew, Wat Pho (Buda Reclinado) y ferry a Wat Arun." },
        { day: 12, date: "Mar 27 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Ayutthaya (o Mercado del Tren) e ICONSIAM", transport: "Excursión medio día + ferry por el río", details: "Visita matutina a Ayutthaya o Casa de Jim Thompson; tarde con aire acondicionado en ICONSIAM." },
        { day: 13, date: "Mié 28 jul 2027", cityId: "cnx", location: "Bangkok → Chiang Mai (Tailandia)", title: "Vuelo al norte y Ciudad Antigua", transport: "Vuelo doméstico DMK → CNX (09:30–10:45) + Grab (15 min)", details: "Check-in en POR Thapae Gate (3 noches). Templos de la Ciudad Antigua y cena de Khao Soi." },
        { day: 14, date: "Jue 29 jul 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Templo Doi Suthep y barrio Nimman", transport: "Auto privado / Grab (~40 min)", details: "Subida en funicular/elevador a Doi Suthep y tarde en Nimman o Night Bazaar." },
        { day: 15, date: "Vie 30 jul 2027", cityId: "cnx", location: "Chiang Mai / Chiang Rai (Tailandia)", title: "Templo Blanco (Wat Rong Khun · Chiang Rai) o Santuario de Elefantes", transport: "Van privada con A/C a Chiang Rai (~3 h) o traslado a Elephant Nature Park", details: "Excursión de día completo al icónico Templo Blanco (Wat Rong Khun) y Templo Azul en Chiang Rai, o experiencia ética de elefantes en las montañas verdes." },
        { day: 16, date: "Sáb 31 jul 2027", cityId: "hkt", location: "Chiang Mai → Phuket (Tailandia)", title: "Vuelo directo al sur y Kata Beach", transport: "Vuelo directo CNX → HKT (10:15–12:20) + traslado a Kata", details: "Check-in en Alura Boutique (3 noches). Tarde de descanso en Kata Beach." },
        { day: 17, date: "Dom 1 ago 2027", cityId: "hkt", location: "Phuket (Tailandia)", title: "Bahía de Phang Nga y Mercado Dominical", transport: "Excursión en barco en aguas protegidas", details: "Navegación por Bahía de Phang Nga y Mercado Dominical de Phuket Old Town." },
        { day: 18, date: "Lun 2 ago 2027", cityId: "hkt", location: "Phuket (Tailandia)", title: "Phuket Old Town, miradores y playa", transport: "Grab / taxi por horas", details: "Thalang Road, Wat Chalong, miradores y última tarde de playa." },
        { day: 19, date: "Mar 3 ago 2027", cityId: "kul", location: "Phuket → Kuala Lumpur (Malasia)", title: "Vuelo a Malasia y llegada al centro", transport: "Vuelo AirAsia HKT → KUL (11:00–13:35) + KLIA Ekspres o Grab", details: "Entrada libre de visa con MDAC. Check-in en AnCasa Hotel Kuala Lumpur (3 noches). Cena en Jalan Alor." },
        { day: 20, date: "Mié 4 ago 2027", cityId: "kul", location: "Kuala Lumpur (Malasia)", title: "Cuevas de Batu y Torres Petronas", transport: "Grab / tren KTM (~25 min)", details: "Cuevas de Batu por la mañana, KLCC Park y Torres Petronas." },
        { day: 21, date: "Jue 5 ago 2027", cityId: "kul", location: "Kuala Lumpur (Malasia)", title: "Mercado Central, Plaza Merdeka y compras", transport: "LRT / caminata", details: "Recorrido cultural y compras finales en Bukit Bintang / Mercado Central." },
        { day: 22, date: "Vie 6 ago 2027", cityId: "flight", location: "Kuala Lumpur (KUL) → LAX → CDMX (MEX)", title: "Vuelo de regreso a Ciudad de México", transport: "Vuelo internacional KUL → Asia → LAX → MEX", details: "Llegada a CDMX el mismo viernes 6 de agosto por la diferencia horaria." }
      ]
    },
    "budget-6500-no-us": {
      id: "budget-6500-no-us",
      shortLabel: "Escenario F · Meta $6,500 USD (Sin Visa EE. UU.)",
      badge: "6ª Opción · Presupuesto Tope $6,500 USD · Sin Visa EE. UU.",
      headline: "CDMX → [Estambul Gratis] → Ho Chi Minh (4n) → Bangkok (5n) → Chiang Mai (4n) → Phuket (3n) → Kuala Lumpur (3n) → CDMX",
      summary: "Diseñado a la medida para NO pasar por EE. UU. (ahorra $555 USD de visas americanas) y quedar por debajo de $6,500 USD totales ($6,306 USD con maleta de 20 kg incluida = $194 USD de colchón). Combina Turkish Airlines vía Estambul (+Touristanbul gratis), 5 destinos sin Camboya y hoteles verificados ≥ 8.1/10 en habitación triple.",
      citiesCount: "5 Ciudades · 3 Países",
      flightsSub: "Turkish vía Estambul + 4 vuelos internos",
      extraDestSavingsUsd: 316,
      budgetNotes: [
        "Cero Visa de EE. UU. ($0 USD): vuela con Turkish Airlines vía Estambul (e-Visa Turquía GRATIS $0 USD + Touristanbul gratis de ciudad sin pagar hotel). Ahorra $555 USD inmediatos.",
        "Cumple el tope de $6,500 USD con $194 USD de colchón ($6,306 USD total / $2,102 USD por persona) ya incluyendo equipaje documentado de 20 kg en todos los vuelos internos.",
        "Hoteles verificados inteligentes (8.1 a 8.8/10 en Booking.com): 19 noches en 1 habitación triple por $993 USD totales ($52 USD/noche promedio) usando las alternativas mejor valuadas de cada ciudad.",
        "Ruta optimizada de 5 destinos (sin Camboya): reemplaza los 2 vuelos más caros por 1 vuelo directo SGN→DMK, elimina e-Visa de Camboya ($108) y suma días relajados (Delta del Mekong, Chatuchak y Doi Inthanon)."
      ],
      destinations: [
        {
          order: 1,
          id: "sgn",
          city: "Ciudad Ho Chi Minh (Saigón)",
          country: "Vietnam",
          airport: "SGN",
          dates: "18 – 22 jul 2027",
          nights: 4,
          coords: [10.7769, 106.7009],
          hotelCoords: [10.7678, 106.6939],
          weatherNote: "4 noches permiten visitar Distrito 1, Túneles de Cu Chi y Delta del Mekong.",
          highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Delta del Mekong", "Mercado Ben Thanh"],
          hotel: {
            name: "KOVA Hotel - Bui Vien Central",
            zone: "Distrito 1 (céntrico, a pasos de cafés y restaurantes)",
            rating: 8.8,
            platform: "Booking.com",
            triplePriceNightUsd: 45,
            doublePlusSingleNightUsd: 74,
            roomConfig: "1 Habitación Triple funcional con terraza",
            alternative: "Golden Queen Aparthotel (~9.6/10, ~$58 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=KOVA+Hotel+Bui+Vien+Central+Ho+Chi+Minh"
          }
        },
        {
          order: 2,
          id: "bkk",
          city: "Bangkok",
          country: "Tailandia",
          airport: "DMK / BKK",
          dates: "22 – 27 jul 2027",
          nights: 5,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7516, 100.5415],
          weatherNote: "5 noches relajadas: templos, Ayutthaya, Chatuchak y Mercado del Tren.",
          highlights: ["Gran Palacio, Wat Pho y Wat Arun", "Ayutthaya", "Mercado Chatuchak", "Mercado del Tren Maeklong"],
          hotel: {
            name: "The Cozi Inn Hotel Pratunam",
            zone: "Pratunam (cerca de Airport Rail Link y mercados)",
            rating: 8.3,
            platform: "Booking.com",
            triplePriceNightUsd: 52,
            doublePlusSingleNightUsd: 86,
            roomConfig: "1 Habitación Triple / Familiar práctica en zona céntrica",
            alternative: "Tints of Blue Hotel (~8.6/10, ~$65 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=The+Cozi+Inn+Hotel+Pratunam+Bangkok"
          }
        },
        {
          order: 3,
          id: "cnx",
          city: "Chiang Mai",
          country: "Tailandia",
          airport: "CNX",
          dates: "27 – 31 jul 2027",
          nights: 4,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7852, 98.9865],
          weatherNote: "4 noches en el norte fresco (23–31 °C) con Templo Blanco (Chiang Rai), Doi Suthep y elefantes.",
          highlights: ["Templo Blanco (Wat Rong Khun · Chiang Rai)", "Wat Phra That Doi Suthep", "Santuario ético de elefantes", "Ciudad Antigua y Night Bazaar"],
          hotel: {
            name: "Nine Hotel Chiangmai",
            zone: "Ciudad Antigua (excelente acceso a templos y mercados)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 58,
            doublePlusSingleNightUsd: 94,
            roomConfig: "1 Habitación Triple boutique con alberca exterior",
            alternative: "POR Thapae Gate (~9.2/10, ~$70 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Nine+Hotel+Chiangmai"
          }
        },
        {
          order: 4,
          id: "hkt",
          city: "Phuket",
          country: "Tailandia",
          airport: "HKT",
          dates: "31 jul – 3 ago 2027",
          nights: 3,
          coords: [7.8804, 98.3923],
          hotelCoords: [7.8845, 98.3892],
          weatherNote: "Estancia en Phuket Old Town (ideal en época de monzón + excursión Bahía de Phang Nga).",
          highlights: ["Phuket Old Town (arquitectura sino-portuguesa)", "Bahía de Phang Nga", "Mercado Dominical", "Playa Kata / miradores"],
          hotel: {
            name: "Twelve 8 Boutique House",
            zone: "Phuket Old Town (junto a Thalang Road y restaurantes locales)",
            rating: 8.4,
            platform: "Booking.com",
            triplePriceNightUsd: 52,
            doublePlusSingleNightUsd: 84,
            roomConfig: "1 Habitación Triple / Familiar acogedora en zona histórica",
            alternative: "Alura Boutique Kata Beach (~9.5/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Twelve+8+Boutique+House+Phuket"
          }
        },
        {
          order: 5,
          id: "kul",
          city: "Kuala Lumpur",
          country: "Malasia",
          airport: "KUL",
          dates: "3 – 6 ago 2027",
          nights: 3,
          coords: [3.1390, 101.6869],
          hotelCoords: [3.1462, 101.7010],
          weatherNote: "Cierre cómodo en agosto con entrada libre de visa y conexión KLIA Ekspres.",
          highlights: ["Torres Petronas y KLCC", "Cuevas de Batu", "Chinatown y Jalan Alor", "Mercado Central"],
          hotel: {
            name: "AnCasa Hotel Kuala Lumpur",
            zone: "Chinatown / acceso a Bukit Bintang y LRT Plaza Rakyat",
            rating: 8.1,
            platform: "Booking.com",
            triplePriceNightUsd: 55,
            doublePlusSingleNightUsd: 88,
            roomConfig: "1 Habitación Triple / Familiar (+ tasa turística ~RM 10/noche)",
            alternative: "Hilton Garden Inn Kuala Lumpur South (~8.2/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=AnCasa+Hotel+Kuala+Lumpur"
          }
        }
      ]
    },
    "six-cities-no-us-smart-bag": {
      id: "six-cities-no-us-smart-bag",
      shortLabel: "Escenario G · 6 Destinos Sin Visa USA (Equipaje Compras)",
      badge: "7ª Opción · 6 Destinos · Sin Visa EE. UU. · 2 Maletas 20 kg desde Tailandia",
      headline: "CDMX → [Estambul Gratis] → Ho Chi Minh → Siem Reap → Bangkok (Compras Pratunam) → Chiang Mai → Phuket → Kuala Lumpur → CDMX",
      summary: "Basado en el Escenario F (sin visa de EE. UU. con Turkish Airlines + hoteles verificados 8.1–9.4/10) pero conservando los 6 destinos originales y aplicando equipaje inteligente: ligeros a la ida (~7–10 kg) y 2 maletas compartidas de 20 kg a partir de Bangkok para traer ropa de Tailandia ($6,689 USD totales, -$576 USD vs Escenario A vía EE. UU.).",
      citiesCount: "6 Ciudades · 4 Países",
      flightsSub: "Turkish vía IST + 5 internos (2 maletas 20 kg post-BKK)",
      extraDestSavingsUsd: 0,
      smartBagTotalUsd: 1264, // SGN->SAI ($345) + SAI->DMK ($285, carry-on) + DMK->CNX ($135+$40) + CNX->HKT ($195+$40) + HKT->KUL ($180+$44)
      smartBagNotes: [
        "Cero Visa de EE. UU. ($0 USD): vuela con Turkish Airlines vía Estambul (+Touristanbul gratis y equipaje documentado de 23–30 kg ya incluido en el vuelo internacional de regreso).",
        "Equipaje estratégico para compras en Tailandia: en los primeros tramos (SGN→SAI y SAI→DMK) viajan ligeros con equipaje de mano (sin pagar maleta en AirAsia), y desde Bangkok (DMK→CNX→HKT→KUL) agregan 2 maletas compartidas de 20 kg entre los 3 adultos ($124 USD totales en vez de $252 USD → ahorran $128 USD).",
        "Hotel en Bangkok ideal para compras de ropa: The Cozi Inn Pratunam (8.3/10, $52/n) está a pasos de Platinum Fashion Mall y Pratunam Market (ropa de excelente precio).",
        "Tip práctico sobre maleta de 10 kg en AirAsia: el carry-on gratuito estándar es de 7 kg; si sus maletas de ida pesan 10 kg, conviene comprar 1 sola maleta compartida de 20 kg en SAI→DMK (+$22 USD) para evitar cargos en puerta."
      ],
      internalFlights: [
        {
          id: "g-leg-1",
          order: 1,
          from: "Ciudad Ho Chi Minh (SGN)",
          to: "Siem Reap (SAI)",
          date: "Mié 21 jul 2027",
          airlines: "Cambodia Angkor Air / Vietnam Airlines",
          duration: "1h 15m (Directo)",
          suggestedTime: "11:30 – 12:45",
          basePriceUsd: 115,
          baggage20kgUsd: 0,
          groupBagTotalUsd: 0,
          notes: "Ida ligera (~7–10 kg); aerolínea tradicional ya incluye equipaje."
        },
        {
          id: "g-leg-2",
          order: 2,
          from: "Siem Reap (SAI)",
          to: "Bangkok Don Mueang (DMK)",
          date: "Sáb 24 jul 2027",
          airlines: "Thai AirAsia",
          duration: "1h 10m (Directo)",
          suggestedTime: "10:45 – 11:55",
          basePriceUsd: 95,
          baggage20kgUsd: 0,
          groupBagTotalUsd: 0,
          notes: "Sin documentar (solo cabina; ojo: límite AirAsia 7 kg, o +$22 USD por 1 maleta compartida). Entrada única a Tailandia."
        },
        {
          id: "g-leg-3",
          order: 3,
          from: "Bangkok (DMK/BKK)",
          to: "Chiang Mai (CNX)",
          date: "Mié 28 jul 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "1h 15m (Directo)",
          suggestedTime: "09:30 – 10:45",
          basePriceUsd: 45,
          baggage20kgUsd: 13.33,
          groupBagTotalUsd: 40,
          notes: "Tras compras de ropa en Pratunam: incluye 2 maletas compartidas de 20 kg ($20 × 2 = $40 USD para el grupo)."
        },
        {
          id: "g-leg-4",
          order: 4,
          from: "Chiang Mai (CNX)",
          to: "Phuket (HKT)",
          date: "Sáb 31 jul 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "2h 05m (Directo)",
          suggestedTime: "10:15 – 12:20",
          basePriceUsd: 65,
          baggage20kgUsd: 13.33,
          groupBagTotalUsd: 40,
          notes: "Directo norte–sur con 2 maletas compartidas de 20 kg ($20 × 2 = $40 USD para el grupo)."
        },
        {
          id: "g-leg-5",
          order: 5,
          from: "Phuket (HKT)",
          to: "Kuala Lumpur (KUL)",
          date: "Mar 3 ago 2027",
          airlines: "AirAsia / Batik Air",
          duration: "1h 35m (Directo)",
          suggestedTime: "11:00 – 13:35 (+1h huso)",
          basePriceUsd: 60,
          baggage20kgUsd: 14.67,
          groupBagTotalUsd: 44,
          notes: "Con 2 maletas compartidas de 20 kg ($22 × 2 = $44 USD). Luego Turkish Airlines KUL→MEX ya incluye 23–30 kg c/u."
        }
      ],
      destinations: [
        {
          order: 1,
          id: "sgn",
          city: "Ciudad Ho Chi Minh (Saigón)",
          country: "Vietnam",
          airport: "SGN",
          dates: "18 – 21 jul 2027",
          nights: 3,
          coords: [10.7769, 106.7009],
          hotelCoords: [10.7678, 106.6939],
          weatherNote: "Lluvias breves vespertinas (25–32 °C).",
          highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Mercado Ben Thanh", "Distrito 1"],
          hotel: {
            name: "KOVA Hotel - Bui Vien Central",
            zone: "Distrito 1 (céntrico, a pasos de cafés y restaurantes)",
            rating: 8.8,
            platform: "Booking.com",
            triplePriceNightUsd: 45,
            doublePlusSingleNightUsd: 74,
            roomConfig: "1 Habitación Triple funcional con terraza",
            alternative: "Golden Queen Aparthotel (~9.6/10, ~$58 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=KOVA+Hotel+Bui+Vien+Central+Ho+Chi+Minh"
          }
        },
        {
          order: 2,
          id: "sai",
          city: "Siem Reap / Angkor Wat",
          country: "Camboya",
          airport: "SAI",
          dates: "21 – 24 jul 2027",
          nights: 3,
          coords: [13.3633, 103.8564],
          hotelCoords: [13.3568, 103.8612],
          weatherNote: "Templos rodeados de selva verde intensa.",
          highlights: ["Amanecer en Angkor Wat", "Angkor Thom y Bayon", "Ta Prohm", "Pub Street y Old Market"],
          hotel: {
            name: "Lub d Siem Reap (Hab. Privada)",
            zone: "Wat Bo (a pasos cruzando el río de Pub Street, zona tranquila)",
            rating: 9.4,
            platform: "Booking.com",
            triplePriceNightUsd: 48,
            doublePlusSingleNightUsd: 78,
            roomConfig: "1 Habitación Privada Familiar/Triple con alberca moderna",
            alternative: "ibis Styles Siem Reap (~8.8/10, ~$60 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Lub+d+Siem+Reap"
          }
        },
        {
          order: 3,
          id: "bkk",
          city: "Bangkok (Compras Pratunam)",
          country: "Tailandia",
          airport: "DMK / BKK",
          dates: "24 – 28 jul 2027",
          nights: 4,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7516, 100.5415],
          weatherNote: "Ubicación ideal junto a Platinum Fashion Mall y Pratunam Market para comprar ropa.",
          highlights: ["Gran Palacio, Wat Pho y Wat Arun", "Compras de ropa en Pratunam / Platinum Mall", "Ayutthaya", "Chinatown"],
          hotel: {
            name: "The Cozi Inn Hotel Pratunam",
            zone: "Pratunam (a pasos de Platinum Fashion Mall y Pratunam Market)",
            rating: 8.3,
            platform: "Booking.com",
            triplePriceNightUsd: 52,
            doublePlusSingleNightUsd: 86,
            roomConfig: "1 Habitación Triple / Familiar práctica en corazón comercial",
            alternative: "Tints of Blue Hotel (~8.6/10, ~$65 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=The+Cozi+Inn+Hotel+Pratunam+Bangkok"
          }
        },
        {
          order: 4,
          id: "cnx",
          city: "Chiang Mai",
          country: "Tailandia",
          airport: "CNX",
          dates: "28 – 31 jul 2027",
          nights: 3,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7852, 98.9865],
          weatherNote: "Más fresco (23–31 °C) con opción al Templo Blanco (Chiang Rai) y compras en Night Bazaar.",
          highlights: ["Templo Blanco (Wat Rong Khun · Chiang Rai)", "Wat Phra That Doi Suthep", "Santuario ético de elefantes", "Ciudad Antigua y Night Bazaar"],
          hotel: {
            name: "Nine Hotel Chiangmai",
            zone: "Ciudad Antigua (excelente acceso a templos y mercados)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 58,
            doublePlusSingleNightUsd: 94,
            roomConfig: "1 Habitación Triple boutique con alberca exterior",
            alternative: "POR Thapae Gate (~9.2/10, ~$70 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Nine+Hotel+Chiangmai"
          }
        },
        {
          order: 5,
          id: "hkt",
          city: "Phuket",
          country: "Tailandia",
          airport: "HKT",
          dates: "31 jul – 3 ago 2027",
          nights: 3,
          coords: [7.8804, 98.3923],
          hotelCoords: [7.8845, 98.3892],
          weatherNote: "Estancia en Phuket Old Town + Bahía de Phang Nga (aguas protegidas).",
          highlights: ["Phuket Old Town", "Bahía de Phang Nga", "Mercado Dominical", "Playa Kata / miradores"],
          hotel: {
            name: "Twelve 8 Boutique House",
            zone: "Phuket Old Town (junto a Thalang Road y restaurantes locales)",
            rating: 8.4,
            platform: "Booking.com",
            triplePriceNightUsd: 52,
            doublePlusSingleNightUsd: 84,
            roomConfig: "1 Habitación Triple / Familiar acogedora en zona histórica",
            alternative: "Alura Boutique Kata Beach (~9.5/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Twelve+8+Boutique+House+Phuket"
          }
        },
        {
          order: 6,
          id: "kul",
          city: "Kuala Lumpur",
          country: "Malasia",
          airport: "KUL",
          dates: "3 – 6 ago 2027",
          nights: 3,
          coords: [3.1390, 101.6869],
          hotelCoords: [3.1462, 101.7010],
          weatherNote: "Cierre cómodo antes del vuelo de regreso con Turkish Airlines (equipaje 23–30 kg incluido).",
          highlights: ["Torres Petronas y KLCC", "Cuevas de Batu", "Chinatown y Jalan Alor", "Mercado Central"],
          hotel: {
            name: "AnCasa Hotel Kuala Lumpur",
            zone: "Chinatown / acceso a Bukit Bintang y LRT Plaza Rakyat",
            rating: 8.1,
            platform: "Booking.com",
            triplePriceNightUsd: 55,
            doublePlusSingleNightUsd: 88,
            roomConfig: "1 Habitación Triple / Familiar (+ tasa turística ~RM 10/noche)",
            alternative: "Hilton Garden Inn Kuala Lumpur South (~8.2/10, ~$62 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=AnCasa+Hotel+Kuala+Lumpur"
          }
        }
      ]
    },
    "antigravity-signature": {
      id: "antigravity-signature",
      shortLabel: "Escenario H · Propuesta de Autor Antigravity ✨",
      badge: "✨ Diseño de Autor · 4 Joyas · Ritmo Familiar · Sin Visa EE. UU.",
      headline: "CDMX → [Estambul Gratis] → Bangkok (4n) → Koh Samui (5n · Mar Primero) → Chiang Mai (6n · Tatuaje Seguro) → Singapur (4n) → CDMX",
      summary: "Propuesta de autor pensada para el clima real de julio–agosto, comodidad familiar y tatuaje en Chiang Mai: primero disfrutan el mar seco de Koh Samui, después vuelan a Chiang Mai (6 noches) para tatuarse sin riesgo de infección marina, y cierran en Singapur (ciudad limpia y climatizada). Solo 3 vuelos internos y 1 SOLA visa en todo el viaje ($120 USD · $0 EE. UU.).",
      citiesCount: "4 Joyas · 2 Países (+Estambul)",
      flightsSub: "Turkish vía IST + solo 3 vuelos internos",
      extraDestSavingsUsd: 0,
      signatureNotes: [
        "Orden pensado para el tatuaje en Chiang Mai: primero 5 noches de mar turquesa en Koh Samui (temporada seca en julio–agosto), DESPUÉS 6 noches en Chiang Mai para tatuarse sin riesgo de infección en agua de mar, y cierre limpio/climatizado en Singapur.",
        "1 SOLA VISA en todo el viaje ($120 USD total = $40 × 3 Tailandia). Singapur es libre de visa para mexicanos, Turquía e-Visa es GRATIS ($0) y NO requiere visa de EE. UU. (ahorra $856 USD).",
        "Chiang Mai como corazón del viaje (6 noches): Santuario Ético de Elefantes, Clase de Cocina Orgánica en granja, Templo Blanco (Chiang Rai), Doi Suthep en funicular, Jazz en vivo y estudio de tatuaje de confianza.",
        "Solo 3 vuelos internos en 19 noches (incluye 2 accesos gratis a salas VIP boutique de Bangkok Airways) + cierre en Jewel Changi Singapur."
      ],
      showcaseCards: [
        {
          city: "1. Bangkok · Tradición y Río Dorado",
          nights: "4 Noches (18–22 jul)",
          image: "assets/h-bangkok.jpg",
          tagline: "Crucero nocturno frente a Wat Arun iluminado y templos reales sin prisa",
          forAges: "Ideal para los 3: paseos en barco con brisa, Casa de Jim Thompson, Gran Palacio por la mañana y tardes climatizadas en ICONSIAM.",
          experiences: [
            "Crucero con cena tailandesa por el río Chao Phraya frente a Wat Arun iluminado.",
            "Gran Palacio, Wat Phra Kaew y Buda Reclinado (Wat Pho) con ritmo matutino.",
            "Excursión cómoda a las ruinas Patrimonio UNESCO de Ayutthaya."
          ],
          videos: [
            { label: "▶ Video en español: Qué ver en Bangkok y Wat Arun", url: "https://www.youtube.com/results?search_query=que+ver+en+Bangkok+Tailandia+Wat+Arun+guia+de+viaje+en+español" },
            { label: "▶ Video en español: Comida callejera e ICONSIAM Bangkok", url: "https://www.youtube.com/results?search_query=Bangkok+ICONSIAM+mercado+flotante+comida+en+español" }
          ]
        },
        {
          city: "2. Koh Samui · Playa Seca (Primero el Mar)",
          nights: "5 Noches (22–27 jul)",
          image: "assets/h-kohsamui.jpg",
          tagline: "Sol de verano garantizado en el Golfo de Tailandia + Parque Marino Ang Thong",
          forAges: "Disfrutan mar calmo, snorkel y alberca ANTES del tatuaje en Chiang Mai. Fisherman's Village (Bophut) ofrece cenas frente al mar en ambiente familiar elegante.",
          experiences: [
            "Excursión en barco cómodo al Parque Nacional Marino Ang Thong (42 islas y laguna esmeralda).",
            "Atardeceres y cenas frente al mar en el malecón peatonal de Fisherman's Village.",
            "Vuelos directos con Bangkok Airways (incluye 20 kg y sala VIP boutique con snacks gratis)."
          ],
          videos: [
            { label: "▶ Video en español: Qué ver en Koh Samui y Fisherman's Village", url: "https://www.youtube.com/results?search_query=que+ver+en+Koh+Samui+Tailandia+guia+de+viaje+en+español" },
            { label: "▶ Video en español: Excursión Parque Marino Ang Thong", url: "https://www.youtube.com/results?search_query=Parque+Nacional+Marino+Ang+Thong+Koh+Samui+en+español" }
          ]
        },
        {
          city: "3. Chiang Mai · Corazón del Viaje y Tatuaje",
          nights: "6 Noches (27 jul – 2 ago)",
          image: "assets/h-chiangmai.jpg",
          tagline: "Montañas verdes, elefantes éticos, cocina orgánica y tatuaje sin riesgo marino",
          forAges: "Después de la playa: cultura, naturaleza y tatuaje en Chiang Mai con cero exposición al mar + cafés, mercados nocturnos y spa.",
          experiences: [
            "Santuario Ético de Elefantes (Elephant Nature Park) y Clase de cocina en granja orgánica.",
            "Día al espectacular Templo Blanco (Wat Rong Khun) en Chiang Rai + Doi Suthep en funicular.",
            "Cita de tatuaje hacia el cierre de Chiang Mai (ambiente limpio y sin playa después)."
          ],
          videos: [
            { label: "▶ Video en español: Qué ver en Chiang Mai, Doi Suthep y Elefantes", url: "https://www.youtube.com/results?search_query=que+ver+en+Chiang+Mai+Tailandia+santuario+elefantes+en+español" },
            { label: "▶ Video en español: Templo Blanco de Chiang Rai", url: "https://www.youtube.com/results?search_query=Templo+Blanco+Chiang+Rai+Tailandia+guia+en+español" }
          ]
        },
        {
          city: "4. Singapur · Cierre Futurista y Jardines de Luz",
          nights: "4 Noches (2–6 ago)",
          image: "assets/h-singapore.jpg",
          tagline: "Gardens by the Bay, gastronomía Michelin accesible y Jewel Changi",
          forAges: "Ciudad ultra limpia, sombreada y climatizada: entorno perfecto para cuidar el tatuaje recién hecho mientras disfrutan maravillas futuristas.",
          experiences: [
            "Gardens by the Bay (Cloud Forest + espectáculo gratuito de luces Garden Rhapsody bajo los Supertrees).",
            "Marina Bay Sands, show nocturno Spectra y cena en Hawker Centres con estrella Michelin ($4–$6 USD).",
            "Cierre épico en Jewel Changi Airport (cascada interior Rain Vortex de 40 m) antes del vuelo directo."
          ],
          videos: [
            { label: "▶ Video en español: Qué ver en Singapur y Gardens by the Bay", url: "https://www.youtube.com/results?search_query=que+ver+en+Singapur+Gardens+by+the+Bay+guia+en+español" },
            { label: "▶ Video en español: Aeropuerto Jewel Changi y cascada", url: "https://www.youtube.com/results?search_query=Aeropuerto+Jewel+Changi+Singapur+cascada+en+español" }
          ]
        }
      ],
      internalFlights: [
        {
          id: "h-leg-1",
          order: 1,
          from: "Bangkok (BKK)",
          to: "Koh Samui (USM)",
          date: "Jue 22 jul 2027",
          airlines: "Bangkok Airways (Full-Service)",
          duration: "1h 05m (Directo)",
          suggestedTime: "10:00 – 11:05",
          basePriceUsd: 175,
          baggage20kgUsd: 0,
          notes: "Primero la playa (antes del tatuaje). Incluye 20 kg, comida a bordo y sala VIP boutique gratis."
        },
        {
          id: "h-leg-2",
          order: 2,
          from: "Koh Samui (USM)",
          to: "Chiang Mai (CNX)",
          date: "Mar 27 jul 2027",
          airlines: "Bangkok Airways (Full-Service)",
          duration: "1h 45m (Directo)",
          suggestedTime: "11:15 – 13:00",
          basePriceUsd: 198,
          baggage20kgUsd: 0,
          notes: "Directo del mar a Chiang Mai (para tatuarse sin riesgo marino). Incluye 20 kg y sala VIP gratis."
        },
        {
          id: "h-leg-3",
          order: 3,
          from: "Chiang Mai (CNX)",
          to: "Singapur (SIN)",
          date: "Lun 2 ago 2027",
          airlines: "Scoot (Grupo Singapore Airlines)",
          duration: "3h 05m (Directo)",
          suggestedTime: "11:45 – 15:50 (+1h huso)",
          basePriceUsd: 125,
          baggage20kgUsd: 25,
          notes: "Vuelo directo a Changi (SIN). Singapur es libre de visa para mexicanos (solo SG Arrival Card gratis)."
        }
      ],
      destinations: [
        {
          order: 1,
          id: "bkk",
          city: "Bangkok",
          country: "Tailandia",
          airport: "BKK / DMK",
          dates: "18 – 22 jul 2027",
          nights: 4,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7365, 100.5625],
          weatherNote: "Entrada única a Tailandia; 4 noches para templos, crucero nocturno y Ayutthaya.",
          highlights: ["Crucero nocturno Wat Arun", "Gran Palacio y Wat Pho", "Ayutthaya", "ICONSIAM"],
          hotel: {
            name: "Tints of Blue Hotel",
            zone: "Sukhumvit Soi 27 (calle tranquila cerca de BTS Asok y MRT)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 65,
            doublePlusSingleNightUsd: 105,
            roomConfig: "1 Habitación Triple espaciosa con alberca en azotea",
            alternative: "The Cozi Inn Pratunam (~8.3/10, ~$52 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Tints+of+Blue+Hotel+Bangkok"
          }
        },
        {
          order: 2,
          id: "usm",
          city: "Koh Samui (Playa Seca Primero)",
          country: "Tailandia",
          airport: "USM",
          dates: "22 – 27 jul 2027",
          nights: 5,
          coords: [9.5120, 100.0136],
          hotelCoords: [9.5597, 100.0315],
          weatherNote: "Temporada seca y sol radiante en julio–agosto; playa disfrutada ANTES del tatuaje.",
          highlights: ["Parque Nacional Marino Ang Thong", "Fisherman's Village (Bophut)", "Playa de mar calmo", "Big Buddha y spa frente al mar"],
          hotel: {
            name: "Maya Resort Samui",
            zone: "Fisherman's Village, Bophut (ambiente familiar chic a pasos de la playa)",
            rating: 8.5,
            platform: "Booking.com",
            triplePriceNightUsd: 88,
            doublePlusSingleNightUsd: 140,
            roomConfig: "1 Habitación Familiar / Triple boutique con alberca tropical",
            alternative: "Riviera Beach Hotel Bophut (~8.4/10, ~$85 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Maya+Resort+Samui+Bophut"
          }
        },
        {
          order: 3,
          id: "cnx",
          city: "Chiang Mai (Post-Mar y Tatuaje)",
          country: "Tailandia",
          airport: "CNX",
          dates: "27 jul – 2 ago 2027",
          nights: 6,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7877, 98.9931],
          weatherNote: "6 noches frescas después de la playa (cero riesgo de infección marina para el tatuaje).",
          highlights: ["Santuario Ético de Elefantes", "Clase de Cocina en Granja Orgánica", "Templo Blanco (Chiang Rai)", "Tatuaje en Chiang Mai + Jazz en vivo"],
          hotel: {
            name: "POR Thapae Gate",
            zone: "Ciudad Antigua (a pasos de Tha Phae Gate y Sunday Walking Street)",
            rating: 9.2,
            platform: "Booking.com",
            triplePriceNightUsd: 70,
            doublePlusSingleNightUsd: 112,
            roomConfig: "1 Habitación Triple con alberca, café, agua y snacks todo el día",
            alternative: "Nine Hotel Chiangmai (~8.6/10, ~$58 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=POR+Thapae+Gate+Chiang+Mai"
          }
        },
        {
          order: 4,
          id: "sin",
          city: "Singapur (Cierre Futurista)",
          country: "Singapur",
          airport: "SIN",
          dates: "2 – 6 ago 2027",
          nights: 4,
          coords: [1.3521, 103.8198],
          hotelCoords: [1.2838, 103.8443],
          weatherNote: "Ciudad jardín limpia y climatizada; ideal para cuidar el tatuaje recién hecho.",
          highlights: ["Gardens by the Bay (Cloud Forest & Supertrees)", "Marina Bay Sands & show Spectra", "Hawker Centres Michelin ($4 USD)", "Jewel Changi Rain Vortex"],
          hotel: {
            name: "Hotel 1900 Chinatown",
            zone: "Chinatown (Mosque St, a pasos del MRT y Maxwell Food Centre)",
            rating: 8.2,
            platform: "Booking.com",
            triplePriceNightUsd: 115,
            doublePlusSingleNightUsd: 185,
            roomConfig: "1 Habitación Triple / Familiar en edificio histórico renovado con A/C",
            alternative: "ST Signature Bugis Middle (~8.3/10, ~$125 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Hotel+1900+Chinatown+Singapore"
          }
        }
      ],
      visas: [
        {
          country: "Tailandia",
          requirement: "Única Visa Necesaria (Entrada Única)",
          costUsd: 40,
          validity: "Visa Turista TR (entrada única). Cubre Bangkok, Chiang Mai y Koh Samui.",
          extraForm: "Thailand Digital Arrival Card (TDAC) 3 días antes",
          portalName: "Portal Oficial Thai e-Visa",
          portalUrl: "https://www.thaievisa.go.th",
          status: "required"
        },
        {
          country: "Singapur",
          requirement: "Exento de Visa",
          costUsd: 0,
          validity: "Hasta 30 días sin visa para pasaporte mexicano.",
          extraForm: "SG Arrival Card (GRATIS, llenar 3 días antes en ica.gov.sg / app MyICA)",
          portalName: "Portal Oficial ICA Singapur",
          portalUrl: "https://eservices.ica.gov.sg/sgarrivalcard/",
          status: "free"
        },
        {
          country: "Escala: Turquía (Estambul)",
          requirement: "e-Visa GRATIS ($0 USD)",
          costUsd: 0,
          validity: "Gratuita para mexicanos + Touristanbul gratis en escalas de 6–24h.",
          extraForm: "Tramitar solo en portal oficial evisa.gov.tr",
          portalName: "Portal Oficial e-Visa Turquía",
          portalUrl: "https://www.evisa.gov.tr",
          status: "free"
        }
      ],
      itinerary: [
        { day: 1, date: "Vie 16 jul 2027", cityId: "flight", location: "CDMX (MEX) → Estambul", title: "Salida nocturna en Turkish Airlines (Sin Visa EE. UU.)", transport: "Vuelo Turkish Airlines MEX → IST (equipaje 23–30 kg incluido)", details: "Inicio del viaje sin pasar por EE. UU. (ahorran $856 USD en visas americanas)." },
        { day: 2, date: "Sáb 17 jul 2027", cityId: "flight", location: "Estambul (Escala Turística Gratis)", title: "Touristanbul GRATIS en Estambul", transport: "Autobús privado, guía, entradas y comida gratis por Turkish Airlines", details: "Recorrido por Mezquita Azul, Santa Sofía (exterior) y Gran Bazar antes de abordar el vuelo nocturno IST → BKK." },
        { day: 3, date: "Dom 18 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Llegada a Bangkok y descanso", transport: "Grab oficial aeropuerto BKK → Sukhumvit (~45 min)", details: "Check-in en Tints of Blue Hotel (4 noches). Tarde relajada en alberca y cena económica en Pier 21 (Terminal 21)." },
        { day: 4, date: "Lun 19 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Gran Palacio, Wat Pho y Crucero Nocturno frente a Wat Arun", transport: "BTS + barco Chao Phraya Express", details: "Mañana histórica con ritmo pausado; por la noche, crucero con cena tailandesa navegando frente a Wat Arun iluminado en oro." },
        { day: 5, date: "Mar 20 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Excursión cómoda a Ayutthaya", transport: "Van privada con A/C (~1h 15m)", details: "Ruinas Patrimonio UNESCO de la antigua capital siamesa; regreso a media tarde para masaje tailandés." },
        { day: 6, date: "Mié 21 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Casa de Jim Thompson, compras e ICONSIAM", transport: "BTS / ferry por el río", details: "Jardines y arquitectura tradicional en Casa de Jim Thompson; tarde climatizada en el mercado flotante interior de ICONSIAM." },
        { day: 7, date: "Jue 22 jul 2027", cityId: "usm", location: "Bangkok → Koh Samui (Playa Seca Primero)", title: "Vuelo directo Boutique a Koh Samui", transport: "Bangkok Airways BKK → USM (10:00–11:05, 1h 05m · incluye sala VIP)", details: "Check-in en Maya Resort Samui (5 noches) en Fisherman's Village, Bophut. Primer atardecer y cena con pies en la arena." },
        { day: 8, date: "Vie 23 jul 2027", cityId: "usm", location: "Koh Samui (Tailandia)", title: "Playa tranquila, Big Buddha y miradores", transport: "Auto privado / taxi local", details: "Mañana de mar turquesa calmo; por la tarde visita al Templo del Gran Buda y Wat Plai Laem." },
        { day: 9, date: "Sáb 24 jul 2027", cityId: "usm", location: "Koh Samui → Parque Marino Ang Thong", title: "Excursión al Parque Nacional Marino Ang Thong", transport: "Barco turístico grande y estable (muy cómodo)", details: "Navegación entre 42 islas esmeralda, mirador Emerald Lake y snorkel en aguas calmas (todo ANTES del tatuaje)." },
        { day: 10, date: "Dom 25 jul 2027", cityId: "usm", location: "Koh Samui (Tailandia)", title: "Día de descanso total en playa y spa tropical", transport: "Descanso en Bophut / Choeng Mon Beach", details: "Día sin despertador para disfrutar la playa seca de verano, alberca y masaje frente al mar." },
        { day: 11, date: "Lun 26 jul 2027", cityId: "usm", location: "Koh Samui (Tailandia)", title: "Último día de mar y cena en Fisherman's Village", transport: "Caminata por el malecón peatonal", details: "Último chapuzón en el Golfo de Tailandia y cena de despedida frente a la playa." },
        { day: 12, date: "Mar 27 jul 2027", cityId: "cnx", location: "Koh Samui → Chiang Mai (Post-Mar)", title: "Vuelo directo al norte y bienvenida a Chiang Mai", transport: "Bangkok Airways USM → CNX (11:15–13:00, 1h 45m · incluye sala VIP)", details: "Check-in en POR Thapae Gate (6 noches). Paseo por Wat Chedi Luang, Wat Phra Singh y cena de Khao Soi." },
        { day: 13, date: "Mié 28 jul 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Templo Doi Suthep en funicular y cafés de Nimman", transport: "Auto privado con A/C (~40 min)", details: "Subida cómoda en elevador/funicular al templo dorado. Tarde de cafés de especialidad y diseño local en Nimman." },
        { day: 14, date: "Jue 29 jul 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Santuario Ético de Elefantes (Elephant Nature Park)", transport: "Traslado incluido en van con A/C", details: "Experiencia inolvidable caminando y alimentando elefantes rescatados en un valle verde (sin montar)." },
        { day: 15, date: "Vie 30 jul 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Clase de Cocina en Granja Orgánica y noche de Jazz", transport: "Traslado incluido por Thai Farm Cooking School", details: "Mercado local + clase cocinando 5 platillos entre huertos. Noche musical en North Gate Jazz Co-Op." },
        { day: 16, date: "Sáb 31 jul 2027", cityId: "cnx", location: "Chiang Mai → Chiang Rai (Día completo)", title: "Templo Blanco (Wat Rong Khun) y Templo Azul", transport: "Van privada cómoda con A/C para los 3", details: "Excursión escénica al icónico Templo Blanco de Chiang Rai y al Templo Azul. Noche: Saturday Walking Street." },
        { day: 17, date: "Dom 1 ago 2027", cityId: "cnx", location: "Chiang Mai (Tailandia)", title: "Cita de tatuaje + Sunday Walking Street", transport: "Caminata / Grab local", details: "Día ideal para el tatuaje en Chiang Mai (ya sin mar ni albercas pendientes!) + spa y cierre en el mercado dominical de Tha Phae." },
        { day: 18, date: "Lun 2 ago 2027", cityId: "sin", location: "Chiang Mai → Singapur", title: "Vuelo directo a Singapur (Libre de Visa)", transport: "Scoot CNX → SIN (11:45–15:50, 3h 05m) + MRT/taxi a Chinatown", details: "Entrada biométrica ultrarrápida con SG Arrival Card. Check-in en Hotel 1900 Chinatown (4 noches). Cena Michelin económica en Maxwell Food Centre." },
        { day: 19, date: "Mar 3 ago 2027", cityId: "sin", location: "Singapur", title: "Gardens by the Bay, Cloud Forest y Show Garden Rhapsody", transport: "MRT climatizado (~10 min)", details: "Recorrido por los domos climatizados Flower Dome y Cloud Forest; al anochecer, el espectáculo gratuito de luces y música bajo los Supertrees." },
        { day: 20, date: "Mié 4 ago 2027", cityId: "sin", location: "Singapur", title: "Barrios culturales (Kampong Glam, Little India) y Marina Bay", transport: "MRT / caminata sombreada", details: "Mezquita del Sultán y Haji Lane por la mañana; atardecer en Merlion Park y show nocturno de agua y luz Spectra frente a Marina Bay Sands." },
        { day: 21, date: "Jue 5 ago 2027", cityId: "sin", location: "Singapur", title: "Jardín Botánico (Orquídeas UNESCO) y compras finales", transport: "MRT directo a Botanic Gardens", details: "Paseo matutino por el Jardín Nacional de Orquídeas y tarde libre en Orchard Road / Chinatown." },
        { day: 22, date: "Vie 6 ago 2027", cityId: "flight", location: "Singapur (Jewel Changi) → CDMX", title: "Cierre épico en Jewel Changi y vuelo directo a Estambul/CDMX", transport: "Turkish Airlines SIN → IST → MEX (llegar 4.5 h antes para Jewel Changi)", details: "Admirar la cascada interior Rain Vortex de 40 m en Jewel Changi antes de abordar el regreso a México." }
      ]
    },
    "five-cities-no-kul-cnx-end": {
      id: "five-cities-no-kul-cnx-end",
      shortLabel: "Escenario I · Base G sin KL (Final Chiang Mai)",
      badge: "9ª Opción · 5 Destinos · Sin Visa USA · Final Chiang Mai Post-Playa · ≤$6,500",
      headline: "CDMX → [Estambul Gratis] → Ho Chi Minh (4n) → Siem Reap (3n) → Bangkok (4n · Compras) → Phuket (4n · Playa) → Chiang Mai (4n · Cierre) → CDMX",
      summary: "Basado en el Escenario G (Turkish Airlines sin visa EE. UU. + hoteles verificados 8.3–9.4/10 + 2 maletas 20 kg desde Bangkok), eliminando Kuala Lumpur y cerrando en Chiang Mai justo después de la playa de Phuket (tatuaje 100% seguro). Queda en $6,455 USD — ¡debajo de $6,500 USD conservando Angkor Wat!",
      citiesCount: "5 Ciudades · 3 Países (+Estambul)",
      flightsSub: "Turkish vía IST + 4 internos (2×20kg post-BKK)",
      extraDestSavingsUsd: 0,
      noKulCnxNotes: [
        "Debajo de $6,500 USD conservando Angkor Wat: $6,455 USD total ($2,152/p) — y con los hoteles más económicos (baño privado) baja hasta $6,099 USD.",
        "Cero Visa de EE. UU. ($0 USD): ahorran $856 USD en visas/gestión americana y disfrutan Touristanbul GRATIS en Estambul (equipaje 23–30 kg incluido de regreso).",
        "Chiang Mai al final después de la playa: primero 4 noches de playa en Phuket, luego vuelo directo HKT → CNX para cerrar con 4 noches en Chiang Mai (tatuaje sin riesgo marino).",
        "Equipaje inteligente para compras en Tailandia: ligeros en SGN→SAI y SAI→DMK, y 2 maletas compartidas de 20 kg desde Bangkok (Pratunam) hasta México (ahorra $224 USD en vuelos internos vs. Escenario G)."
      ],
      internalFlights: [
        {
          id: "i-leg-1",
          order: 1,
          from: "Ciudad Ho Chi Minh (SGN)",
          to: "Siem Reap (SAI)",
          date: "Jue 22 jul 2027",
          airlines: "Cambodia Angkor Air / Vietnam Airlines",
          duration: "1h 15m (Directo)",
          suggestedTime: "11:30 – 12:45",
          basePriceUsd: 115,
          baggage20kgUsd: 0,
          groupBagTotalUsd: 0,
          notes: "Ida ligera (~7–10 kg); aerolínea tradicional ya incluye equipaje."
        },
        {
          id: "i-leg-2",
          order: 2,
          from: "Siem Reap (SAI)",
          to: "Bangkok Don Mueang (DMK)",
          date: "Dom 25 jul 2027",
          airlines: "Thai AirAsia",
          duration: "1h 10m (Directo)",
          suggestedTime: "10:45 – 11:55",
          basePriceUsd: 95,
          baggage20kgUsd: 0,
          groupBagTotalUsd: 0,
          notes: "Solo cabina (límite AirAsia 7 kg, o +$22 USD por 1 maleta compartida). Entrada única a Tailandia."
        },
        {
          id: "i-leg-3",
          order: 3,
          from: "Bangkok (DMK/BKK)",
          to: "Phuket (HKT)",
          date: "Jue 29 jul 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "1h 25m (Directo)",
          suggestedTime: "09:45 – 11:10",
          basePriceUsd: 45,
          baggage20kgUsd: 13.33,
          groupBagTotalUsd: 40,
          notes: "Tras compras de ropa en Pratunam: incluye 2 maletas compartidas de 20 kg ($20 × 2 = $40 USD grupo)."
        },
        {
          id: "i-leg-4",
          order: 4,
          from: "Phuket (HKT)",
          to: "Chiang Mai (CNX)",
          date: "Lun 2 ago 2027",
          airlines: "Thai AirAsia / Thai VietJet Air",
          duration: "2h 05m (Directo)",
          suggestedTime: "11:00 – 13:05",
          basePriceUsd: 65,
          baggage20kgUsd: 13.33,
          groupBagTotalUsd: 40,
          notes: "Directo de la playa al norte con 2 maletas de 20 kg ($40 USD grupo) para cerrar en Chiang Mai."
        }
      ],
      destinations: [
        {
          order: 1,
          id: "sgn",
          city: "Ciudad Ho Chi Minh (Saigón)",
          country: "Vietnam",
          airport: "SGN",
          dates: "18 – 22 jul 2027",
          nights: 4,
          coords: [10.7769, 106.7009],
          hotelCoords: [10.7676, 106.6939],
          weatherNote: "Con 4 noches se incluye excursión tranquila al Delta del Mekong.",
          highlights: ["Museo de Vestigios de la Guerra", "Túneles de Cu Chi", "Delta del Mekong", "Mercado Ben Thanh"],
          hotel: {
            name: "KOVA Hotel - Bui Vien Central",
            zone: "Distrito 1 (céntrico, a pasos de cafés y restaurantes)",
            rating: 8.8,
            platform: "Booking.com",
            triplePriceNightUsd: 45,
            doublePlusSingleNightUsd: 74,
            roomConfig: "1 Habitación Triple funcional con baño privado y terraza",
            alternative: "Nu Hotel (~8.1/10, ~$30 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=KOVA+Hotel+Bui+Vien+Central+Ho+Chi+Minh"
          }
        },
        {
          order: 2,
          id: "sai",
          city: "Siem Reap / Angkor Wat",
          country: "Camboya",
          airport: "SAI",
          dates: "22 – 25 jul 2027",
          nights: 3,
          coords: [13.3633, 103.8564],
          hotelCoords: [13.3568, 103.8602],
          weatherNote: "Templos milenarios rodeados de selva verde intensa.",
          highlights: ["Amanecer en Angkor Wat", "Angkor Thom y Bayon", "Ta Prohm", "Pub Street y Old Market"],
          hotel: {
            name: "Lub d Siem Reap (Hab. Privada)",
            zone: "Wat Bo (a 5 min caminando de Old Market)",
            rating: 9.4,
            platform: "Booking.com",
            triplePriceNightUsd: 48,
            doublePlusSingleNightUsd: 78,
            roomConfig: "1 Habitación Privada Familiar/Triple con baño privado + alberca",
            alternative: "Onederz Siem Reap (~9.0/10, ~$30 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Lub+d+Siem+Reap"
          }
        },
        {
          order: 3,
          id: "bkk",
          city: "Bangkok (Compras Pratunam)",
          country: "Tailandia",
          airport: "DMK / BKK",
          dates: "25 – 29 jul 2027",
          nights: 4,
          coords: [13.7563, 100.5018],
          hotelCoords: [13.7516, 100.5415],
          weatherNote: "Entrada única a Tailandia; ubicación perfecta para comprar ropa en Pratunam.",
          highlights: ["Gran Palacio, Wat Pho y Wat Arun", "Compras de ropa en Pratunam / Platinum Mall", "Ayutthaya", "Chinatown"],
          hotel: {
            name: "The Cozi Inn Hotel Pratunam",
            zone: "Pratunam (a pasos de Platinum Fashion Mall y Pratunam Market)",
            rating: 8.3,
            platform: "Booking.com",
            triplePriceNightUsd: 52,
            doublePlusSingleNightUsd: 86,
            roomConfig: "1 Habitación Triple / Familiar con baño privado en corazón comercial",
            alternative: "398 Hostel Hab. Privada (~8.4/10, ~$32 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=The+Cozi+Inn+Hotel+Pratunam+Bangkok"
          }
        },
        {
          order: 4,
          id: "hkt",
          city: "Phuket (Playa Primero)",
          country: "Tailandia",
          airport: "HKT",
          dates: "29 jul – 2 ago 2027",
          nights: 4,
          coords: [7.8804, 98.3923],
          hotelCoords: [7.8845, 98.3892],
          weatherNote: "4 noches de playa, Bahía de Phang Nga y Old Town ANTES de viajar a Chiang Mai.",
          highlights: ["Bahía de Phang Nga (aguas protegidas)", "Phuket Old Town y Mercado Dominical", "Playa Kata y miradores", "Wat Chalong"],
          hotel: {
            name: "Twelve 8 Boutique House",
            zone: "Phuket Old Town (junto a Thalang Road y restaurantes locales)",
            rating: 8.4,
            platform: "Booking.com",
            triplePriceNightUsd: 52,
            doublePlusSingleNightUsd: 84,
            roomConfig: "1 Habitación Triple / Familiar con baño privado en zona histórica",
            alternative: "GP House Phuket (~8.1/10, ~$34 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Twelve+8+Boutique+House+Phuket"
          }
        },
        {
          order: 5,
          id: "cnx",
          city: "Chiang Mai (Cierre Post-Playa)",
          country: "Tailandia",
          airport: "CNX",
          dates: "2 – 6 ago 2027",
          nights: 4,
          coords: [18.7883, 98.9853],
          hotelCoords: [18.7852, 98.9865],
          weatherNote: "4 noches frescas al final del viaje: Templo Blanco (Chiang Rai), elefantes, Doi Suthep y tatuaje 100% seguro sin mar después.",
          highlights: ["Templo Blanco (Wat Rong Khun · Chiang Rai)", "Santuario Ético de Elefantes", "Wat Phra That Doi Suthep (funicular)", "Cita de tatuaje sin riesgo marino"],
          hotel: {
            name: "Nine Hotel Chiangmai",
            zone: "Ciudad Antigua (excelente acceso a templos y mercados)",
            rating: 8.6,
            platform: "Booking.com",
            triplePriceNightUsd: 58,
            doublePlusSingleNightUsd: 94,
            roomConfig: "1 Habitación Triple boutique con baño privado y alberca exterior",
            alternative: "All in 1 Guest House (~8.3/10, ~$28 USD/noche)",
            url: "https://www.booking.com/searchresults.html?ss=Nine+Hotel+Chiangmai"
          }
        }
      ],
      visas: [
        {
          country: "Vietnam",
          requirement: "e-Visa Obligatoria",
          costUsd: 25,
          validity: "Entrada única hasta 90 días",
          extraForm: "Pasaporte vigente ≥ 6 meses",
          portalName: "Portal Oficial e-Visa Vietnam",
          portalUrl: "https://evisa.gov.vn",
          status: "required"
        },
        {
          country: "Camboya",
          requirement: "e-Visa o Visa on Arrival",
          costUsd: 36,
          validity: "Turista Tipo T (30 días). $30 USD VoA o $36 USD online",
          extraForm: "Cambodia e-Arrival (arrival.gov.kh) 7 días antes",
          portalName: "Portal Oficial e-Visa Camboya",
          portalUrl: "https://www.evisa.gov.kh",
          status: "required"
        },
        {
          country: "Tailandia",
          requirement: "e-Visa Obligatoria (Entrada Única)",
          costUsd: 40,
          validity: "Visa Turista TR (entrada única). Cubre Bangkok, Phuket y Chiang Mai.",
          extraForm: "Thailand Digital Arrival Card (TDAC) 3 días antes",
          portalName: "Portal Oficial Thai e-Visa",
          portalUrl: "https://www.thaievisa.go.th",
          status: "required"
        },
        {
          country: "Escala: Turquía (Estambul)",
          requirement: "e-Visa GRATIS ($0 USD)",
          costUsd: 0,
          validity: "Gratuita para mexicanos + Touristanbul gratis en escalas de 6–24h.",
          extraForm: "Tramitar solo en portal oficial evisa.gov.tr",
          portalName: "Portal Oficial e-Visa Turquía",
          portalUrl: "https://www.evisa.gov.tr",
          status: "free"
        }
      ],
      itinerary: [
        { day: 1, date: "Vie 16 jul 2027", cityId: "flight", location: "CDMX (MEX) → Estambul", title: "Salida nocturna en Turkish Airlines (Sin Visa EE. UU.)", transport: "Vuelo Turkish Airlines MEX → IST (equipaje 23–30 kg incluido)", details: "Inicio del viaje sin pasar por EE. UU. (ahorro de $856 USD en visas americanas)." },
        { day: 2, date: "Sáb 17 jul 2027", cityId: "flight", location: "Estambul (Escala Turística Gratis)", title: "Touristanbul GRATIS en Estambul", transport: "Autobús, guía, entradas y comida gratis por Turkish Airlines", details: "Recorrido por Mezquita Azul, Santa Sofía (exterior) y Gran Bazar antes de volar IST → SGN." },
        { day: 3, date: "Dom 18 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Llegada a Saigón y adaptación", transport: "Grab oficial aeropuerto SGN → Distrito 1 (~35 min)", details: "Check-in en KOVA Hotel (4 noches). Paseo suave por Nguyen Hue y cena vietnamita." },
        { day: 4, date: "Lun 19 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Historia y arquitectura del Distrito 1", transport: "Caminata + Grab económico", details: "Palacio de la Reunificación, Oficina Central de Correos, Museo de Vestigios de la Guerra y Mercado Ben Thanh." },
        { day: 5, date: "Mar 20 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Túneles de Cu Chi (medio día)", transport: "Tour guiado con A/C (08:00–14:30)", details: "Recorrido histórico por la mañana y tarde libre de descanso." },
        { day: 6, date: "Mié 21 jul 2027", cityId: "sgn", location: "Ciudad Ho Chi Minh (Vietnam)", title: "Excursión al Delta del Mekong", transport: "Tour con A/C + paseo en bote por canales", details: "Día extra gracias a quitar Kuala Lumpur: navegación por canales del Mekong y aldeas locales." },
        { day: 7, date: "Jue 22 jul 2027", cityId: "sai", location: "Ho Chi Minh → Siem Reap (Camboya)", title: "Vuelo directo a Camboya (ida ligera)", transport: "Vuelo SGN → SAI (11:30–12:45, 1h 15m) + taxi a centro", details: "Check-in en Lub d Siem Reap hab. privada (3 noches). Alberca y paseo nocturno por Pub Street." },
        { day: 8, date: "Vie 23 jul 2027", cityId: "sai", location: "Siem Reap / Angkor Wat (Camboya)", title: "Circuito Corto: Angkor Wat, Bayon y Ta Prohm", transport: "Auto privado con A/C para los 3", details: "Amanecer en Angkor Wat, pausa al mediodía en el hotel y por la tarde Bayon y Ta Prohm." },
        { day: 9, date: "Sáb 24 jul 2027", cityId: "sai", location: "Siem Reap / Angkor Wat (Camboya)", title: "Circuito Largo y Banteay Srei", transport: "Auto privado con A/C", details: "Templo rosado Banteay Srei y Preah Khan; tarde de descanso o masaje jemer." },
        { day: 10, date: "Dom 25 jul 2027", cityId: "bkk", location: "Siem Reap → Bangkok (Tailandia)", title: "Vuelo a Bangkok (entrada única + compras Pratunam)", transport: "Thai AirAsia SAI → DMK (10:45–11:55, solo cabina) + Grab", details: "Migración con Thai e-Visa entrada única + TDAC. Check-in en The Cozi Inn Pratunam (4 noches) a pasos de Platinum Mall." },
        { day: 11, date: "Lun 26 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Gran Palacio, Wat Pho y Wat Arun", transport: "BTS + barco Chao Phraya Express", details: "Bangkok histórico por la mañana y atardecer/cena en Chinatown (Yaowarat)." },
        { day: 12, date: "Mar 27 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia)", title: "Excursión a Ayutthaya", transport: "Van privada con A/C (~1h 15m)", details: "Ruinas Patrimonio UNESCO y regreso por la tarde para descansar." },
        { day: 13, date: "Mié 28 jul 2027", cityId: "bkk", location: "Bangkok (Tailandia · Compras)", title: "Compras de ropa en Pratunam / Platinum Mall e ICONSIAM", transport: "Caminata desde el hotel + ferry", details: "Día para comprar ropa a excelente precio y empacar en las 2 maletas de 20 kg." },
        { day: 14, date: "Jue 29 jul 2027", cityId: "hkt", location: "Bangkok → Phuket (Playa Primero)", title: "Vuelo a Phuket con 2 maletas de 20 kg", transport: "Thai AirAsia / VietJet DMK → HKT (09:45–11:10) + Grab", details: "Check-in en Twelve 8 Boutique House en Phuket Old Town (4 noches). Caminata nocturna por Thalang Road." },
        { day: 15, date: "Vie 30 jul 2027", cityId: "hkt", location: "Phuket (Playa)", title: "Bahía de Phang Nga (aguas protegidas)", transport: "Excursión en barco cómodo", details: "Navegación por Bahía de Phang Nga (Isla James Bond y cuevas marinas) antes de viajar a Chiang Mai." },
        { day: 16, date: "Sáb 31 jul 2027", cityId: "hkt", location: "Phuket (Playa)", title: "Día de playa en Kata Beach y miradores", transport: "Grab / taxi por horas", details: "Playa Kata, miradores Karon/Promthep y masaje tailandés (disfrutando el mar ANTES del tatuaje)." },
        { day: 17, date: "Dom 1 ago 2027", cityId: "hkt", location: "Phuket (Playa)", title: "Wat Chalong, playa y Mercado Dominical de Old Town", transport: "Local / caminata", details: "Último día de playa y cierre festivo en el famoso Mercado Dominical a pasos del hotel." },
        { day: 18, date: "Lun 2 ago 2027", cityId: "cnx", location: "Phuket → Chiang Mai (Cierre Post-Playa)", title: "Vuelo directo al norte + Doi Suthep por la tarde", transport: "Thai AirAsia / VietJet HKT → CNX (11:00–13:05, 2h 05m)", details: "Check-in en Nine Hotel Chiangmai (4 noches). Por la tarde subida cómoda en funicular a Doi Suthep o caminata por la Ciudad Antigua + cena de Khao Soi." },
        { day: 19, date: "Mar 3 ago 2027", cityId: "cnx", location: "Chiang Mai → Chiang Rai (Día completo)", title: "Excursión al Templo Blanco (Wat Rong Khun) y Templo Azul", transport: "Van privada con A/C (~3 h por trayecto, salida 07:30)", details: "Día completo para admirar el espectacular Templo Blanco (Wat Rong Khun) y el Templo Azul (Wat Rong Suea Ten) en Chiang Rai, regresando a Chiang Mai para cenar." },
        { day: 20, date: "Mié 4 ago 2027", cityId: "cnx", location: "Chiang Mai (Cierre)", title: "Santuario Ético de Elefantes (Elephant Nature Park)", transport: "Traslado incluido en van con A/C", details: "Observación ética de elefantes en montañas verdes (sin montar) y noche de Jazz." },
        { day: 21, date: "Jue 5 ago 2027", cityId: "cnx", location: "Chiang Mai (Cierre · Tatuaje Seguro)", title: "Cita de tatuaje + últimas compras en Night Bazaar", transport: "Caminata / Grab local", details: "Día perfecto para el tatuaje en Chiang Mai (sin mar ni albercas después!) + empaque de las 2 maletas de 20 kg." },
        { day: 22, date: "Vie 6 ago 2027", cityId: "flight", location: "Chiang Mai (CNX) → BKK → Estambul → CDMX", title: "Regreso internacional en Turkish Airlines (Star Alliance)", transport: "CNX → BKK → IST → MEX (equipaje 23–30 kg incluido hasta CDMX)", details: "Aeropuerto CNX a solo 15 min del hotel; maletas documentadas directo a CDMX." }
      ]
    }
  }
};
