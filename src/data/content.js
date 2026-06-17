// ──────────────────────────────────────────────────────────────────────────
// FUENTE ÚNICA DE VERDAD · BTI · Boadilla Tech Innovation Hub
// Todas las cifras derivan EXCLUSIVAMENTE de la Memoria Técnico-Económica.
// Copia concisa y directa. Los KPIs son objetivos evaluables, NO garantías.
// ──────────────────────────────────────────────────────────────────────────

export const BRAND = {
  short: 'BTI',
  full: 'Boadilla Tech Innovation Hub',
  promotor: 'OSI Global Consulting SL',
  tagline: 'La infraestructura que convierte el talento de Boadilla en empresas, empleo e inversión.',
}

export const CALCOM = 'https://cal.osigc.com/info/agendar-reunionbti'
export const PDF_PATH = '/BTI_Dosier_Municipal.pdf'

export const STATUS = {
  fase: 'Memoria técnico-económica',
  hito: 'Presentación a Alcaldía e Intervención',
}

// Menú (diseño Incubator).
export const NAV = [
  { id: 'impacto', label: 'Impacto' },
  { id: 'ecosistema', label: 'Ecosistema' },
  { id: 'evidencia', label: 'Evidencia' },
  { id: 'programa', label: 'Programa' },
  { id: 'inversion', label: 'Inversión' },
  { id: 'plan', label: 'Plan' },
  { id: 'gobernanza', label: 'Gobernanza' },
  { id: 'faq', label: 'FAQ' },
]

// ── 1 · HERO (diseño Incubator · cifras validadas) ──────────────────────────
export const HERO = {
  eyebrow: 'Infraestructura municipal de innovación · Boadilla del Monte',
  h1: 'Boadilla convierte talento en empresas, empleo e inversión.',
  sub: 'Una infraestructura municipal de innovación para Boadilla, capaz de generar empleo cualificado, atraer talento, captar fondos europeos y reportar resultados medibles al Ayuntamiento con carácter trimestral.',
  stats: [
    { text: '×10', label: 'Retorno objetivo', note: 'inversión movilizada' },
    { text: '3ª', label: 'Renta de España', note: '26.668 € · INE 2023' },
    { value: 50, format: 'int', label: 'Empleos a tres años', note: 'objetivo' },
    { text: '1er', label: 'Clúster Cuántico de Madrid', note: 'Con sede en Boadilla' },
  ],
  trust: 'Datos de población y renta: INE / padrón 2025. Benchmark: presupuestos y licitaciones públicas 2021-2025.',
}

// ── 2 · TESIS ───────────────────────────────────────────────────────────────
export const TESIS = {
  claim: 'Boadilla ya dispone de los activos. Falta la infraestructura que los convierta de forma sistemática en empresas, empleo e inversión.',
  body: 'Renta líder en España, alta concentración de talento, un tejido empresarial dinámico y el primer Clúster de Computación Cuántica de la Comunidad de Madrid sitúan a Boadilla en una posición excepcional. BTI es la infraestructura de captura, activación y escalado que transforma esos activos en valor económico medible para el municipio.',
  resumen: [
    { icon: 'Sparkles', t: 'Condiciones excepcionales', d: 'Renta top-3 de España, talento cualificado, 6.400+ empresas y la Ciudad Grupo Santander.' },
    { icon: 'TrendingDown', t: 'Brecha de conversión', d: 'Hoy el talento y el conocimiento se transforman en valor fuera del municipio.' },
    { icon: 'Handshake', t: 'Modelo de servicios', d: 'Contrato con operador especializado, sin equity: retorno medible para Boadilla.' },
    { icon: 'Gauge', t: 'Rendición de cuentas', d: 'Fee predecible y KPIs con reporte trimestral al Ayuntamiento.' },
  ],
  mensajes: [
    { t: 'Condiciones excepcionales', d: 'Renta per cápita en el top 3 de España, más del 60 % de población con estudios superiores, más de 6.400 empresas y la Ciudad Grupo Santander como ancla corporativa.' },
    { t: 'Falta de conversión', d: 'Hoy el tránsito de talento y conocimiento hacia nuevas empresas ocurre de forma dispersa o directamente fuera del municipio: ese es el coste real de no disponer de una infraestructura propia.' },
    { t: 'Modelo de servicios', d: 'BTI se articula como un contrato de servicios con un operador especializado, sin toma de equity: el retorno para Boadilla se mide en empresas creadas, empleo cualificado, base fiscal ampliada e inversión anclada en el municipio.' },
    { t: 'Agilidad y rendición de cuentas', d: 'Fee municipal predecible, licitación bajo procedimiento simplificado y un sistema de rendición de cuentas trimestral al Ayuntamiento, apoyado en un cuadro de mando de KPIs claros y verificables.' },
  ],
}

// ── 3 · POR QUÉ BOADILLA ────────────────────────────────────────────────────
export const DIAGNOSTICO = [
  {
    ambito: 'España',
    fuente: 'INE (EPA, DIRCE)',
    datos: [
      'Paro en 9,93 % (2025), mínimo desde 2008; 22,4 M de ocupados.',
      '34,6 % de titulados superiores sobrecualificados (20,9 % en la UE).',
      '3,31 M de empresas activas; I+D del 1,50 % del PIB.',
    ],
  },
  {
    ambito: 'Comunidad de Madrid',
    fuente: 'INE, madri+d',
    datos: [
      '2.607 empresas tech (la cifra más alta de España, +19,1 %).',
      '>1.170 M€ captados en 2025 (36,5 % del total nacional).',
      'Sede del 1er Clúster de Computación Cuántica de España: Boadilla.',
    ],
  },
  {
    ambito: 'Boadilla del Monte',
    fuente: 'INE, AEAT, padrón',
    datos: [
      '67.964 habitantes (2025); proyección de 75.000 en 2030.',
      'Renta 3ª de España (26.668 €); 2ª por IRPF (70.869 €).',
      '62,1 % con estudios superiores (4ª de España); 6.433 empresas.',
    ],
  },
]

export const POSICION_MUNICIPAL = [
  { municipio: 'Madrid', base: 'Muy alta', infra: 'La Nave y red de viveros consolidados', implicacion: 'Escala metropolitana de referencia' },
  { municipio: 'Las Rozas', base: 'Muy alta', infra: 'Las Rozas Innova, con presupuesto propio', implicacion: 'Inversión sostenida cercana' },
  { municipio: 'Pozuelo', base: 'Muy alta', infra: 'Modelo Innpar + universidad', implicacion: 'Colaboración ligera' },
  { municipio: 'Zaragoza', base: 'Alta', infra: 'CIEM, factoría de innovación abierta', implicacion: 'Operador especializado' },
  { municipio: 'Boadilla', base: 'Muy alta', infra: 'CEM, programas y clúster cuántico, pero sin infraestructura integral', implicacion: 'La brecha que cierra BTI', highlight: true },
]
export const POSICION_NOTA = 'Boadilla se parece a los municipios que ya despliegan infraestructura propia de innovación. La ausencia de un hub estructurado no refleja falta de potencial, sino un vacío aún no resuelto.'

