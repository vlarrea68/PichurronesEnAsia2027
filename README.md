# Pichurrones en Asia 2027 — Planificador de Viaje Familiar

Proyecto integral de planificación logística y financiera para el viaje familiar de **3 adultos** — **Víctor (58 años), Aurora (57 años) y Natalia (25 años)** — al Sudeste Asiático del **16 de julio al 5/6 de agosto de 2027**.

---

## Resumen Rápido del Plan (1ª Iteración)

- **Ruta Open-Jaw (sin retrocesos):** `CDMX (MEX) → Ciudad Ho Chi Minh (SGN) → Siem Reap (SAI) → Bangkok (BKK/DMK) → Chiang Mai (CNX) → Phuket (HKT) → Kuala Lumpur (KUL) → CDMX (MEX)`
- **Duración:** 19 noches efectivas en destino (18 jul – 6 ago 2027 · 22 días totales).
- **Distribución de noches:** Ho Chi Minh (3) · Siem Reap (3) · Bangkok (4) · Chiang Mai (3) · Phuket (3) · Kuala Lumpur (3).
- **Presupuesto Base Más Económico** *(ref. 21 dic 2026 · `1 USD = 19.95 MXN` · **incluye Visa EE. UU. \$185/p = \$555 USD** en las rutas que la requieren)*:
  - **Escenario A (6 Destinos · vía EE. UU.):** **\$7,265 USD** (~\$144,937 MXN) · *Si cambian a Turkish Airlines vía Estambul (sin visa EE. UU.), baja a **\$7,010 USD**!*
  - **Escenario B (5 Destinos · Sin Camboya · vía EE. UU.):** **\$6,756 USD** (~\$134,782 MXN) · *Con Turkish Airlines sin visa EE. UU.: **\$6,501 USD**.*
  - **Escenario C (6 Destinos · Vuelo Ultra-Económico vía LAX):** **\$6,575 USD** (~\$131,171 MXN · **\$2,192 USD/persona**) → menor costo con los 6 destinos + 3 visas EE. UU. vigentes 10 años.
  - **Escenario D (6 Destinos · Final en Chiang Mai tras la Playa):** **\$7,250 USD** (~\$144,638 MXN) · *Con Turkish/ANA sin visa EE. UU.: \$6,995–\$7,205 USD.*
  - **Escenario E (6 Destinos + 1 Día en Disneyland California vía LAX · Modo Económico):** **\$7,392 USD** (~\$147,470 MXN · **\$2,464 USD/persona**) → ¡solo **+\$127 USD** sobre el Escenario A vía EE. UU., incluyendo Disneyland + 3 visas americanas de 10 años!
  - *En el dashboard web puedes alternar entre los 5 escenarios (A, B, C, D y E) y los vuelos con/sin visa de EE. UU. para ver el cálculo real al instante.*

---

## Hallazgos y Ahorros Clave (Notas Importantes)

1. **Ahorro de \$480 USD (~\$9,576 MXN) en visas de Tailandia:**  
   Al visitar **Bangkok → Chiang Mai → Phuket** de manera consecutiva, se ingresa **una sola vez** a Tailandia (e-Visa de entrada única **\$40 USD/persona** vs. entrada múltiple **\$200 USD/persona**).
2. **Ahorro de \$703 USD (~\$14,025 MXN) en hospedaje:**  
   Priorizar **1 habitación triple** (\$1,175 USD total) frente a **1 doble + 1 sencilla** (\$1,878 USD total) reduce 37% el gasto de hoteles en 19 noches.
3. **¿Qué rutas requieren visa de EE. UU.?**  
   **Solo la Opción 1 (United / EVA / Korean Air vía LAX/SFO)** requiere visa americana. Las otras **3 opciones NO pasan por EE. UU.**:
   - **Turkish Airlines (`IST`):** Sin visa EE. UU. · **e-Visa de Turquía GRATIS (\$0 USD)** + **Touristanbul gratis** (escalas de 6–24h; típicas 8–14h).
   - **ANA (`NRT`):** Sin visa EE. UU. · Vuelo directo `MEX → Tokio` · **Japón sin visa** hasta 90 días (escala diurna de ~7h 45m – 8h en ida).
   - **Emirates (`BCN + DXB`):** Sin visa EE. UU. · **Dubái sin visa** (escala técnica 1h 45m en Barcelona + 9h 05m en Dubái o escala diurna en regreso).
4. **Ajuste estratégico en Phuket (3 noches):**  
   Julio y agosto son temporada de monzón en el Mar de Andamán. Dejar Phuket en **3 noches** (y pasar esa noche a Bangkok) mitiga el riesgo de lluvia/oleaje; conviene priorizar la **Bahía de Phang Nga** (aguas protegidas) y **Phuket Old Town**.

---

## Estructura del Proyecto

```text
PichurronesEnAsia2027/
├── index.html                           # Dashboard Web Interactivo (Dark Mode + Mapa Leaflet + Simulador USD/MXN)
├── css/
│   └── styles.css                       # Estilos responsivos en modo oscuro, tablas y tarjetas de escalas
├── js/
│   ├── data.js                          # Datos estructurados (ruta, vuelos, escalas largas, hoteles, visas, ligas)
│   └── app.js                           # Mapa Leaflet, simulador en vivo (Triple vs Doble+Sencilla, FX, equipaje)
├── plan_viaje_sudeste_asiatico_2027.md  # Documento ejecutivo completo (tablas, presupuesto, visas, viabilidad)
├── checklist_y_notas_viaje.md           # Checklist cronológico pre-viaje, guía táctica de escalas y notas 2ª iteración
└── README.md                            # Portada del proyecto y resumen de notas clave
```

---

## Cómo Abrir el Dashboard Interactivo

Puedes abrir [`index.html`](./index.html) directamente con doble clic en tu navegador, o levantarlo con un servidor local desde PowerShell:

```powershell
python -m http.server 8080
```

Luego abre `http://localhost:8080` en tu navegador.

### Funciones interactivas incluidas
- **Mapa oscuro (Leaflet + CartoDB Dark Matter):** ruta numerada del 1 al 6 + pines dorados de hoteles con popups y zoom animado al hacer clic en cualquier ciudad.
- **Simulador de presupuesto en vivo:** alterna entre **1 Habitación Triple vs. 1 Doble + 1 Sencilla**, selecciona cualquiera de las **4 opciones de vuelo internacional**, activa/desactiva **maleta de 20 kg** en vuelos *low-cost* y edita el **tipo de cambio MXN/USD**.
- **Guía de Escalas Largas:** tiempos reales de conexión, estatus de visa EE. UU. y qué hacer sin pagar hotel en Estambul, Tokio, Dubái y Seúl.
- **Itinerario día por día:** 22 días filtrables por destino y directorio de portales oficiales verificados.
