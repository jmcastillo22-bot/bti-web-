// ──────────────────────────────────────────────────────────────────────────
// FUENTE ÚNICA DE VERDAD · BTI · Boadilla Tech Innovation Hub
// Todas las cifras derivan EXCLUSIVAMENTE de la Memoria Técnico-Económica.
// Copia concisa y directa. Los KPI son objetivos evaluables, no garantías.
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

// Menú · hitos del arco en orden de scroll. Reto, Modelo y Programa se agrupan en
// «La propuesta» (ancla al inicio del bloque); el resto agrupa sus subsecciones.
export const NAV = [
  { id: 'coste', label: 'Propuesta' },
  { id: 'impacto', label: 'Impacto' },
  { id: 'gobernanza', label: 'Gobernanza' },
  { id: 'inversion', label: 'Inversión' },
  { id: 'faq', label: 'Preguntas' },
]

// ── 1 · HERO (diseño Incubator · cifras validadas) ──────────────────────────
export const HERO = {
  eyebrow: 'Infraestructura municipal de innovación · Boadilla del Monte',
  h1: 'Boadilla convierte talento en empresas, empleo e inversión.',
  sub: 'Infraestructura municipal de innovación que genera empleo cualificado, atrae talento, capta fondos europeos y rinde cuentas al Ayuntamiento cada trimestre.',
  rotate: ['empresas', 'empleo', 'inversión', 'patentes'],
  input: { value: '2 €', label: 'por habitante y año' },
  leverage: '×10', leverageNote: 'por cada € municipal',
  stats: [
    { value: 2.5, format: 'decimal', suffix: ' M€', label: 'Inversión movilizada' },
    { value: 50, format: 'int', label: 'Empleos' },
    { value: 18, format: 'int', label: 'Empresas' },
    { value: 9, format: 'int', label: 'Patentes' },
  ],
  trust: 'Objetivos a 3 años evaluables, no garantías (cuadro de mando municipal). Renta y población: INE y padrón 2025.',
}

// ── 2 · TESIS ───────────────────────────────────────────────────────────────
export const TESIS = {
  claim: 'Boadilla ya tiene los activos. Falta la infraestructura que los convierta en empresas, empleo e inversión.',
  body: 'Renta líder en España, alta concentración de talento, un tejido empresarial dinámico y el primer Clúster de Computación Cuántica de la Comunidad de Madrid sitúan a Boadilla en una posición excepcional. BTI es la infraestructura que captura, activa y escala esos activos y los transforma en valor económico medible para el municipio.',
  resumen: [
    { icon: 'Sparkles', t: 'Condiciones excepcionales', d: 'Renta entre las tres primeras de España, talento cualificado, más de 6.400 empresas y la Ciudad Grupo Santander.' },
    { icon: 'TrendingDown', t: 'Brecha de conversión', d: 'Hoy el talento y el conocimiento se convierten en valor fuera del municipio.' },
    { icon: 'Handshake', t: 'Modelo de servicios', d: 'Contrato con operador especializado, sin participación en capital: retorno medible para Boadilla.' },
    { icon: 'Gauge', t: 'Rendición de cuentas', d: 'Cuota predecible y KPI con informe trimestral al Ayuntamiento.' },
  ],
  mensajes: [
    { t: 'Condiciones excepcionales', d: 'Renta por habitante entre las tres primeras de España, más del 60 % de población con estudios superiores, más de 6.400 empresas y la Ciudad Grupo Santander como ancla corporativa.' },
    { t: 'Falta de conversión', d: 'Hoy el paso del talento y el conocimiento hacia nuevas empresas ocurre de forma dispersa o fuera del municipio. Ese es el coste real de no tener una infraestructura propia.' },
    { t: 'Modelo de servicios', d: 'BTI es un contrato de servicios con un operador especializado, sin participación en el capital de las empresas. El retorno para Boadilla se mide en empresas creadas, empleo cualificado, base fiscal ampliada e inversión anclada en el municipio.' },
    { t: 'Agilidad y rendición de cuentas', d: 'Cuota municipal predecible, licitación por procedimiento simplificado y rendición de cuentas trimestral al Ayuntamiento, con un cuadro de mando de KPI claros y verificables.' },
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
      '2.607 empresas tecnológicas (la cifra más alta de España, +19,1 %).',
      'Más de 1.170 M€ captados en 2025 (36,5 % del total nacional).',
      'Sede del primer Clúster de Computación Cuántica de España: Boadilla.',
    ],
  },
  {
    ambito: 'Boadilla del Monte',
    fuente: 'INE, AEAT, padrón',
    datos: [
      '67.964 habitantes (2025); proyección de 75.000 en 2030.',
      'Renta 3.ª de España (26.668 €); 2.ª por IRPF (70.869 €).',
      '62,1 % con estudios superiores (4.ª de España); 6.433 empresas.',
    ],
  },
]

export const POSICION_MUNICIPAL = [
  { municipio: 'Madrid', base: 'Muy alta', infra: 'La Nave y red de viveros consolidados', implicacion: 'Escala metropolitana de referencia' },
  { municipio: 'Las Rozas', base: 'Muy alta', infra: 'Las Rozas Innova, con presupuesto propio', implicacion: 'Inversión sostenida cercana' },
  { municipio: 'Pozuelo', base: 'Muy alta', infra: 'Modelo Innpar más universidad', implicacion: 'Colaboración ligera' },
  { municipio: 'Zaragoza', base: 'Alta', infra: 'CIEM, factoría de innovación abierta', implicacion: 'Operador especializado' },
  { municipio: 'Boadilla', base: 'Muy alta', infra: 'CEM, programas y clúster cuántico, pero sin infraestructura integral', implicacion: 'La brecha que cierra BTI', highlight: true },
]
export const POSICION_NOTA = 'Boadilla se parece a los municipios que ya despliegan infraestructura propia de innovación. La ausencia de un hub estructurado no refleja falta de potencial, sino un vacío aún sin resolver.'

// ── EL COSTE DE NO ACTUAR (primera sección de contenido) ─────────────────────
export const COSTE = {
  sub: 'Sin infraestructura local de innovación, el valor que generan los activos de Boadilla (talento, renta, tejido empresarial) se materializa fuera del municipio.',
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
  transition: 'A continuación, BTI: la infraestructura que cierra esta brecha.',
}