// ── EL COSTE DE NO ACTUAR (primera sección de contenido) ─────────────────────
export const COSTE = {
  sub: 'Sin infraestructura local de innovación, el valor que generan los activos de Boadilla —talento, renta, tejido empresarial— se materializa fuera del municipio.',
  cards: [
    {
      key: 'fuga',
      t: 'Fuga de talento',
      stat: '~10 %',
      statLabel: 'de quienes emigran son menores de 35 con estudios superiores',
      statSrc: 'BBVA-Ivie',
      d: 'El talento joven y cualificado se concentra donde hay oportunidades e innovación. Sin infraestructura propia, Boadilla lo exporta a otros ecosistemas.',
      foot: '3.045.966 españoles residían en el extranjero a 1/1/2025 (+4,7 % en 2024 · PERE/INE).',
    },
    {
      key: 'posicion',
      t: 'Sin posicionamiento propio',
      refs: ['Las Rozas Innova', 'CIEM Zaragoza', 'Barcelona Activa', 'Promálaga (Málaga)', 'València Activa', 'Bilbao Ekintza'],
      assets: ['Renta', 'Talento', 'Tejido empresarial', 'Ciudad Grupo Santander', 'Clúster cuántico'],
    },
  ],
  closing: 'Otros municipios ya vinculan su marca a la innovación. Boadilla todavía no convierte sus activos diferenciales en un hub reconocible.',
  transition: 'En la siguiente sección se presenta BTI como la infraestructura que cierra esta brecha.',
}

// ── 5 · QUÉ ES BTI ──────────────────────────────────────────────────────────
export const QUE_ES = {
  def: 'La infraestructura de conversión del municipio: un contrato de servicios que conecta los activos de Boadilla en un itinerario de captación, activación y escalado, con gobernanza de triple hélice.',
  lead: 'BTI conecta lo que Boadilla ya tiene con la infraestructura que falta para convertirlo en empresas, empleo cualificado e inversión anclada en el municipio.',
  conecta: [
    { t: 'Centro de Empresas Municipal', d: 'Sede física que reduce el CAPEX inicial.' },
    { t: 'Clúster de Computación Cuántica', d: 'Primero de España, con sede en Boadilla: laboratorio deep-tech.', star: true },
    { t: 'Universidades', d: 'Talento, investigación y transferencia.' },
    { t: 'Formación profesional', d: 'Cantera de perfiles técnicos y vocación emprendedora local.' },
    { t: 'Empresas tractoras', d: 'Ciudad Grupo Santander: corporate venturing y pilotos.' },
    { t: 'Redes de inversión', d: 'CDTI, ENISA, business angels y venture capital.' },
  ],
  modelo: 'El Ayuntamiento contrata a un operador experto y lo remunera con un fee de gestión (fijo + variable por KPIs). El operador no toma equity. Es el modelo de CIEM Zaragoza, Las Rozas Innova y Promálaga.',
  verticales: {
    t: 'Las verticales del programa',
    d: 'BTI es un hub tecnológico generalista que impulsa startups y proyectos innovadores en sectores con alto potencial de crecimiento, aprovechando los activos estratégicos de Boadilla del Monte.',
    chipsLabel: 'Verticales prioritarias:',
    chips: ['Fintech', 'Deeptech', 'Computación cuántica', 'Inteligencia Artificial', 'Sostenibilidad'],
    cierre: 'Más que especializarse en una sola industria, BTI crea la infraestructura necesaria para que las tecnologías del futuro generen empleo, inversión y crecimiento en Boadilla.',
  },
}
export const PROCESO = [
  { n: 1, t: 'Descubrimiento', d: 'Captación y validación del problema.' },
  { n: 2, t: 'Validación', d: 'Modelo de negocio e hipótesis críticas.' },
  { n: 3, t: 'MVP y pilotos', d: 'Producto mínimo y pilotos locales.' },
  { n: 4, t: 'Aceleración', d: 'Programa, unit economics y financiación.' },
  { n: 5, t: 'Impacto', d: 'Cada startup mapeada a los KPIs municipales.' },
]

// ── 6 · CÓMO FUNCIONA ───────────────────────────────────────────────────────
export const PIPELINE = [
  { n: 1, t: 'Descubrimiento', d: 'Captación de proyectos locales y validación del problema con usuarios reales.' },
  { n: 2, t: 'Validación', d: 'Modelo de negocio e hipótesis críticas priorizadas por riesgo.' },
  { n: 3, t: 'MVP y pilotos', d: 'Producto mínimo y pilotos con empresas locales; el Clúster Cuántico como laboratorio.' },
  { n: 4, t: 'Aceleración', d: 'Programa EBN, unit economics y preparación de financiación (CDTI, ENISA).' },
  { n: 5, t: 'Impacto', d: 'Cada startup mapeada a los KPIs municipales e integrada en el dashboard.' },
]
export const PIPELINE_NOTA = 'Metodología EBN/UE y Lean Startup. La selección prioriza la calidad de las candidaturas sobre el volumen.'

export const PRINCIPIOS = [
  { t: 'Foco', d: 'Verticales: cuántica y fintech, no coworking genérico.' },
  { t: 'Triple hélice', d: 'Ayuntamiento, universidad y empresa.' },
  { t: 'Medición', d: 'KPIs claros y revisables.' },
  { t: 'Apalancamiento', d: 'El presupuesto atrae fondos externos, no los sustituye.' },
  { t: 'Operador profesional', d: 'Mejor ejecución que un modelo administrativo.' },
]

// ── MÉTODO BTI · el programa, módulo a módulo ───────────────────────────────
export const METODO = [
  { n: 1, t: 'Descubrimiento del problema', o: '15–20 entrevistas reales por proyecto.', ent: ['Matriz de hipótesis', 'Top-5 insights', 'Entrevistas documentadas'], kpi: '% de entrevistas que confirman el problema' },
  { n: 2, t: 'Propuesta de valor y modelo de negocio', o: 'Lean Canvas + hipótesis críticas priorizadas por riesgo.', ent: ['Canvas completo', 'Propuesta de valor en una frase'], kpi: 'Hipótesis definidas y priorizadas' },
  { n: 3, t: 'Experimentos y MVP (Build)', o: 'El experimento más simple que valide la hipótesis clave.', ent: ['MVP accesible (URL/demo)', 'Experimento con umbral de éxito'], kpi: 'Tiempo idea→MVP; conversión a la acción objetivo' },
  { n: 4, t: 'Validación de mercado y primeras ventas (Measure)', o: 'Ofertas piloto y precio fundador.', ent: ['Primera factura o contrato piloto', 'Panel de métricas', 'Testimonios'], kpi: 'Clientes de pago/pilotos e ingresos iniciales' },
  { n: 5, t: 'Unit economics y financiación', o: 'Números reales y mapa de fuentes (CDTI, ENISA, UE, ángeles, corporates).', ent: ['Hoja de unit economics', 'One-pager de investment readiness'], kpi: 'Margen unitario claro; financiadores contactados' },
  { n: 6, t: 'Impacto y reporting municipal', o: 'Cada startup mapeada a los KPIs del Ayuntamiento.', ent: ['Ficha de impacto por startup', 'Datos integrados en dashboard', 'Casos listos para prensa'], kpi: 'Empleos e inversión reportados; notas de prensa' },
  { n: 7, t: 'Escalado, alianzas y comunidad (Learn)', o: 'Roadmap 12–24 meses y pilotos con corporates.', ent: ['Roadmap de escalado', '1–2 acuerdos corporativos por cohorte', 'Lecciones aprendidas'], kpi: 'Startups que pasan a aceleración/inversión' },
]
export const EMBUDO = [
  { etapa: 'Candidaturas', valor: 50, nota: '50+ recibidas' },
  { etapa: 'Preseleccionadas', valor: 20, nota: '≈ 20' },
  { etapa: 'Finalistas', valor: 10, nota: '≈ 10' },
  { etapa: 'Seleccionadas', valor: 6, nota: '6 por cohorte' },
]
export const COHORTE_MIX = ['2–3 Supply Chain', '1–2 IA / Fintech', '1 eHealth', '1–2 Sostenibilidad']
export const COHORTE_NOTA = 'El filtro prioriza la calidad técnica de las candidaturas sobre el volumen: de más de 50 candidaturas a 6 startups seleccionadas por cohorte.'

// ── Vivero propio vs. BTI (modelo financiero) ───────────────────────────────
export const VIVERO = [
  { dim: 'Coste anual', propio: '300.000 – 800.000 €', bti: '140.000 € (fee fijo)' },
  { dim: 'Puesta en marcha', propio: '18 – 24 meses', bti: '90 días', destacado: true },
  { dim: 'Personal municipal', propio: 'Equipo propio a contratar', bti: 'Cero estructura fija' },
  { dim: 'Riesgo', propio: 'Inversión hundida', bti: 'Colaboración revisable año a año' },
]
export const VIVERO_NOTA = 'Un vivero municipal propio no llega antes del fin de la legislatura; BTI arranca en 90 días con coste cerrado y sin estructura fija.'

// ── Trayectoria financiera a 3 años (fee constante vs cofinanciación captada) ─
export const TRAYECTORIA = [
  { year: 'Año 1', fee: 140, cofin: 100, neto: 40 },
  { year: 'Año 2', fee: 140, cofin: 400, neto: -260 },
  { year: 'Año 3', fee: 140, cofin: 800, neto: -660 },
]
export const TRAYECTORIA_NOTA = 'El fee municipal es constante (140 k€/año). La cofinanciación captada para el Ayuntamiento (FEDER/INCYDE) crece hasta superarlo: desde el Año 2, lo que BTI capta para el municipio supera lo que cuesta el contrato. El impacto se apalanca con fondos externos, no con un fee mayor.'

// ── 7 · BENCHMARK ───────────────────────────────────────────────────────────
export const BENCHMARK = [
  { caso: 'CIEM Zaragoza', poblacion: '~675.000', financiacion: 'Municipal externalizado (fee)', modelo: 'Pública + operador (Grupo Init)', resultados: '>200 proyectos; supervivencia 90 % a 3 años; 33 % con patente', highlight: true },
  { caso: 'Las Rozas Innova', poblacion: '~100.000', financiacion: '~3,9 M€ (2025)', modelo: 'Empresa pública municipal', resultados: '48 empresas; >24 M€ en ayudas captadas' },
  { caso: 'La Nave (Madrid)', poblacion: '~3,2 M', financiacion: '~7,7 M€ (red viveros)', modelo: 'Madrid Emprende', resultados: '1.577 proyectos; >400 startups; 124 M€ movilizados' },
  { caso: 'BlueChem (Amberes)', poblacion: '~530.000', financiacion: '~11 M€ total', modelo: 'PPP cofinanciado UE', resultados: '4 M€ Ayto + 3,47 M€ FEDER + 0,87 M€ Flandes' },
  { caso: 'Promálaga (Málaga)', poblacion: '~580.000', financiacion: 'Red de 14 incubadoras', modelo: 'Empresa municipal + FEDER', resultados: 'Casa de Socorro 1,74 M€ (80 % FEDER); ~770 empresas' },
]
export const BENCHMARK_LECTURAS = [
  { t: 'CIEM Zaragoza es la referencia directa', d: 'Incubadora municipal externalizada a operador, con fee y sin equity. Supervivencia del 60-90 % frente al 7,7 % de media española a 3 años.' },
  { t: 'Las Rozas Innova: escala y advertencia', d: 'Cuestionada en 2025 por derivar su actividad a aparcamientos. Lección: KPIs vinculados al contrato desde el día uno.' },
  { t: 'La cofinanciación europea hay que ganársela', d: 'Las ayudas FEDER/INCYDE/EDUSI son competitivas y no están garantizadas: el apalancamiento ×10 es un objetivo, no un automatismo. El Ayuntamiento, como beneficiario, debe presentar proyectos sólidos; por eso el fee incluye el servicio técnico de redactar y justificar esas ayudas.' },
]
export const BENCHMARK_MARQUEE = ['CIEM Zaragoza', 'Las Rozas Innova', 'Innpar', 'La Nave', 'BlueChem', 'Promálaga', 'FEDER · INCYDE', 'CDTI', 'ENISA', 'NextGen EU', 'EBN', 'Triple Hélice']

// ── MODELO DE FINANCIACIÓN · dos fuentes para distinto fin ───────────────────
export const FINANCIACION = {
  intro: 'BTI se sostiene sobre dos fuentes de financiación con fines distintos, que no deben confundirse.',
  fuentes: [
    {
      n: 1,
      t: 'Operación del hub',
      d: 'Fee de gestión municipal más cofinanciación europea (FEDER / INCYDE / EDUSI), cuyo beneficiario es el Ayuntamiento. Financia al operador, los mentores y el programa.',
      tag: 'Gasto público fiscalizable',
    },
    {
      n: 2,
      t: 'Inversión que captan las startups',
      d: 'Rondas privadas, préstamos ENISA y ayudas CDTI captados por las empresas incubadas. Es un indicador de impacto del ecosistema, no presupuesto de la incubadora.',
      tag: 'Indicador de impacto, no presupuesto',
    },
  ],
  clave: 'Contrato de servicios con rendición de cuentas trimestral al Ayuntamiento.',
}

// ── 9 · KPIs y retorno ──────────────────────────────────────────────────────
export const KPIS = [
  { k: 'Startups incubadas', a1: '6', a2: '12', a3: '18' },
  { k: 'Empleo generado', a1: '15', a2: '30', a3: '50' },
  { k: 'Inversión movilizada por las startups', a1: '500.000 €', a2: '1,2 M€', a3: '2,5 M€' },
  { k: 'Patentes / IP', a1: '2', a2: '5', a3: '9' },
  { k: 'Convenios universidad-empresa', a1: '3', a2: '6', a3: '9' },
  { k: 'Cofinanciación captada para el Ayuntamiento', a1: '100.000 €', a2: '400.000 €', a3: '800.000 €' },
  { k: 'Supervivencia de startups', a1: '>70 %', a2: '>70 %', a3: '>70 %' },
]
export const KPIS_CHART = {
  years: ['Año 1', 'Año 2', 'Año 3'],
  series: [
    { key: 'startups', label: 'Startups', color: 'municipal', values: [6, 12, 18] },
    { key: 'empleo', label: 'Empleo', color: 'empleo', values: [15, 30, 50] },
    { key: 'ip', label: 'Patentes / IP', color: 'ip', values: [2, 5, 9] },
    { key: 'convenios', label: 'Convenios', color: 'patrocinio', values: [3, 6, 9] },
  ],
  inversion: [
    { year: 'Año 1', movilizada: 0.5, cofinanciacion: 0.1 },
    { year: 'Año 2', movilizada: 1.2, cofinanciacion: 0.4 },
    { year: 'Año 3', movilizada: 2.5, cofinanciacion: 0.8 },
  ],
}
export const KPIS_NOTA = 'Objetivos de impacto evaluables, no garantías.'
export const KPIS_VALIDACION = [
  'Supervivencia >70 %: conservadora frente al 72-90 % de CIEM (vs. 7,7 % de media española).',
  'Ratio de patentes alcanzable: 33 % de las empresas de CIEM tienen patente.',
  'Inversión movilizada por debajo de La Nave (124 M€), por prudencia.',
  'Metas del Año 3 moderadas para un fee plano.',
]