// ── 5 · QUÉ ES BTI ──────────────────────────────────────────────────────────
export const QUE_ES = {
  def: 'La infraestructura de conversión del municipio: un contrato de servicios que conecta los activos de Boadilla en un itinerario de captación, activación y escalado, con gobernanza de triple hélice.',
  lead: 'BTI conecta lo que Boadilla ya tiene con la infraestructura que falta para convertirlo en empresas, empleo cualificado e inversión anclada en el municipio.',
  conecta: [
    { t: 'Centro de Empresas Municipal', d: 'Sede física que reduce la inversión inicial.' },
    { t: 'Clúster de Computación Cuántica', d: 'Primero de España, con sede en Boadilla: laboratorio de tecnología profunda.', star: true },
    { t: 'Universidades', d: 'Talento, investigación y transferencia.' },
    { t: 'Formación profesional', d: 'Cantera de perfiles técnicos y de emprendimiento local.' },
    { t: 'Empresas tractoras', d: 'Ciudad Grupo Santander: inversión corporativa y proyectos piloto.' },
    { t: 'Redes de inversión', d: 'CDTI, ENISA, inversores ángel y capital riesgo.' },
  ],
  modelo: 'El Ayuntamiento contrata a un operador experto por una cuota fija de gestión.',
  verticales: {
    t: 'Las áreas del programa',
    d: 'BTI es un hub tecnológico generalista que impulsa empresas emergentes y proyectos innovadores en sectores de alto crecimiento, aprovechando los activos estratégicos de Boadilla del Monte.',
    chipsLabel: 'Áreas prioritarias:',
    chips: ['Fintech', 'Deeptech', 'Computación cuántica', 'Inteligencia Artificial', 'Sostenibilidad'],
    cierre: 'Más que especializarse en una sola industria, BTI crea la infraestructura para que las tecnologías del futuro generen empleo, inversión y crecimiento en Boadilla.',
  },
}
export const PROCESO = [
  { n: 1, t: 'Descubrimiento', d: 'Captación y validación del problema.' },
  { n: 2, t: 'Validación', d: 'Modelo de negocio e hipótesis críticas.' },
  { n: 3, t: 'Producto y pilotos', d: 'Producto mínimo viable y pilotos locales.' },
  { n: 4, t: 'Aceleración', d: 'Programa, rentabilidad unitaria y financiación.' },
  { n: 5, t: 'Impacto', d: 'Cada empresa enlazada con los KPI municipales.' },
]

// ── 6 · CÓMO FUNCIONA ───────────────────────────────────────────────────────
export const PIPELINE = [
  { n: 1, t: 'Descubrimiento', d: 'Captación de proyectos locales y validación del problema con usuarios reales.' },
  { n: 2, t: 'Validación', d: 'Modelo de negocio e hipótesis críticas priorizadas por riesgo.' },
  { n: 3, t: 'Producto y pilotos', d: 'Producto mínimo viable y pilotos con empresas locales; el Clúster Cuántico como laboratorio.' },
  { n: 4, t: 'Aceleración', d: 'Programa EBN, rentabilidad unitaria y preparación de financiación (CDTI, ENISA).' },
  { n: 5, t: 'Impacto', d: 'Cada empresa enlazada con los KPI municipales e integrada en el cuadro de mando.' },
]
export const PIPELINE_NOTA = 'Metodología EBN/UE y Lean Startup. La selección prioriza la calidad de las candidaturas sobre el volumen.'

export const PRINCIPIOS = [
  { t: 'Foco', d: 'Áreas concretas: cuántica y fintech, no espacio compartido genérico.' },
  { t: 'Triple hélice', d: 'Ayuntamiento, universidad y empresa.' },
  { t: 'Medición', d: 'KPI claros y revisables.' },
  { t: 'Apalancamiento', d: 'El presupuesto atrae fondos externos, no los sustituye.' },
  { t: 'Operador profesional', d: 'Mejor ejecución que un modelo administrativo.' },
]

// ── MÉTODO BTI · el programa, módulo a módulo ───────────────────────────────
export const METODO = [
  { n: 1, t: 'Descubrimiento del problema', o: '15 a 20 entrevistas reales por proyecto.', ent: ['Matriz de hipótesis', 'Cinco hallazgos principales', 'Entrevistas documentadas'], kpi: '% de entrevistas que confirman el problema' },
  { n: 2, t: 'Propuesta de valor y modelo de negocio', o: 'Lienzo de modelo de negocio e hipótesis críticas priorizadas por riesgo.', ent: ['Lienzo completo', 'Propuesta de valor en una frase'], kpi: 'Hipótesis definidas y priorizadas' },
  { n: 3, t: 'Experimentos y producto mínimo (Construir)', o: 'El experimento más simple que valide la hipótesis clave.', ent: ['Producto mínimo accesible (dirección web o demostración)', 'Experimento con umbral de éxito'], kpi: 'Tiempo de idea a producto mínimo; conversión a la acción objetivo' },
  { n: 4, t: 'Validación de mercado y primeras ventas (Medir)', o: 'Ofertas piloto y precio de lanzamiento.', ent: ['Primera factura o contrato piloto', 'Panel de métricas', 'Testimonios'], kpi: 'Clientes de pago o pilotos e ingresos iniciales' },
  { n: 5, t: 'Rentabilidad unitaria y financiación', o: 'Números reales y mapa de fuentes (CDTI, ENISA, UE, inversores ángel, empresas).', ent: ['Hoja de rentabilidad unitaria', 'Resumen de preparación para la inversión'], kpi: 'Margen unitario claro; financiadores contactados' },
  { n: 6, t: 'Impacto e informe municipal', o: 'Cada empresa enlazada con los KPI del Ayuntamiento.', ent: ['Ficha de impacto por empresa', 'Datos integrados en el cuadro de mando', 'Casos listos para prensa'], kpi: 'Empleo e inversión informados; notas de prensa' },
  { n: 7, t: 'Escalado, alianzas y comunidad (Aprender)', o: 'Hoja de ruta a 12 o 24 meses y pilotos con grandes empresas.', ent: ['Hoja de ruta de escalado', 'Uno o dos acuerdos corporativos por cohorte', 'Lecciones aprendidas'], kpi: 'Empresas que pasan a aceleración o inversión' },
]
export const EMBUDO = [
  { etapa: 'Candidaturas', valor: 50, nota: 'más de 50 recibidas' },
  { etapa: 'Preseleccionadas', valor: 20, nota: '≈ 20' },
  { etapa: 'Finalistas', valor: 10, nota: '≈ 10' },
  { etapa: 'Seleccionadas', valor: 6, nota: '6 por cohorte' },
]
export const COHORTE_MIX = [
  { q: '2-3', s: 'Cadena de suministro', max: 3 },
  { q: '1-2', s: 'IA / Fintech', max: 2 },
  { q: '1', s: 'Salud digital', max: 1 },
  { q: '1-2', s: 'Sostenibilidad', max: 2 },
]
export const COHORTE_NOTA = 'El filtro prioriza la calidad técnica de las candidaturas sobre el volumen: de más de 50 candidaturas a 6 empresas seleccionadas por cohorte.'

// ── Vivero propio frente a BTI (modelo financiero) ──────────────────────────
export const VIVERO = [
  { dim: 'Coste anual', propio: '300.000 a 800.000 €', bti: '140.000 € (cuota fija)' },
  { dim: 'Puesta en marcha', propio: '18 a 24 meses', bti: '90 días', destacado: true },
  { dim: 'Personal municipal', propio: 'Equipo propio a contratar', bti: 'Sin estructura fija' },
  { dim: 'Riesgo', propio: 'Inversión hundida', bti: 'Colaboración revisable año a año' },
]
export const VIVERO_NOTA = 'Un vivero municipal propio no llega antes del fin de la legislatura; BTI arranca en 90 días con coste cerrado y sin estructura fija.'