// Apalancamiento (derivado de los objetivos de KPIs)
export const APALANCAMIENTO = {
  multiplier: 10,
  movilizadaTotal: '4,2 M€',
  cofinanciacionTotal: '1,3 M€',
  nota: 'Objetivo de apalancamiento: por cada euro de fee municipal, ~10 € movilizados en inversión privada captada por las startups a 3 años. Es un objetivo evaluable, no una garantía.',
}

// Gráfico «efecto multiplicador» (barras horizontales, k€ a 3 años)
export const EFECTO_MULT = {
  titulo: 'Efecto multiplicador: 1 € → 5–10 €',
  sub: 'Inversión municipal frente a capital y fondos movilizados en 3 años (k€).',
  axisMax: 2400,
  ticks: [0, 600, 1200, 1800, 2400],
  bars: [
    { name: 'Aportación municipal', valor: 420, color: '#0A3D70' },
    { name: 'Inversión privada captada', valor: 2300, color: '#FBBF24' },
    { name: 'Fondos públicos apalancados', valor: 900, color: '#80A3E5' },
  ],
  banner: 'Objetivo: multiplicar por 5–10 la inversión pública municipal.',
}

// ── 10 · PLAN DE EJECUCIÓN (§10) ────────────────────────────────────────────
export const PLAN = [
  { fase: 'Fase 0', periodo: 'Meses 0-6', t: 'Preparación', d: 'Aprobar la memoria, dotar el fee, redactar el PCAP/PPT, obtener el informe jurídico y constituir el Comité. Sede en el CEM.' },
  { fase: 'Fase 1', periodo: 'Año 1', t: 'Lanzamiento', d: '6 startups, convenios con 3 universidades y el Clúster. Control: ocupación y supervivencia >70 %, ≥2 registros de IP.' },
  { fase: 'Fase 2', periodo: 'Año 2', t: 'Consolidación', d: 'Renovación a fee constante condicionada a KPIs; 12 startups; proyectos FEDER/INCYDE vía Ayuntamiento.' },
  { fase: 'Fase 3', periodo: 'Año 3', t: 'Apalancamiento', d: '18 startups, 50 empleos, 2,5 M€ movilizados; Informe de Generación de Riqueza.' },
]
export const PLAN_ALERTAS = [
  { tipo: 'Alerta', d: 'Si a 18 meses la supervivencia cae <60 % o la ocupación <50 %, se revisa modelo y operador.' },
  { tipo: 'Éxito', d: 'Si se superan los KPIs y se capta cofinanciación recurrente, se evalúa un vehículo de coinversión o un PPP estable.' },
]

// ── RIESGOS · acotados a hitos verificables ─────────────────────────────────
export const RIESGOS_SUB = 'Cada riesgo lleva una mitigación concreta, verificable contra un hito, que protege la inversión pública.'
export const RIESGOS = [
  { r: 'Baja captación de startups', nivel: 'Alto', m: 'Campaña enfocada en el tejido del entorno (6.433 empresas, Ciudad Grupo Santander) y red de universidades y del Clúster Cuántico. La selección prioriza la calidad de las candidaturas sobre el volumen.' },
  { r: 'Dependencia del fee municipal', nivel: 'Medio', m: 'Diversificación temprana: cofinanciación FEDER/INCYDE con el Ayuntamiento como beneficiario y patrocinio corporativo desde el Año 1. El fee atrae fondos externos, no los sustituye.' },
  { r: 'Impacto difícil de justificar ante Intervención', nivel: 'Medio', m: 'Dashboard de doble columna, auditable y trimestral, con KPIs vinculados a las cláusulas del operador e Informe de Generación de Riqueza (modelo CIEM).' },
  { r: 'Baja supervivencia de proyectos', nivel: 'Medio', m: 'Validación con clientes reales antes de invertir (Lean Startup / EBN); meta >70 %, conservadora frente al 72-90 % de CIEM y el 7,7 % de media española.' },
  { r: 'Riesgo jurídico de fraccionamiento', nivel: 'Medio', m: 'Informe jurídico municipal previo (arts. 99.2 y 101 LCSP); como alternativa, contrato plurianual único de 420.000 € con regulación armonizada.' },
]

// ── RÉDITO MUNICIPAL · lo que gana el Ayuntamiento (sección Impacto y retorno) ─
export const REDITO_SUB = 'Lo que el municipio gana, más allá de los KPIs.'
export const REDITO = [
  { t: 'Empleo cualificado anclado en Boadilla', d: 'Puestos de valor añadido que se quedan en el municipio.' },
  { t: 'Inversión privada y europea movilizada', d: 'Capital y fondos captados por las startups y para el Ayuntamiento.' },
  { t: 'Nueva base fiscal', d: 'Altas de empresas y autónomos en el municipio.' },
  { t: 'Referente regional de innovación', d: 'Boadilla gana posicionamiento propio en el noroeste de Madrid.' },
  { t: 'Aprovechamiento de activos existentes', d: 'Activa el CEM, el Clúster Cuántico y la Ciudad Grupo Santander.' },
  { t: 'Rendición de cuentas trimestral', d: 'Contrato de servicios con seguimiento y control del Ayuntamiento.' },
]

// ── (legacy) RÉDITO POLÍTICO · titulares ilustrativos ───────────────────────
export const PRENSA_SUB = 'Titulares ilustrativos del impacto comunicable del proyecto: el rédito político que Boadilla podrá presentar públicamente.'
export const PRENSA = [
  { cat: 'Economía local', titular: 'Boadilla activa su hub de innovación por 2 € por habitante y sin subir la presión fiscal' },
  { cat: 'Empleo e innovación', titular: 'El Ayuntamiento conecta universidad y empresa para generar 50 empleos cualificados en tres años' },
  { cat: 'Inversión', titular: 'Por cada euro municipal, Boadilla moviliza diez en inversión privada para sus startups' },
  { cat: 'Deep tech', titular: 'El primer Clúster de Computación Cuántica de Madrid encuentra en Boadilla su cantera de startups' },
  { cat: 'Territorio', titular: 'Boadilla se consolida como el referente tecnológico del noroeste de Madrid' },
  { cat: 'Formación y talento', titular: 'Boadilla conecta su Formación Profesional con el emprendimiento: del aula a la empresa en el hub municipal' },
]

// ── 11 · GOBERNANZA ─────────────────────────────────────────────────────────
export const GOBERNANZA = {
  comite: ['Ayuntamiento', 'Universidades', 'Empresas · Santander · Clúster Cuántico'],
  comiteNota: 'Comité Estratégico de triple hélice: define estrategia, selección y evaluación.',
  controles: [
    { t: 'Dashboard de KPIs', d: 'Público, trimestral, de doble columna, vinculado a las cláusulas del operador.' },
    { t: 'Control de Intervención', d: 'Fiscalización previa y de resultados; Informe de Generación de Riqueza (modelo CIEM).' },
    { t: 'Remuneración alineada', d: 'Fee fijo + variable por KPIs (supervivencia, empleo, inversión apalancada).' },
  ],
  cuadro: {
    title: 'El cuadro de mando municipal',
    desc: 'Cada trimestre, el Ayuntamiento recibe un dashboard con los KPIs económicos e institucionales del programa. Así se ve, funcionando, con datos de ejemplo:',
    stats: [
      { v: '18', l: 'Startups activas' },
      { v: '50', l: 'Empleos' },
      { v: '2,5 M€', l: 'Inversión movilizada' },
    ],
    cta: 'Ver el cuadro de mando en funcionamiento',
  },
  cemQuote: '«BTI no duplica el Centro de Empresas Municipal: lo activa. La empresa operadora está alojada en el propio CEM, de modo que su dirección conoce el ecosistema emprendedor de Boadilla desde dentro, como usuaria.»',
}

// ── QUIÉN DIRIGE BTI ─────────────────────────────────────────────────────────
export const DIRECTOR = {
  nombre: 'José M. Castillo',
  cargo: 'Director de BTI',
  foto: '/assets/director-etna.webp',
  fotoAlt: 'José M. Castillo, director de BTI, interviniendo en un acto en la Comisión Europea',
  titular: 'José M. Castillo — Director de BTI',
  claim: '30 años ayudando a que las empresas funcionen mejor. Ahora quiere hacerlo desde su pueblo.',
  // Versión web (en pantalla)
  bio: [
    'José M. Castillo lleva más de 30 años ayudando a empresas de todo el mundo a organizarse mejor: que los productos lleguen a tiempo, que nada falte y que nada sobre. Trabajó para Nestlé —donde dirigió la implantación de su sistema de planificación en Latinoamérica con un equipo de 12 consultores— y para compañías como Tata Steel, FrieslandCampina y Fugro.',
    'También montó su propia empresa: la fundó en Países Bajos en 2013 y la vendió en 2024, al trasladarse a España. Por el camino, la Autoridad del Puerto de Rotterdam le becó para incorporarse a YesDelft y ECE Rotterdam —dos de las mejores escuelas de Europa para empresas que empiezan— y captó financiación local y fondos europeos. El camino que BTI propone, él ya lo ha recorrido.',
    'Fue además profesor en la Universidad de Rotterdam, donde dirigió el Rebel Minor Program, ayudando a estudiantes a transformar sus ideas en negocios. Eligió Boadilla para vivir y aquí fundó OSI Global Consulting, hoy alojada en el Centro de Empresas Municipal.',
  ],
  // Versión larga (PDF / dosier) — estructurada
  intro: 'José M. Castillo ha hecho tres trabajos en su vida, y los tres sirven para dirigir una incubadora.',
  bioLargo: [
    { fase: 'Primero', t: 'Ayudó a empresas muy grandes', d: 'Durante más de 30 años ha liderado proyectos internacionales de transformación y excelencia operativa. Entre ellos, dirigió en América la implantación de modelos avanzados de planificación para Nestlé, coordinando un equipo de 12 consultores y más de 100 planificadores. Su experiencia se centra en diseñar sistemas que ayudan a las organizaciones a decidir qué fabricar, cuánto y cuándo, optimizando recursos y garantizando el suministro eficiente de productos a gran escala.' },
    { fase: 'También', t: 'Montó su propia empresa', d: 'La fundó en Países Bajos en 2013 y la vendió con éxito en 2024, cuando se trasladó a España. Por el camino, la Autoridad del Puerto de Rotterdam le becó en 2018 para entrar en YesDelft —la incubadora de la Universidad Técnica de Delft— y trabajar con ECE Rotterdam (Erasmus Centre for Entrepreneurship), y captó financiación local y fondos de la Unión Europea. El camino que BTI propone a las startups de Boadilla, él ya lo ha recorrido.' },
    { fase: 'Y enseñó', t: 'Dirigiendo un programa de emprendimiento', d: 'Durante cuatro años, en la Rotterdam University of Applied Sciences, impartió clases de cadena de suministro, supervisó prácticas y tesis, y dirigió el Rebel Minor Program, ayudando a estudiantes a transformar sus ideas en negocios. Las dos metodologías que BTI aplica —la de YesDelft / ECE Rotterdam y el enfoque Rebel— no salen de un manual: su director las vivió como emprendedor o las dirigió como profesor.' },
    { fase: 'Hoy', t: 'Al servicio de Boadilla del Monte', d: 'Vive en Boadilla del Monte, donde en 2025 fundó OSI Global Consulting —alojada en el Centro de Empresas Municipal—, dedicada a la consultoría de procesos y sistemas. Ese mismo año completó un Máster en Inteligencia Artificial (Universidad Americana en Europa · EOI). Conoce el ecosistema emprendedor de Boadilla desde dentro —porque su propia empresa creció en él— y ahora lo pone al servicio de su municipio: convertir buenas ideas en empresas y empleo, y demostrarlo con números.' },
  ],
  trayectoria: 'Lead Solution Architect (Nestlé LATAM, 6 mercados · 12 consultores · 100+ planificadores) · Implantaciones OMP/SAP/IFS en FrieslandCampina, Tata Steel, Cooperl, Mitsubishi Chemical y Fugro · Fundador de su empresa en Países Bajos (2013–2024) · Incubación en YesDelft y ECE Rotterdam, becado por la Autoridad del Puerto de Rotterdam (2018) · Senior Lecturer y director del Rebel Minor Program (Rotterdam University of Applied Sciences) · Máster en Inteligencia Artificial (Universidad Americana en Europa · EOI, 2025) · Fundador de OSI Global Consulting, Boadilla del Monte (2025).',
}

// ── 12 · INVERSIÓN ──────────────────────────────────────────────────────────
export const INVERSION = {
  fee: '140.000 €',
  periodo: '/ año',
  anios: 3,
  total: '420.000 €',
  porHab: '2 €',
  porHabLabel: 'por habitante y año',
  base: 'sobre 67.964 habitantes',
  modeloTitulo: 'Modelo escalable por años',
  modeloSub: 'Fee fijo de 140.000 €/año durante 3 años (420.000 € en total). El importe es constante: el impacto crece apalancando cofinanciación europea, no subiendo el fee.',
  puntos: [
    'Fee fijo de 140.000 €/año durante 3 años.',
    'Cada anualidad ≤ 140.000 € habilita el procedimiento abierto simplificado.',
    'Importe constante: justificación sencilla, sin motivar incrementos interanuales.',
    'El impacto se apalanca con cofinanciación europea (beneficiario: Ayuntamiento), no con un fee mayor.',
  ],
  contratacion: 'Contrato de servicios, licitado anualmente por procedimiento abierto simplificado (umbral 140.000 € desde 1/1/2026; SARA en 216.000 €).',
  cautela: 'Cautela jurídica (no opcional): licitar año a año un servicio continuado puede leerse como fraccionamiento (art. 99.2 LCSP) o cálculo incompleto del valor estimado (art. 101 LCSP). Exige informe jurídico municipal. Alternativa: contrato plurianual único de 420.000 € (más robusto, pero con regulación armonizada).',
}

// Evolución del programa con fee constante (140.000 €)
export const EVOLUCION = [
  { anio: 'Año 1', fee: '140.000 €', hito: 'Puesta en marcha · 1 cohorte · 6 startups' },
  { anio: 'Año 2', fee: '140.000 €', hito: '2 cohortes · 12 startups acumuladas · convenios universitarios' },
  { anio: 'Año 3', fee: '140.000 €', hito: '18 startups · innovación abierta y apalancamiento de fondos' },
]

// Gastos por partida del fee anual (orientativo; suma 140.000 €)
export const GASTOS_PARTIDA = [
  { partida: 'Dirección y gestión del hub', importe: '50.000 €' },
  { partida: 'Mentoría y programa de aceleración', importe: '42.000 €' },
  { partida: 'Comunicación, eventos y captación', importe: '20.000 €' },
  { partida: 'Seguimiento, KPIs y reporting trimestral', importe: '16.000 €' },
  { partida: 'Operación y gastos generales', importe: '12.000 €' },
]
export const GASTOS_TOTAL = '140.000 €'

// Calculadora coste/habitante (fee fijo)
export const CALC = {
  fee: 140000,
  boadilla: 67964,
  presets: [
    { label: 'Boadilla', pob: 67964 },
    { label: '50.000 hab', pob: 50000 },
    { label: '100.000 hab', pob: 100000 },
    { label: '150.000 hab', pob: 150000 },
  ],
}