// ── Trayectoria financiera a 3 años (cuota constante frente a cofinanciación) ─
export const TRAYECTORIA = [
  { year: 'Año 1', fee: 140, cofin: 100, neto: 40 },
  { year: 'Año 2', fee: 140, cofin: 400, neto: -260 },
  { year: 'Año 3', fee: 140, cofin: 800, neto: -660 },
]
export const TRAYECTORIA_NOTA = 'La cuota municipal es constante (140 k€/año). La cofinanciación captada para el Ayuntamiento (FEDER/INCYDE) crece hasta superarla: desde el Año 2, lo que BTI capta para el municipio supera lo que cuesta el contrato. El impacto se apalanca con fondos externos, no con una cuota mayor.'

// ── 7 · COMPARATIVA ─────────────────────────────────────────────────────────
export const BENCHMARK = [
  { caso: 'CIEM Zaragoza', poblacion: '~675.000', financiacion: 'Municipal externalizado (cuota)', modelo: 'Pública más operador (Grupo Init)', resultados: 'Más de 200 proyectos; supervivencia 90 % a 3 años; 33 % con patente', highlight: true },
  { caso: 'Las Rozas Innova', poblacion: '~100.000', financiacion: '~3,9 M€ (2025)', modelo: 'Empresa pública municipal', resultados: '48 empresas; más de 24 M€ en ayudas captadas' },
  { caso: 'La Nave (Madrid)', poblacion: '~3,2 M', financiacion: '~7,7 M€ (red de viveros)', modelo: 'Madrid Emprende', resultados: '1.577 proyectos; más de 400 empresas; 124 M€ movilizados' },
  { caso: 'BlueChem (Amberes)', poblacion: '~530.000', financiacion: '~11 M€ total', modelo: 'Colaboración público-privada cofinanciada por la UE', resultados: '4 M€ Ayuntamiento más 3,47 M€ FEDER más 0,87 M€ Flandes' },
  { caso: 'Promálaga (Málaga)', poblacion: '~580.000', financiacion: 'Red de 14 incubadoras', modelo: 'Empresa municipal más FEDER', resultados: 'Casa de Socorro 1,74 M€ (80 % FEDER); ~770 empresas' },
]
export const BENCHMARK_LECTURAS = [
  { t: 'CIEM Zaragoza es la referencia directa', d: 'Incubadora municipal externalizada a un operador, con cuota y sin participación en capital. Supervivencia del 60 al 90 % frente al 7,7 % de media española a 3 años.' },
  { t: 'Las Rozas Innova: escala y advertencia', d: 'Cuestionada en 2025 por derivar su actividad a aparcamientos. Lección: KPI vinculados al contrato desde el primer día.' },
  { t: 'La cofinanciación europea hay que ganársela', d: 'Las ayudas FEDER/INCYDE/EDUSI son competitivas: el ×10 es un objetivo, no un automatismo. La cuota incluye redactar y justificar esas ayudas para el Ayuntamiento.' },
]
export const BENCHMARK_MARQUEE = ['CIEM Zaragoza', 'Las Rozas Innova', 'Innpar', 'La Nave', 'BlueChem', 'Promálaga', 'FEDER · INCYDE', 'CDTI', 'ENISA', 'NextGen EU', 'EBN', 'Triple Hélice']

// ── MODELO DE FINANCIACIÓN · dos fuentes para distinto fin ───────────────────
export const FINANCIACION = {
  intro: 'BTI se sostiene sobre dos fuentes de financiación con fines distintos, que no deben confundirse.',
  fuentes: [
    {
      n: 1,
      t: 'Operación del hub',
      d: 'Cuota de gestión municipal más cofinanciación europea (FEDER/INCYDE/EDUSI), cuyo beneficiario es el Ayuntamiento. Financia al operador, los mentores y el programa.',
      tag: 'Gasto público fiscalizable',
    },
    {
      n: 2,
      t: 'Inversión que captan las empresas',
      d: 'Rondas privadas, préstamos ENISA y ayudas CDTI captados por las empresas incubadas. Es un indicador de impacto del ecosistema, no presupuesto de la incubadora.',
      tag: 'Indicador de impacto, no presupuesto',
    },
  ],
  clave: 'Contrato de servicios con rendición de cuentas trimestral al Ayuntamiento.',
}