// ── 13 · FAQ ────────────────────────────────────────────────────────────────
export const FAQ = [
  { q: '¿No es un fraccionamiento ilícito del contrato?', a: 'Es la cautela clave y se aborda de frente: la vía anual exige un informe jurídico municipal que justifique que cada anualidad es autónoma (arts. 99.2 y 101 LCSP). La alternativa es un contrato plurianual único de 420.000 € con regulación armonizada.' },
  { q: '¿El operador toma equity en las empresas?', a: 'No. Es un contrato de servicios remunerado con un fee; el operador no toma equity (arts. 102 y 64 LCSP). Un vehículo de coinversión bajo la Ley 22/2014 sería una evolución opcional futura, separada del contrato.' },
  { q: '¿Qué pasa si no se cumplen los KPIs?', a: 'Hay componente variable por KPIs y dashboard trimestral. Si a 18 meses la supervivencia cae <60 % o la ocupación <50 %, se revisa modelo y operador. El Ayuntamiento no queda atado a un programa que no rinde.' },
  { q: '¿Por qué un operador externo y no los técnicos municipales?', a: 'Un operador especializado ejecuta mejor que un modelo administrativo, sin que el Ayuntamiento asuma estructura fija. Es el modelo de CIEM Zaragoza, Las Rozas Innova y Promálaga.' },
  { q: '¿Por qué ese importe de fee y no más?', a: 'El fee anual se mantiene bajo el umbral del procedimiento abierto simplificado (ágil), y el impacto se apalanca con cofinanciación europea cuyo beneficiario es el Ayuntamiento, no con un fee mayor. Equivale a 2 € por habitante y año.' },
  { q: '¿Quién es el beneficiario de los fondos europeos?', a: 'El Ayuntamiento. Una SL privada no titulariza FEDER/INCYDE/EDUSI; el operador redacta y justifica las ayudas. La operación del hub y la inversión que captan las startups se contabilizan por separado.' },
  { q: '¿No duplica BTI lo que ya hace el CEM y los programas municipales?', a: 'No: BTI no sustituye el CEM ni los programas existentes; los ordena en un itinerario único con cohortes, mentoring especializado, Demo Day y cuadro de mando municipal. Aporta la capa de programa estructurado y medición auditable que hoy falta.' },
  { q: '¿Por qué no montar un vivero propio?', a: 'Un vivero municipal propio cuesta 300.000–800.000 €/año y no arranca antes de 18–24 meses; BTI arranca en 90 días por un fee fijo y sin estructura fija, con colaboración revisable año a año.' },
  { q: '¿Qué obtiene el ciudadano?', a: 'Empleo cualificado, empresas tecnológicas que se instalan y crecen en el municipio, captación de fondos europeos para el Ayuntamiento y posicionamiento de Boadilla como referente tecnológico —todo por 2 € por habitante y año.' },
  { q: '¿Hay permanencia o el Ayuntamiento queda atado?', a: 'No. El contrato se licita anualmente por procedimiento abierto simplificado; cada anualidad es revisable y está condicionada al cumplimiento de KPIs. Si a 18 meses no rinde, se revisa modelo y operador.' },
  { q: '¿Qué papel tiene la universidad?', a: 'Forma parte del Comité Estratégico de triple hélice (Ayuntamiento + universidad + empresa) y aporta talento, investigación y transferencia. Los KPIs incluyen convenios universidad-empresa (3/6/9 a tres años).' },
]

// ── 14 · CIERRE ─────────────────────────────────────────────────────────────
export const CIERRE = {
  sub: 'Por 2 € por habitante y año, Boadilla puede dotarse de una infraestructura propia de innovación.',
  acuerdos: [
    'Aprobar la memoria y dotar el fee anual (contrato de servicios con KPIs).',
    'Informe jurídico sobre la licitación anual y designar al Ayuntamiento beneficiario de FEDER/EDUSI/INCYDE.',
    'Constituir el Comité Estratégico y confirmar el calendario del Año 1 (sede en el CEM).',
  ],
}

// ── 15 · FUENTES Y NOTAS ─────────────────────────────────────────────────────
export const CAVEATS = [
  'OSI Global Consulting (SL) no es beneficiario directo de FEDER/INCYDE/EDUSI: la operación del hub pivota sobre el Ayuntamiento.',
  'La licitación anual requiere informe jurídico municipal (fraccionamiento, art. 99.2; valor estimado, art. 101 LCSP). Es la cautela más importante.',
  'Confirmar el IVA del fee con Intervención: el umbral del procedimiento simplificado es IVA excluido.',
  'Los KPIs son estimaciones calibradas contra casos reales, no garantías; el Año 3 se ha moderado por el fee plano.',
  'Empleo de la Ciudad Grupo Santander («casi 13.000»): prensa corporativa 2024, no auditado.',
  'CIEM Zaragoza: supervivencia 60-90 % según informe y año; contrastar antes de fijar metas.',
  'Convocatorias (Neotec, INCYDE, CM): anuales y cambiantes; cifras de 2025 a re-confirmar.',
  'Fuga de talento: cifras muy variables según fuente (~61.000 a ~400.000). Se citan ambos extremos por transparencia.',
  'Talento internacional residente (~300.000): fuentes sectoriales, no registro oficial; la cuota en Boadilla no está cuantificada (argumento cualitativo).',
]
export const FUENTES = [
  'INE — Atlas de Renta 2023; DIRCE 2025; Censo 2021; I+D 2024.',
  'Fundación INCYDE — cofinanciación FEDER de incubadoras.',
  'CDTI Neotec; ENISA — financiación a startups.',
  'LCSP (Ley 9/2017) arts. 64, 99, 101, 102; umbrales SARA 2026.',
  'LBRL art. 86; Ley 22/2014 (capital-riesgo); Ley 7/2020 (sandbox); Reglamento (UE) 2023/2831 (de minimis).',
  'Casos: CIEM Zaragoza, Las Rozas Innova, Promálaga, La Nave, BlueChem, Gijón Invierte.',
]
export const ANEXO = {
  t: 'Anexo · Evolución opcional: vehículo de coinversión con equity',
  d: 'No forma parte del arranque. El equity no cabe en el contrato de servicios; requeriría un vehículo de capital-riesgo (Ley 22/2014) con gestión acreditada por la CNMV y expediente del art. 86 LBRL. Precedentes: Gijón Invierte, SODERCAN, Seed Capital Bizkaia.',
}

// ──────────────────────────────────────────────────────────────────────────
// SECCIONES RECUPERADAS DEL DISEÑO ANTERIOR · reescritas al modelo fee fijo
// (sin equity ni «capital semilla»; cifras alineadas a la Memoria).
// ──────────────────────────────────────────────────────────────────────────

// ── EL ECOSISTEMA DE BOADILLA ───────────────────────────────────────────────
export const ECOSISTEMA = {
  claim: 'Boadilla ya tiene la base. BTI la convierte en sistema.',
  intro: 'BTI no sustituye nada: ordena, intensifica y conecta los recursos que ya existen, y tiende puentes con las incubadoras del entorno.',
  recursos: [
    { t: 'Centro de Empresas Municipal (CEM)', d: 'Vivero con despachos y puestos a precios reducidos; selección trimestral de proyectos.' },
    { t: 'Club de Emprendedores', d: 'Formación gratuita, networking y sinergias entre emprendedores, en el CEM.' },
    { t: 'La Ruta del Emprendedor', d: 'Talleres prácticos de creación e impulso de negocios.' },
    { t: 'Semana del Emprendedor', d: 'Evento anual con metodologías ágiles, MVP en 15 días y sesiones mastermind.' },
    { t: 'Asesoramiento empresarial', d: 'Orientación 1:1 gratuita para puesta en marcha y consolidación.' },
    { t: 'Clúster de Computación Cuántica', d: 'Primer clúster de este tipo en España (sede en Boadilla desde 2025): startups cuánticas, ordenador cuántico educativo y red de empresas, universidades y centros de investigación.', star: true },
  ],
  flujo: {
    recursos: ['CEM', 'Club', 'Ruta', 'Semana', 'Asesoría', 'Clúster Cuántico'],
    capa: 'Itinerario · cohortes · mentores',
    resultados: ['Demo Day', 'KPIs', 'Dashboard municipal'],
    quote: 'BTI no sustituye nada: ordena, intensifica y conecta lo que ya existe.',
  },
  tabla: [
    { elemento: 'Espacio físico', hoy: 'CEM con despachos y puestos a precios reducidos, selección trimestral', bti: 'Programa que prioriza proyectos del CEM para las cohortes, con criterios de selección y seguimiento por KPIs' },
    { elemento: 'Formación', hoy: 'Club, Ruta y Semana del Emprendedor, con talleres puntuales (algunos Lean/MVP)', bti: 'Cadena de módulos Lean Startup que encaja los talleres existentes en un itinerario completo y auditable' },
    { elemento: 'Acompañamiento 1:1', hoy: 'Asesoramiento empresarial general (trámites, forma jurídica)', bti: 'Mentoring especializado en tech/IA/cuántica, con horas asignadas y objetivos por módulo' },
    { elemento: 'Innovación avanzada', hoy: 'Clúster de Computación Cuántica con foco en generación de startups', bti: 'Track específico que traduce esa tecnología en modelos de negocio y pilotos con empresas locales' },
    { elemento: 'Programa estructurado', hoy: 'Ecosistema de recursos que funciona de forma distribuida', bti: 'Cohortes anuales con módulos, Demo Day, cuadro de mando municipal y benchmarking regional' },
    { elemento: 'Conexión externa', hoy: 'Cada emprendedor accede por su cuenta a programas regionales', bti: 'Pre-aceleración local, preparación de candidaturas, acompañamiento y reporting del impacto para Boadilla' },
  ],
  track: {
    t: 'Track «Quantum & Deep Tech»',
    d: 'BTI articula un track que usa el Clúster de Computación Cuántica como laboratorio y ancla las startups en Boadilla: espacios del CEM, mentores y pilotos con empresas locales y sectoriales (medicina, logística, finanzas, IA). Es el puente formalizado entre el activo tecnológico de máximo nivel y el tejido empresarial local.',
  },
  complementario: {
    t: 'Complementario con los programas del entorno, no competidor',
    items: [
      { p: 'Incuba / Incuba Plus', o: 'Las Rozas Innova', d: '~5 km · 4 meses · metodología lean · Hub 232.' },
      { p: 'La Nave', o: 'Ayuntamiento de Madrid', d: 'Gratuito, equity-free, innovación urbana.' },
      { p: 'UAM Emprende · Acelera', o: 'Universidad', d: 'Startups universitarias y transferencia de conocimiento.' },
      { p: 'CIEC y programas corporativos', o: 'Sectoriales', d: 'Economía circular, sostenibilidad y retos de empresa.' },
    ],
    notaTitulo: 'Qué hace BTI para las startups',
    nota: 'BTI detecta talento en Boadilla, ayuda a transformar la idea en un modelo de negocio validado, construye el primer MVP y prepara a las startups para salir al mercado, acompañando su evolución y manteniendo el vínculo con el municipio para que empleo, inversión y reputación se queden en Boadilla.',
  },
}

// ── RETORNO PARA EL AYUNTAMIENTO (apalancamiento, sin equity) ────────────────
export const RETORNO = {
  claim: 'No es un gasto: es capital semilla',
  intro: 'Cada 140.000 € de aportación municipal actúan como palanca para movilizar inversión privada y fondos públicos.',
  cards: [
    { t: 'Atracción de startups', d: 'Nuevas empresas tecnológicas que se instalan y crecen en el municipio.' },
    { t: 'Empleo de alta cualificación', d: 'Puestos de valor añadido en logística, IA, eHealth y sostenibilidad.' },
    { t: 'Captación CDTI / ENISA / UE', d: 'Las empresas incubadas acceden a financiación pública nacional y europea.' },
    { t: 'Posicionamiento de Boadilla', d: 'El municipio se posiciona como referente tecnológico del noroeste de Madrid.' },
  ],
  multiplier: 10,
  nota: 'Objetivo de apalancamiento: por cada euro de fee municipal, ~10 € movilizados en inversión privada captada por las startups a 3 años. El detalle, en los KPIs. Es un objetivo evaluable, no una garantía.',
}

// ── QUÉ INCLUYE EL PAQUETE (programa cerrado) ───────────────────────────────
export const PAQUETE = {
  t: 'Un paquete cerrado, sin incertidumbre',
  sub: 'Programa de incubación con fee anual fijo, dashboard municipal incluido y método validado.',
  fee: '140.000 €',
  meta: 'IVA no incluido · 12 meses · 2 cohortes · hasta 12 startups · dashboard municipal incluido',
  incluye: [
    'Programa intensivo de 12 semanas',
    'Red de mentores y expertos',
    'Plataforma + dashboard de impacto',
    'Eventos y Demo Day',
    'Medición y reporting trimestral',
    'Apoyo a captación de fondos públicos',
  ],
  opcionales: ['Venture Builder', 'Innovación abierta', 'Oficina de fondos europeos'],
}

// ── BENCHMARK COSTE/HABITANTE + POR QUÉ BTI ES DISTINTO ──────────────────────
export const BENCH_COSTE = {
  t: 'Cuánto cuesta: benchmark coste/habitante',
  intro: 'En un municipio de ~68.000 habitantes, el coste anual de operar un programa completo de incubación municipal según el modelo:',
  barras: [
    { caso: 'Las Rozas', coste: '> 5 M€/año', detalle: 'Innovación y digitalización (presupuesto global)' },
    { caso: 'Madrid (vivero especializado)', coste: '≈ 0,42 M€/año', detalle: 'Hortaleza: 837.658 € / 24 meses' },
    { caso: 'Promálaga (Málaga)', coste: '1,74 M€', detalle: 'Casa de Socorro · 80 % FEDER (red de 14 incubadoras)' },
    { caso: 'BTI Boadilla', coste: '140.000 €/año', detalle: 'Incubadora especializada · fee fijo', highlight: true },
  ],
  nota: 'El benchmark valora el coste de operar el programa (gestión, mentores, método, medición), no el espacio físico. Boadilla ya dispone del espacio (CEM); BTI aporta el programa que lo activa, sin duplicar la inversión en infraestructura.',
  contexto: [
    { municipio: 'Pozuelo de Alarcón', poblacion: '~89.000', renta: '30.524 €' },
    { municipio: 'Boadilla del Monte', poblacion: '~68.000', renta: '26.668 €', highlight: true },
    { municipio: 'Torrelodones', poblacion: '~25.000', renta: '25.127 €' },
    { municipio: 'Las Rozas de Madrid', poblacion: '~100.000', renta: '24.183 €' },
    { municipio: 'Majadahonda', poblacion: '~74.000', renta: '24.019 €' },
  ],
  contextoNota: 'Fuente: INE / padrón 2025; renta INE 2023. Boadilla obtiene una incubadora especializada por una fracción del coste habitual por habitante.',
}
export const BTI_DISTINTO = {
  t: 'Por qué BTI es distinto',
  sub: 'Brecha de mercado: incubadoras actuales vs BTI',
  filas: [
    { cap: 'Metodología lean y MVP', actuales: '✔', bti: '✔' },
    { cap: 'Especialización sectorial profunda', actuales: '—', bti: '✔' },
    { cap: 'Contrato de servicios con fee cerrado y coste/habitante explícito', actuales: '—', bti: '✔' },
    { cap: 'Dashboard municipal con KPIs políticos y económicos auditables', actuales: '—', bti: '✔' },
    { cap: 'ROI municipal formulado (×10 objetivo)', actuales: '—', bti: '✔' },
  ],
  nota: 'Casi ninguna incubadora se presenta como infraestructura de desarrollo económico con ROI municipal claro. Esa es la brecha que BTI ocupa.',
}