// ── 9 · KPI y retorno ───────────────────────────────────────────────────────
export const KPIS = [
  { k: 'Empresas incubadas', a1: '6', a2: '12', a3: '18' },
  { k: 'Empleo generado', a1: '15', a2: '30', a3: '50' },
  { k: 'Inversión movilizada por las empresas', a1: '500.000 €', a2: '1,2 M€', a3: '2,5 M€' },
  { k: 'Patentes / propiedad intelectual', a1: '2', a2: '5', a3: '9' },
  { k: 'Convenios universidad-empresa', a1: '3', a2: '6', a3: '9' },
  { k: 'Cofinanciación captada para el Ayuntamiento', a1: '100.000 €', a2: '400.000 €', a3: '800.000 €' },
  { k: 'Supervivencia de las empresas', a1: '>70 %', a2: '>70 %', a3: '>70 %' },
]
export const KPIS_CHART = {
  years: ['Año 1', 'Año 2', 'Año 3'],
  series: [
    { key: 'startups', label: 'Empresas', color: 'municipal', values: [6, 12, 18] },
    { key: 'empleo', label: 'Empleo', color: 'empleo', values: [15, 30, 50] },
    { key: 'ip', label: 'Patentes / PI', color: 'ip', values: [2, 5, 9] },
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
  'Supervivencia >70 %: conservadora frente al 72 al 90 % de CIEM (frente al 7,7 % de media española).',
  'Proporción de patentes alcanzable: el 33 % de las empresas de CIEM tienen patente.',
  'Inversión movilizada por debajo de La Nave (124 M€), por prudencia.',
  'Metas del Año 3 moderadas para una cuota constante.',
]

// Apalancamiento (derivado de los objetivos de KPI)
export const APALANCAMIENTO = {
  multiplier: 10,
  movilizadaTotal: '4,2 M€',
  cofinanciacionTotal: '1,3 M€',
  nota: 'Objetivo de apalancamiento: por cada euro de cuota municipal, unos 10 € movilizados en inversión privada captada por las empresas a 3 años. Es un objetivo evaluable, no una garantía.',
}

// Gráfico «efecto multiplicador» (barras horizontales, k€ a 3 años)
export const EFECTO_MULT = {
  titulo: 'Efecto multiplicador: 1 € se convierte en 5 a 10 €',
  sub: 'Inversión municipal frente a capital y fondos movilizados en 3 años (k€).',
  axisMax: 2400,
  ticks: [0, 600, 1200, 1800, 2400],
  bars: [
    { name: 'Aportación municipal', valor: 420, color: '#0A3D70' },
    { name: 'Inversión privada captada', valor: 2300, color: '#FBBF24' },
    { name: 'Fondos públicos apalancados', valor: 900, color: '#80A3E5' },
  ],
  banner: 'Objetivo: multiplicar por 5 a 10 la inversión pública municipal.',
}

// ── 10 · PLAN DE EJECUCIÓN (§10) ────────────────────────────────────────────
export const PLAN = [
  { fase: 'Fase 0', periodo: 'Meses 0-6', t: 'Preparación', d: 'Aprobar la memoria, dotar la cuota, redactar el PCAP/PPT, obtener el informe jurídico y constituir el Comité. Sede en el CEM.' },
  { fase: 'Fase 1', periodo: 'Año 1', t: 'Lanzamiento', d: '6 empresas, convenios con 3 universidades y el Clúster. Control: ocupación y supervivencia >70 %, al menos 2 registros de propiedad intelectual.' },
  { fase: 'Fase 2', periodo: 'Año 2', t: 'Consolidación', d: 'Renovación a cuota constante condicionada a KPI; 12 empresas; proyectos FEDER/INCYDE vía Ayuntamiento.' },
  { fase: 'Fase 3', periodo: 'Año 3', t: 'Apalancamiento', d: '18 empresas, 50 empleos, 2,5 M€ movilizados; Informe de Generación de Riqueza.' },
]
export const PLAN_ALERTAS = [
  { tipo: 'Alerta', d: 'Si a 18 meses la supervivencia cae por debajo del 60 % o la ocupación por debajo del 50 %, se revisa el modelo y el operador.' },
  { tipo: 'Éxito', d: 'Si se superan los KPI y se capta cofinanciación recurrente, se evalúa un vehículo de coinversión o una colaboración público-privada estable.' },
]

// ── RIESGOS · acotados a hitos verificables ─────────────────────────────────
export const RIESGOS_SUB = 'Cada riesgo lleva una mitigación concreta, verificable contra un hito, que protege la inversión pública.'
export const RIESGOS = [
  { r: 'Baja captación de empresas', nivel: 'Alto', m: 'Campaña enfocada en el tejido del entorno (6.433 empresas, Ciudad Grupo Santander) y red de universidades y del Clúster Cuántico. La selección prioriza la calidad de las candidaturas sobre el volumen.' },
  { r: 'Dependencia de la cuota municipal', nivel: 'Medio', m: 'Diversificación temprana: cofinanciación FEDER/INCYDE con el Ayuntamiento como beneficiario y patrocinio corporativo desde el Año 1. La cuota atrae fondos externos, no los sustituye.' },
  { r: 'Impacto difícil de justificar ante Intervención', nivel: 'Medio', m: 'Cuadro de mando de doble columna, auditable y trimestral, con KPI vinculados a las cláusulas del operador e Informe de Generación de Riqueza (modelo CIEM).' },
  { r: 'Baja supervivencia de proyectos', nivel: 'Medio', m: 'Validación con clientes reales antes de invertir (Lean Startup / EBN); meta >70 %, conservadora frente al 72 al 90 % de CIEM y el 7,7 % de media española.' },
  { r: 'Riesgo jurídico de fraccionamiento', nivel: 'Medio', m: 'Informe jurídico municipal previo (arts. 99.2 y 101 LCSP); como alternativa, contrato plurianual único de 420.000 € con regulación armonizada.' },
]

// ── RÉDITO MUNICIPAL · lo que gana el Ayuntamiento (sección Impacto y retorno) ─
export const REDITO_SUB = 'Lo que el municipio gana, más allá de los KPI.'
export const REDITO = [
  { t: 'Empleo cualificado anclado en Boadilla', d: 'Puestos de valor añadido que se quedan en el municipio.' },
  { t: 'Inversión privada y europea movilizada', d: 'Capital y fondos captados por las empresas y para el Ayuntamiento.' },
  { t: 'Nueva base fiscal', d: 'Altas de empresas y autónomos en el municipio.' },
  { t: 'Referente regional de innovación', d: 'Boadilla gana posicionamiento propio en el noroeste de Madrid.' },
  { t: 'Aprovechamiento de activos existentes', d: 'Activa el CEM, el Clúster Cuántico y la Ciudad Grupo Santander.' },
  { t: 'Rendición de cuentas trimestral', d: 'Contrato de servicios con seguimiento y control del Ayuntamiento.' },
]

// ── (legacy) RÉDITO POLÍTICO · titulares ilustrativos ───────────────────────
export const PRENSA_SUB = 'Titulares ilustrativos del impacto comunicable del proyecto: el rédito político que Boadilla podrá presentar públicamente.'
export const PRENSA = [
  { cat: 'Economía local', titular: 'Boadilla enciende su fábrica de empresas tecnológicas y se proclama el nuevo polo de innovación del noroeste de Madrid' },
  { cat: 'Inversión', titular: 'Por cada euro municipal, Boadilla moviliza diez en inversión privada para sus empresas' },
  { cat: 'Tecnología profunda', titular: 'El primer Clúster de Computación Cuántica de Madrid encuentra en Boadilla su cantera de empresas' },
]

// ── 11 · GOBERNANZA ─────────────────────────────────────────────────────────
export const GOBERNANZA = {
  comite: ['Ayuntamiento', 'Universidades', 'Empresas'],
  comiteNota: 'Comité Estratégico de triple hélice: define estrategia, selección y evaluación.',
  controles: [
    { t: 'Cuadro de mando de KPI', d: 'Público, trimestral, de doble columna, vinculado a las cláusulas del operador.' },
    { t: 'Control de Intervención', d: 'Fiscalización previa y de resultados; Informe de Generación de Riqueza (modelo CIEM).' },
    { t: 'Remuneración alineada', d: 'Cuota fija más variable por KPI (supervivencia, empleo, inversión apalancada).' },
  ],
  cuadro: {
    title: 'El cuadro de mando municipal',
    desc: 'Cada trimestre, el Ayuntamiento recibe un cuadro de mando con los KPI económicos e institucionales del programa. Así se ve, funcionando, con datos de ejemplo:',
    stats: [
      { v: '18', l: 'Empresas activas' },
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
  titular: 'José M. Castillo, director de BTI',
  claim: '30 años ayudando a que las empresas funcionen mejor. Ahora quiere hacerlo desde su pueblo.',
  // Versión web (en pantalla)
  bio: [
    'José M. Castillo lleva más de 30 años ayudando a empresas de todo el mundo a organizarse mejor: que los productos lleguen a tiempo, que nada falte y que nada sobre. Trabajó para Nestlé, donde dirigió la implantación de su sistema de planificación en Latinoamérica con un equipo de 12 consultores, y para compañías como Tata Steel, FrieslandCampina y Fugro.',
    'También montó su propia empresa: la fundó en Países Bajos en 2013 y la vendió en 2024, al trasladarse a España. Por el camino, la Autoridad del Puerto de Róterdam le becó para incorporarse a YesDelft y ECE Rotterdam, dos de las mejores escuelas de Europa para empresas que empiezan, y captó financiación local y fondos europeos. El camino que BTI propone, él ya lo ha recorrido.',
    'Fue además profesor en la Universidad de Róterdam, donde dirigió el Rebel Minor Program y ayudó a sus estudiantes a transformar sus ideas en negocios. Eligió Boadilla para vivir y aquí fundó OSI Global Consulting, hoy alojada en el Centro de Empresas Municipal.',
  ],
  // Versión larga (PDF / dosier) — estructurada
  intro: 'José M. Castillo ha hecho tres trabajos en su vida, y los tres sirven para dirigir una incubadora.',
  bioLargo: [
    { fase: 'Primero', t: 'Ayudó a empresas muy grandes', d: 'Durante más de 30 años ha liderado proyectos internacionales de transformación y excelencia operativa. Entre ellos, dirigió en América la implantación de modelos avanzados de planificación para Nestlé, coordinando un equipo de 12 consultores y más de 100 planificadores. Su experiencia se centra en diseñar sistemas que ayudan a las organizaciones a decidir qué fabricar, cuánto y cuándo, optimizando recursos y garantizando el suministro eficiente de productos a gran escala.' },
    { fase: 'También', t: 'Montó su propia empresa', d: 'La fundó en Países Bajos en 2013 y la vendió con éxito en 2024, cuando se trasladó a España. Por el camino, la Autoridad del Puerto de Róterdam le becó en 2018 para entrar en YesDelft, la incubadora de la Universidad Técnica de Delft, y trabajar con ECE Rotterdam (Erasmus Centre for Entrepreneurship), y captó financiación local y fondos de la Unión Europea. El camino que BTI propone a las empresas de Boadilla, él ya lo ha recorrido.' },
    { fase: 'Y enseñó', t: 'Dirigiendo un programa de emprendimiento', d: 'Durante cuatro años, en la Rotterdam University of Applied Sciences, impartió clases de cadena de suministro, supervisó prácticas y tesis, y dirigió el Rebel Minor Program, ayudando a sus estudiantes a transformar sus ideas en negocios. Las dos metodologías que BTI aplica, la de YesDelft / ECE Rotterdam y el enfoque Rebel, no salen de un manual: su director las vivió como emprendedor o las dirigió como profesor.' },
    { fase: 'Hoy', t: 'Al servicio de Boadilla del Monte', d: 'Vive en Boadilla del Monte, donde en 2025 fundó OSI Global Consulting, alojada en el Centro de Empresas Municipal y dedicada a la consultoría de procesos y sistemas. Ese mismo año completó un Máster en Inteligencia Artificial (Universidad Americana en Europa · EOI). Conoce el ecosistema emprendedor de Boadilla desde dentro, porque su propia empresa creció en él, y ahora lo pone al servicio de su municipio: convertir buenas ideas en empresas y empleo, y demostrarlo con números.' },
  ],
  trayectoria: 'Lead Solution Architect (Nestlé LATAM, 6 mercados · 12 consultores · más de 100 planificadores) · Implantaciones OMP/SAP/IFS en FrieslandCampina, Tata Steel, Cooperl, Mitsubishi Chemical y Fugro · Fundador de su empresa en Países Bajos (2013-2024) · Incubación en YesDelft y ECE Rotterdam, becado por la Autoridad del Puerto de Róterdam (2018) · Profesor titular y director del Rebel Minor Program (Rotterdam University of Applied Sciences) · Máster en Inteligencia Artificial (Universidad Americana en Europa · EOI, 2025) · Fundador de OSI Global Consulting, Boadilla del Monte (2025).',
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
  modeloSub: 'Cuota fija de 140.000 €/año durante 3 años (420.000 € en total). El importe es constante: el impacto crece apalancando cofinanciación europea, no subiendo la cuota.',
  puntos: [
    'Cuota fija de 140.000 €/año durante 3 años.',
    'Cada anualidad por debajo de 140.000 € habilita el procedimiento abierto simplificado.',
    'Importe constante: justificación sencilla, sin necesidad de motivar incrementos interanuales.',
    'El impacto se apalanca con cofinanciación europea (beneficiario: Ayuntamiento), no con una cuota mayor.',
  ],
  contratacion: 'Contrato de servicios, licitado anualmente por procedimiento abierto simplificado (umbral de 140.000 € desde 1/1/2026; SARA en 216.000 €).',
  cautela: 'Cautela jurídica (no opcional): licitar año a año un servicio continuado puede interpretarse como fraccionamiento (art. 99.2 LCSP) o cálculo incompleto del valor estimado (art. 101 LCSP). Exige informe jurídico municipal. Alternativa: contrato plurianual único de 420.000 € (más robusto, pero con regulación armonizada).',
}

// Evolución del programa con cuota constante (140.000 €)
export const EVOLUCION = [
  { anio: 'Año 1', fee: '140.000 €', hito: 'Puesta en marcha · 1 cohorte · 6 empresas' },
  { anio: 'Año 2', fee: '140.000 €', hito: '2 cohortes · 12 empresas acumuladas · convenios universitarios' },
  { anio: 'Año 3', fee: '140.000 €', hito: '18 empresas · innovación abierta y apalancamiento de fondos' },
]

// Gastos por partida de la cuota anual (orientativo; suma 140.000 €)
export const GASTOS_PARTIDA = [
  { partida: 'Dirección y gestión del hub', importe: '50.000 €' },
  { partida: 'Mentoría y programa de aceleración', importe: '42.000 €' },
  { partida: 'Comunicación, eventos y captación', importe: '20.000 €' },
  { partida: 'Seguimiento, KPI e informe trimestral', importe: '16.000 €' },
  { partida: 'Operación y gastos generales', importe: '12.000 €' },
]
export const GASTOS_TOTAL = '140.000 €'

// Calculadora coste/habitante (cuota fija)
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

// ── 13 · PREGUNTAS FRECUENTES ───────────────────────────────────────────────
export const FAQ = [
  { q: '¿No es un fraccionamiento ilícito del contrato?', a: 'Es la cautela clave y se aborda de frente: la vía anual exige un informe jurídico municipal que justifique que cada anualidad es autónoma (arts. 99.2 y 101 LCSP). La alternativa es un contrato plurianual único de 420.000 € con regulación armonizada.' },
  { q: '¿El operador toma participación en las empresas?', a: 'No. Es un contrato de servicios remunerado con una cuota; el operador no toma participación en el capital (arts. 102 y 64 LCSP). Un vehículo de coinversión bajo la Ley 22/2014 sería una evolución opcional futura, separada del contrato.' },
  { q: '¿Qué pasa si no se cumplen los KPI?', a: 'Hay componente variable por KPI y cuadro de mando trimestral. Si a 18 meses la supervivencia cae por debajo del 60 % o la ocupación por debajo del 50 %, se revisa el modelo y el operador. El Ayuntamiento no queda atado a un programa que no rinde.' },
  { q: '¿Por qué un operador externo y no los técnicos municipales?', a: 'Un operador especializado ejecuta mejor que un modelo administrativo, sin que el Ayuntamiento asuma estructura fija. Es el modelo de CIEM Zaragoza, Las Rozas Innova y Promálaga.' },
  { q: '¿Por qué ese importe de cuota y no más?', a: 'La cuota anual se mantiene por debajo del umbral del procedimiento abierto simplificado (ágil), y el impacto se apalanca con cofinanciación europea cuyo beneficiario es el Ayuntamiento, no con una cuota mayor. Equivale a 2 € por habitante y año.' },
  { q: '¿Quién es el beneficiario de los fondos europeos?', a: 'El Ayuntamiento. Una sociedad limitada privada no titulariza FEDER/INCYDE/EDUSI; el operador redacta y justifica las ayudas. La operación del hub y la inversión que captan las empresas se contabilizan por separado.' },
  { q: '¿No duplica BTI lo que ya hacen el CEM y los programas municipales?', a: 'No: BTI no sustituye el CEM ni los programas existentes; los ordena en un itinerario único con cohortes, mentoría especializada, jornada de presentación y cuadro de mando municipal. Aporta la capa de programa estructurado y medición auditable que hoy falta.' },
  { q: '¿Por qué no montar un vivero propio?', a: 'Un vivero municipal propio cuesta de 300.000 a 800.000 €/año y no arranca antes de 18 a 24 meses; BTI arranca en 90 días por una cuota fija y sin estructura fija, con colaboración revisable año a año.' },
  { q: '¿Qué obtiene el ciudadano?', a: 'Empleo cualificado, empresas tecnológicas que se instalan y crecen en el municipio, captación de fondos europeos para el Ayuntamiento y el posicionamiento de Boadilla como referente tecnológico, todo por 2 € por habitante y año.' },
  { q: '¿Hay permanencia o el Ayuntamiento queda atado?', a: 'No. El contrato se licita anualmente por procedimiento abierto simplificado; cada anualidad es revisable y está condicionada al cumplimiento de KPI. Si a 18 meses no rinde, se revisa el modelo y el operador.' },
  { q: '¿Qué papel tiene la universidad?', a: 'Forma parte del Comité Estratégico de triple hélice (Ayuntamiento, universidad y empresa) y aporta talento, investigación y transferencia. Los KPI incluyen convenios universidad-empresa (3/6/9 a tres años).' },
]

// ── 14 · CIERRE ─────────────────────────────────────────────────────────────
export const CIERRE = {
  sub: 'Por 2 € por habitante y año, Boadilla puede dotarse de una infraestructura propia de innovación.',
  acuerdos: [
    'Aprobar la memoria y dotar la cuota anual (contrato de servicios con KPI).',
    'Informe jurídico sobre la licitación anual y designar al Ayuntamiento beneficiario de FEDER/EDUSI/INCYDE.',
    'Constituir el Comité Estratégico y confirmar el calendario del Año 1 (sede en el CEM).',
  ],
}

// ── 15 · FUENTES Y NOTAS ─────────────────────────────────────────────────────
export const CAVEATS = [
  'OSI Global Consulting (SL) no es beneficiario directo de FEDER/INCYDE/EDUSI: la operación del hub pivota sobre el Ayuntamiento.',
  'La licitación anual requiere informe jurídico municipal (fraccionamiento, art. 99.2; valor estimado, art. 101 LCSP). Es la cautela más importante.',
  'Confirmar el IVA de la cuota con Intervención: el umbral del procedimiento simplificado es IVA excluido.',
  'Los KPI son estimaciones calibradas contra casos reales, no garantías; el Año 3 se ha moderado por la cuota constante.',
  'Empleo de la Ciudad Grupo Santander («casi 13.000»): prensa corporativa 2024, no auditado.',
  'CIEM Zaragoza: supervivencia del 60 al 90 % según informe y año; contrastar antes de fijar metas.',
  'Convocatorias (Neotec, INCYDE, CM): anuales y cambiantes; cifras de 2025 a reconfirmar.',
  'Fuga de talento: cifras muy variables según fuente (de ~61.000 a ~400.000). Se citan ambos extremos por transparencia.',
  'Talento internacional residente (~300.000): fuentes sectoriales, no registro oficial; la cuota en Boadilla no está cuantificada (argumento cualitativo).',
]
export const FUENTES = [
  'INE — Atlas de Renta 2023; DIRCE 2025; Censo 2021; I+D 2024.',
  'Fundación INCYDE — cofinanciación FEDER de incubadoras.',
  'CDTI Neotec; ENISA — financiación a empresas emergentes.',
  'LCSP (Ley 9/2017) arts. 64, 99, 101, 102; umbrales SARA 2026.',
  'LBRL art. 86; Ley 22/2014 (capital riesgo); Ley 7/2020 (entorno de pruebas); Reglamento (UE) 2023/2831 (de minimis).',
  'Casos: CIEM Zaragoza, Las Rozas Innova, Promálaga, La Nave, BlueChem, Gijón Invierte.',
]
export const ANEXO = {
  t: 'Anexo · Evolución opcional: vehículo de coinversión con participación en capital',
  d: 'No forma parte del arranque. La participación en capital no cabe en el contrato de servicios; requeriría un vehículo de capital riesgo (Ley 22/2014) con gestión acreditada por la CNMV y expediente del art. 86 LBRL. Precedentes: Gijón Invierte, SODERCAN, Seed Capital Bizkaia.',
}

// ──────────────────────────────────────────────────────────────────────────
// SECCIONES RECUPERADAS DEL DISEÑO ANTERIOR · reescritas al modelo de cuota fija
// (sin participación en capital ni «capital semilla»; cifras alineadas a la Memoria).
// ──────────────────────────────────────────────────────────────────────────

// ── EL ECOSISTEMA DE BOADILLA ───────────────────────────────────────────────
export const ECOSISTEMA = {
  claim: 'Boadilla ya tiene la base. BTI la convierte en sistema.',
  intro: 'BTI no sustituye nada: ordena, intensifica y conecta los recursos que ya existen, y tiende puentes con las incubadoras del entorno.',
  recursos: [
    { t: 'Centro de Empresas Municipal (CEM)', d: 'Vivero con despachos y puestos a precios reducidos; selección trimestral de proyectos.' },
    { t: 'Club de Emprendedores', d: 'Formación gratuita, contactos y sinergias entre emprendedores, en el CEM.' },
    { t: 'La Ruta del Emprendedor', d: 'Talleres prácticos de creación e impulso de negocios.' },
    { t: 'Semana del Emprendedor', d: 'Evento anual con metodologías ágiles, producto mínimo viable en 15 días y sesiones de mentoría grupal.' },
    { t: 'Asesoramiento empresarial', d: 'Orientación individual gratuita para puesta en marcha y consolidación.' },
    { t: 'Clúster de Computación Cuántica', d: 'Primer clúster de este tipo en España (sede en Boadilla desde 2025): empresas cuánticas, ordenador cuántico educativo y red de empresas, universidades y centros de investigación.', star: true },
  ],
  flujo: {
    recursos: ['CEM', 'Club', 'Ruta', 'Semana', 'Asesoría', 'Clúster Cuántico'],
    capa: 'Itinerario · cohortes · mentores',
    resultados: ['Jornada de presentación', 'KPI', 'Cuadro de mando municipal'],
    quote: 'BTI no sustituye nada: ordena, intensifica y conecta lo que ya existe.',
  },
  tabla: [
    { elemento: 'Espacio físico', hoy: 'CEM con despachos y puestos a precios reducidos, selección trimestral', bti: 'Programa que prioriza proyectos del CEM para las cohortes, con criterios de selección y seguimiento por KPI' },
    { elemento: 'Formación', hoy: 'Club, Ruta y Semana del Emprendedor, con talleres puntuales (algunos sobre Lean Startup y producto mínimo)', bti: 'Cadena de módulos Lean Startup que encaja los talleres existentes en un itinerario completo y auditable' },
    { elemento: 'Acompañamiento individual', hoy: 'Asesoramiento empresarial general (trámites, forma jurídica)', bti: 'Mentoría especializada en tecnología, IA y cuántica, con horas asignadas y objetivos por módulo' },
    { elemento: 'Innovación avanzada', hoy: 'Clúster de Computación Cuántica con foco en la generación de empresas', bti: 'Itinerario que traduce esa tecnología en modelos de negocio y pilotos con empresas locales' },
    { elemento: 'Programa estructurado', hoy: 'Ecosistema de recursos que funciona de forma distribuida', bti: 'Cohortes anuales con módulos, jornada de presentación, cuadro de mando municipal y comparativa regional' },
    { elemento: 'Conexión externa', hoy: 'Cada emprendedor accede por su cuenta a programas regionales', bti: 'Preaceleración local, preparación de candidaturas, acompañamiento e informe del impacto para Boadilla' },
  ],
  track: {
    t: 'Itinerario «Cuántica y deep tech»',
    d: 'BTI articula un itinerario que usa el Clúster de Computación Cuántica como laboratorio y ancla las empresas en Boadilla: espacios del CEM, mentores y pilotos con empresas locales y sectoriales (medicina, logística, finanzas, IA). Es el puente formalizado entre el activo tecnológico de máximo nivel y el tejido empresarial local.',
  },
  complementario: {
    t: 'Complementario con los programas del entorno, no competidor',
    items: [
      { p: 'Incuba / Incuba Plus', o: 'Las Rozas Innova', d: '~5 km · 4 meses · metodología Lean Startup · Hub 232.' },
      { p: 'La Nave', o: 'Ayuntamiento de Madrid', d: 'Gratuito, sin participación en capital, innovación urbana.' },
      { p: 'UAM Emprende · Acelera', o: 'Universidad', d: 'Empresas universitarias y transferencia de conocimiento.' },
      { p: 'CIEC y programas corporativos', o: 'Sectoriales', d: 'Economía circular, sostenibilidad y retos de empresa.' },
    ],
    notaTitulo: 'Qué hace BTI por las empresas',
    nota: 'BTI detecta talento en Boadilla, ayuda a transformar la idea en un modelo de negocio validado, construye el primer producto mínimo viable y prepara a las empresas para salir al mercado, acompañando su evolución y manteniendo el vínculo con el municipio para que empleo, inversión y reputación se queden en Boadilla.',
  },
}

// ── RETORNO PARA EL AYUNTAMIENTO (apalancamiento, sin participación en capital) ─
export const RETORNO = {
  claim: 'No es un gasto: es una inversión',
  intro: 'Cada 140.000 € de aportación municipal actúan como palanca para movilizar inversión privada y fondos públicos.',
  cards: [
    { t: 'Atracción de empresas', d: 'Nuevas empresas tecnológicas que se instalan y crecen en el municipio.' },
    { t: 'Empleo de alta cualificación', d: 'Puestos de valor añadido en logística, IA, salud digital y sostenibilidad.' },
    { t: 'Captación CDTI / ENISA / UE', d: 'Las empresas incubadas acceden a financiación pública nacional y europea.' },
    { t: 'Posicionamiento de Boadilla', d: 'El municipio se posiciona como referente tecnológico del noroeste de Madrid.' },
  ],
  multiplier: 10,
  nota: 'Objetivo de apalancamiento: por cada euro de cuota municipal, unos 10 € movilizados en inversión privada captada por las empresas a 3 años. El detalle, en los KPI. Es un objetivo evaluable, no una garantía.',
}

// ── QUÉ INCLUYE EL PAQUETE (programa cerrado) ───────────────────────────────
export const PAQUETE = {
  t: 'Un paquete cerrado, sin incertidumbre',
  sub: 'Programa de incubación con cuota anual fija, cuadro de mando municipal incluido y método validado.',
  fee: '140.000 €',
  meta: 'IVA no incluido · 12 meses · 2 cohortes · hasta 12 empresas · cuadro de mando municipal incluido',
  incluye: [
    'Programa intensivo de 12 semanas',
    'Red de mentores y expertos',
    'Plataforma y cuadro de mando de impacto',
    'Eventos y jornada de presentación',
    'Medición e informe trimestral',
    'Apoyo a la captación de fondos públicos',
  ],
  opcionales: ['Constructora de empresas', 'Innovación abierta', 'Oficina de fondos europeos'],
}

// ── COMPARATIVA COSTE/HABITANTE + POR QUÉ BTI ES DISTINTO ────────────────────
export const BENCH_COSTE = {
  t: 'Cuánto cuesta: comparativa por habitante',
  intro: 'En un municipio de unos 68.000 habitantes, el coste anual de operar un programa completo de incubación municipal según el modelo:',
  barras: [
    { caso: 'Las Rozas', coste: '> 5 M€/año', detalle: 'Innovación y digitalización (presupuesto global)' },
    { caso: 'Madrid (vivero especializado)', coste: '≈ 0,42 M€/año', detalle: 'Hortaleza: 837.658 € / 24 meses' },
    { caso: 'Promálaga (Málaga)', coste: '1,74 M€', detalle: 'Casa de Socorro · 80 % FEDER (red de 14 incubadoras)' },
    { caso: 'BTI Boadilla', coste: '140.000 €/año', detalle: 'Incubadora especializada · cuota fija', highlight: true },
  ],
  nota: 'La comparativa valora el coste de operar el programa (gestión, mentores, método, medición), no el espacio físico. Boadilla ya dispone del espacio (CEM); BTI aporta el programa que lo activa, sin duplicar la inversión en infraestructura.',
  habIntro: 'En un municipio de unos 68.000 habitantes, el coste anual por habitante de cada modelo:',
  habBars: [
    { name: 'Vivero municipal propio (máx.)', valor: 11.8, color: '#0A3D70' },
    { name: 'Vivero municipal propio (mín.)', valor: 4.4, color: '#80A3E5' },
    { name: 'Programa BTI', valor: 2, color: '#FBBF24' },
  ],
  contexto: [
    { municipio: 'Pozuelo de Alarcón', poblacion: '~89.000', renta: '30.524 €' },
    { municipio: 'Boadilla del Monte', poblacion: '~68.000', renta: '26.668 €', highlight: true },
    { municipio: 'Torrelodones', poblacion: '~25.000', renta: '25.127 €' },
    { municipio: 'Las Rozas de Madrid', poblacion: '~100.000', renta: '24.183 €' },
    { municipio: 'Majadahonda', poblacion: '~74.000', renta: '24.019 €' },
  ],
  contextoNota: 'Fuente: INE y padrón 2025; renta INE 2023. Boadilla obtiene una incubadora especializada por una fracción del coste habitual por habitante.',
}
export const BTI_DISTINTO = {
  t: 'Por qué BTI es distinto',
  sub: 'Brecha de mercado: incubadoras actuales frente a BTI',
  filas: [
    { cap: 'Metodología Lean Startup y producto mínimo', actuales: '✔', bti: '✔' },
    { cap: 'Especialización sectorial profunda', actuales: '—', bti: '✔' },
    { cap: 'Contrato de servicios con cuota cerrada y coste por habitante explícito', actuales: '—', bti: '✔' },
    { cap: 'Cuadro de mando municipal con KPI políticos y económicos auditables', actuales: '—', bti: '✔' },
    { cap: 'Retorno de la inversión municipal formulado (×10 objetivo)', actuales: '—', bti: '✔' },
  ],
  nota: 'BTI es una estructura de desarrollo económico con retorno municipal medible. Esa es su ventaja competitiva frente a otras incubadoras.',
}

// ── IMPACTO ESPERADO · «Lo que Boadilla podrá presentar públicamente» ────────
export const IMPACTO_ESPERADO = {
  t: 'Lo que Boadilla podrá presentar públicamente',
  sub: 'Indicadores medibles y auditables, alineados con los objetivos municipales de empleo, innovación y desarrollo económico.',
  cards: [
    { icon: 'Rocket', label: 'Empresas incubadas', y: { a1: '6', a2: '12', a3: '18' } },
    { icon: 'Briefcase', label: 'Empleo cualificado', y: { a1: '15', a2: '30', a3: '50' } },
    { icon: 'TrendingUp', label: 'Inversión movilizada', y: { a1: '500.000 €', a2: '1,2 M€', a3: '2,5 M€' } },
    { icon: 'Handshake', label: 'Convenios universidad-empresa', y: { a1: '3', a2: '6', a3: '9' } },
  ],
  destacadosNota: 'Metas acumuladas a Año 3 (objetivos evaluables, no garantías).',
  tabla: [
    { ind: 'Empresas incubadas', a1: '6', a2: '12', a3: '18' },
    { ind: 'Empleo cualificado', a1: '15', a2: '30', a3: '50' },
    { ind: 'Inversión movilizada', a1: '500.000 €', a2: '1,2 M€', a3: '2,5 M€' },
    { ind: 'Patentes / registros de PI', a1: '2', a2: '5', a3: '9' },
    { ind: 'Convenios universidad-empresa', a1: '3', a2: '6', a3: '9' },
    { ind: 'Eventos de innovación', a1: '4', a2: '8', a3: '12' },
  ],
  tablaNota: 'Indicadores recogidos en el cuadro de mando municipal con rendición de cuentas trimestral.',
  closing: 'BTI ofrece al Ayuntamiento un cuadro de mando claro: empresas, empleo, inversión e innovación recogidos cada trimestre y alineados con los objetivos del municipio.',
}

// ── QUÉ HACEN LOS MEJORES (evidencia, refuerza la comparativa) ───────────────
export const MEJORES = {
  t: 'Qué hacen los mejores',
  items: [
    { f: 'Incuba / Incuba Plus — Las Rozas Innova', d: 'Programa Lean Startup de unos 4 meses, con mentoría y espacio en el Hub 232.' },
    { f: 'La Nave — Ayuntamiento de Madrid', d: 'Incubación gratuita y sin capital, conectada a retos de ciudad.' },
    { f: 'Buenas prácticas europeas', d: 'Lean Startup como estándar y KPI de calidad, implicación y financiación.' },
  ],
}

// ── ORGANIGRAMA OPERATIVO (gobernanza, estructura externalizada) ─────────────
export const GOBERNANZA_ORG = {
  t: 'Estructura operativa, externalizada',
  comite: 'Comité Estratégico · reunión trimestral',
  ramas: ['Dirección del Programa', 'Incubación', 'Mentores', 'Plataforma y Datos', 'Alianzas'],
  features: ['Estructura ligera y externalizada', 'Rendición de cuentas trimestral', 'Incentivos alineados con resultados', 'Medición auditable'],
}

// ── ESCENARIOS · modelo escalable (alternativa a la cuota fija, recuperado) ──
export const ESCENARIOS = {
  t: 'Modelo escalable por escenarios',
  intro: 'Alternativa a la cuota fija. La propuesta base es el contrato de servicios con cuota fija de 140.000 €/año; estos tramos se muestran para comparar el desglose por partidas y lo que obtiene el Ayuntamiento si decidiera dimensionar el programa a otro nivel.',
  items: [
    { label: '140 k€', valorNum: 140000, tag: 'Recomendado', partidas: { 'Dirección': 42000, 'Captación': 18000, 'Mentores': 30000, 'Plataforma': 22000, 'Eventos': 16000, 'Medición': 12000 }, valor: '2 cohortes, hasta 12 empresas, cuadro de mando municipal completo e informe trimestral. Alineado a la cuota fija vigente de 140.000 €.' },
    { label: '180 k€', valorNum: 180000, tag: 'Ampliado', partidas: { 'Dirección': 50000, 'Captación': 24000, 'Mentores': 38000, 'Plataforma': 28000, 'Eventos': 24000, 'Medición': 16000 }, valor: 'Innovación abierta, convenios universitarios y más mentores sénior.' },
    { label: '250 k€', valorNum: 250000, tag: 'Referencia', partidas: { 'Dirección': 70000, 'Captación': 34000, 'Mentores': 52000, 'Plataforma': 40000, 'Eventos': 32000, 'Medición': 22000 }, valor: 'Hub de referencia: fondo de coinversión y oficina de fondos europeos.' },
  ],
  escalado: ['40 k€', '140 k€', '180 k€', '250 k€'],
  escaladoNota: 'El contrato municipal de 2026 (40.000 €) correspondería a un piloto de medio año; escala a régimen recurrente en 2027. (Tramos del modelo escalable; la propuesta vigente es la cuota fija de 140.000 €.)',
}

// ── KPI POLÍTICOS E INSTITUCIONALES (complementan los económicos) ────────────
export const KPIS_POLITICOS = [
  { k: 'Posicionamiento del hub', a1: 'Lanzamiento', a2: 'Consolidación', a3: 'Referencia' },
  { k: 'Eventos de innovación', a1: '4', a2: '8', a3: '12' },
  { k: 'Patrocinadores corporativos', a1: '2', a2: '4', a3: '6' },
  { k: 'Coste por habitante', a1: '2 €', a2: '2 €', a3: '2 €' },
  { k: 'Satisfacción de las empresas', a1: '≥ 80 %', a2: '≥ 85 %', a3: '≥ 85 %' },
]