// ── IMPACTO ESPERADO · «Lo que Boadilla podrá presentar públicamente» ────────
export const IMPACTO_ESPERADO = {
  t: 'Lo que Boadilla podrá presentar públicamente',
  sub: 'Indicadores medibles y auditables, alineados con los objetivos municipales de empleo, innovación y desarrollo económico.',
  cards: [
    { icon: 'Rocket', label: 'Startups incubadas', y: { a1: '6', a2: '12', a3: '18' } },
    { icon: 'Briefcase', label: 'Empleo cualificado', y: { a1: '15', a2: '30', a3: '50' } },
    { icon: 'TrendingUp', label: 'Inversión movilizada', y: { a1: '500.000 €', a2: '1,2 M€', a3: '2,5 M€' } },
    { icon: 'Handshake', label: 'Convenios universidad-empresa', y: { a1: '3', a2: '6', a3: '9' } },
  ],
  destacadosNota: 'Metas acumuladas a Año 3 (objetivos evaluables, no garantías).',
  tabla: [
    { ind: 'Startups incubadas', a1: '6', a2: '12', a3: '18' },
    { ind: 'Empleo cualificado', a1: '15', a2: '30', a3: '50' },
    { ind: 'Inversión movilizada', a1: '500.000 €', a2: '1,2 M€', a3: '2,5 M€' },
    { ind: 'Patentes / registros IP', a1: '2', a2: '5', a3: '9' },
    { ind: 'Convenios universidad-empresa', a1: '3', a2: '6', a3: '9' },
    { ind: 'Eventos de innovación', a1: '4', a2: '8', a3: '12' },
  ],
  tablaNota: 'Indicadores reportados en el dashboard municipal con rendición de cuentas trimestral.',
  multiplier: {
    t: 'No es un gasto: es capital semilla',
    sub: 'Cada € municipal actúa como palanca para movilizar inversión privada y fondos públicos (objetivo 1 → 5–10).',
    bars: [
      { label: 'Aportación municipal', value: '420 k€', n: 420 },
      { label: 'Inversión movilizada por startups', value: '2,5 M€', n: 2500, hero: true },
      { label: 'Cofinanciación captada para el Ayuntamiento', value: '0,8 M€', n: 800 },
    ],
  },
  closing: 'BTI ofrece al Ayuntamiento un cuadro de mandos claro: startups, empleo, inversión e innovación reportados de forma trimestral y alineados con los objetivos del municipio.',
}

// ── QUÉ HACEN LOS MEJORES (evidencia, refuerza el benchmark) ─────────────────
export const MEJORES = {
  t: 'Qué hacen los mejores',
  items: [
    { f: 'Incuba / Incuba Plus — Las Rozas Innova', d: 'Programas de ~4 meses con metodología lean (idea → MVP → validación con usuarios), 8 h de mentoring Lean Startup, comunidad quincenal y espacio en Hub 232.' },
    { f: 'La Nave — Ayuntamiento de Madrid', d: 'Incubación gratuita y equity-free: formación en modelo de negocio, expertos en pitch/financiación/marketing y comunidad conectada a retos de ciudad.' },
    { f: 'Buenas prácticas europeas', d: 'Lean Startup como estándar (hipótesis → experimentos → aprendizaje validado → encaje producto-mercado) y KPIs de programa: calidad de candidaturas, engagement y conversión a financiación.' },
  ],
}

// ── ORGANIGRAMA OPERATIVO (gobernanza, estructura externalizada) ─────────────
export const GOBERNANZA_ORG = {
  t: 'Estructura operativa, externalizada',
  comite: 'Comité Estratégico · reunión trimestral',
  ramas: ['Dirección del Programa', 'Incubación', 'Mentores', 'Plataforma y Datos', 'Alianzas'],
  features: ['Estructura ligera y externalizada', 'Rendición de cuentas trimestral', 'Incentivos alineados con resultados', 'Medición auditable'],
}

// ── ESCENARIOS · modelo escalable (alternativa al fee fijo, recuperado) ──────
export const ESCENARIOS = {
  t: 'Modelo escalable por escenarios',
  intro: 'Alternativa al fee fijo. La propuesta base es el contrato de servicios con fee fijo de 140.000 €/año; estos tramos se muestran para comparar el desglose por partidas y lo que obtiene el Ayuntamiento si decidiera dimensionar el programa a otro nivel.',
  items: [
    { label: '80 k€', valorNum: 80000, tag: 'Mínimo viable', partidas: { 'Dirección': 24000, 'Captación': 10000, 'Mentores': 16000, 'Plataforma': 14000, 'Eventos': 10000, 'Medición': 6000 }, valor: 'Piloto reducido: 1 cohorte, 4 startups, dashboard básico.' },
    { label: '140 k€', valorNum: 140000, tag: 'Recomendado', partidas: { 'Dirección': 42000, 'Captación': 18000, 'Mentores': 30000, 'Plataforma': 22000, 'Eventos': 16000, 'Medición': 12000 }, valor: '2 cohortes, hasta 12 startups, dashboard municipal completo y reporting trimestral. Alineado al fee fijo vigente de 140.000 €.' },
    { label: '180 k€', valorNum: 180000, tag: 'Ampliado', partidas: { 'Dirección': 50000, 'Captación': 24000, 'Mentores': 38000, 'Plataforma': 28000, 'Eventos': 24000, 'Medición': 16000 }, valor: 'Innovación abierta, convenios universitarios y más mentores senior.' },
    { label: '250 k€', valorNum: 250000, tag: 'Referencia', partidas: { 'Dirección': 70000, 'Captación': 34000, 'Mentores': 52000, 'Plataforma': 40000, 'Eventos': 32000, 'Medición': 22000 }, valor: 'Hub de referencia: fondo de coinversión y oficina de fondos europeos.' },
  ],
  escalado: ['40 k€', '120 k€', '180 k€', '250 k€'],
  escaladoNota: 'El contrato municipal de 2026 (40.000 €) correspondería a un piloto de medio año; escala a régimen recurrente en 2027. (Tramos del modelo escalable; la propuesta vigente es el fee fijo de 140.000 €.)',
}

// ── KPIs POLÍTICOS E INSTITUCIONALES (complementan los económicos) ───────────
export const KPIS_POLITICOS = [
  { k: 'Posicionamiento del hub', a1: 'Lanzamiento', a2: 'Consolidación', a3: 'Referencia' },
  { k: 'Eventos de innovación', a1: '4', a2: '8', a3: '12' },
  { k: 'Patrocinadores corporativos', a1: '2', a2: '4', a3: '6' },
  { k: 'Coste por habitante', a1: '2 €', a2: '2 €', a3: '2 €' },
  { k: 'Satisfacción de startups', a1: '≥ 80 %', a2: '≥ 85 %', a3: '≥ 85 %' },
]
