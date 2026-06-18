import { useState, lazy, Suspense } from 'react'
import { Section, Heading, Reveal, ImpactPill, Callout } from '../components/primitives'
import ResponsiveTable from '../components/ResponsiveTable'
import Accordion from '../components/Accordion'
import Calculator from '../components/Calculator'
import Counter from '../components/Counter'
import Logo from '../components/Logo'
import { useInView, useIsPrint } from '../lib/hooks'
import { track } from '../lib/analytics'
import {
  IMPACTO_ESPERADO, RETORNO, ECOSISTEMA, MEJORES, BENCHMARK, BENCHMARK_LECTURAS, BENCHMARK_MARQUEE,
  BENCH_COSTE, BTI_DISTINTO, PAQUETE, METODO, EMBUDO, COHORTE_MIX, COHORTE_NOTA,
  INVERSION, EVOLUCION, GASTOS_PARTIDA, GASTOS_TOTAL, TRAYECTORIA, TRAYECTORIA_NOTA, VIVERO, VIVERO_NOTA,
  PLAN, PLAN_ALERTAS, PRENSA, PRENSA_SUB, GOBERNANZA, GOBERNANZA_ORG, DIRECTOR,
  KPIS, KPIS_POLITICOS, KPIS_VALIDACION, KPIS_NOTA, APALANCAMIENTO, RIESGOS, RIESGOS_SUB,
  FAQ, CIERRE, CALCOM, PDF_PATH,
  TESIS, COSTE, QUE_ES, PROCESO, FINANCIACION, EFECTO_MULT, ESCENARIOS,
} from '../data/content'
import { PARTIDA_COLOR } from '../lib/dataColors'
import {
  TrendingUp, Coins, Network, BarChart3, Route, Landmark, CalendarRange, Newspaper, Scale,
  Gauge, ShieldAlert, HelpCircle, Flag, Quote, AlertTriangle, CheckCircle2,
  Target, TrendingDown, Building2, Wallet, ArrowUpRight, Users, Atom, ArrowDown,
  Rocket, Briefcase, Handshake, BadgeEuro, MapPin, Sparkles, Check, Info,
} from 'lucide-react'

const TrajectoryBars = lazy(() => import('../charts/HomeCharts').then((m) => ({ default: m.TrajectoryBars })))
const EfectoMultBars = lazy(() => import('../charts/HomeCharts').then((m) => ({ default: m.EfectoMultBars })))
const CosteHabBars = lazy(() => import('../charts/HomeCharts').then((m) => ({ default: m.CosteHabBars })))
const FunnelChart = lazy(() => import('../charts/HomeCharts').then((m) => ({ default: m.FunnelChart })))
const ScenarioComparator = lazy(() => import('../components/ScenarioComparator'))

const ChartSkel = ({ h = 280 }) => (
  <div className="flex items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-600" style={{ height: h }}>Cargando gráfica…</div>
)
function Chart({ children, h }) {
  const print = useIsPrint()
  const [ref, inView] = useInView({ threshold: 0, rootMargin: '300px' })
  return (
    <div ref={ref}>
      {print || inView ? <Suspense fallback={<ChartSkel h={h} />}>{children}</Suspense> : <ChartSkel h={h} />}
    </div>
  )
}

const eurNum = (s) => parseInt(String(s).replace(/[^\d]/g, ''), 10) || 0
const COHORTE_COLORS = ['#0A3D70', '#2563A8', '#4B9BED', '#80A3E5']

/* 01 · IMPACTO ESPERADO */
const IMPACT_ICONS = { Rocket, Briefcase, TrendingUp, Handshake }

export function ImpactoEsperado() {
  const D = IMPACTO_ESPERADO
  const [yr, setYr] = useState('a3')
  const years = [['a1', 'Año 1'], ['a2', 'Año 2'], ['a3', 'Año 3']]
  const yrLabel = { a1: 'Año 1', a2: 'Año 2', a3: 'Año 3' }[yr]
  return (
    <Section id="impacto" alt>
      <Heading num="05" icon={TrendingUp} eyebrow="Impacto esperado" title={D.t} sub={D.sub} />
      <p className="-mt-2 text-[13px] italic text-slate-500">{D.destacadosNota}</p>

      {/* selector de años */}
      <div className="mt-5 inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm" role="tablist" aria-label="Seleccionar año">
        {years.map(([k, lbl]) => (
          <button key={k} type="button" role="tab" aria-selected={yr === k} onClick={() => setYr(k)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${yr === k ? 'bg-brand-600 text-white shadow' : 'text-slate-600 hover:text-brand-700'}`}>
            {lbl}
          </button>
        ))}
      </div>

      {/* 4 KPI cards dinámicas */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {D.cards.map((c, i) => {
          const Ic = IMPACT_ICONS[c.icon] || Target
          return (
            <Reveal key={c.label} delay={i * 60} className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-16px_rgba(13,77,140,0.25)]">
              <span className="absolute right-3 top-3 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">{yrLabel}</span>
              <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70 shadow-sm"><Ic size={22} strokeWidth={2} /></span>
              <div className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand-700">{c.y[yr]}</div>
              <div className="mt-1 text-sm text-slate-600">{c.label}</div>
            </Reveal>
          )
        })}
      </div>

      {/* tabla con columna del año activo resaltada */}
      <div className="mt-6">
        <ResponsiveTable
          caption="Impacto esperado Año 1 / Año 2 / Año 3"
          cols={[
            { key: 'ind', label: 'Indicador', strong: true },
            { key: 'a1', label: 'Año 1', align: 'right', highlightCol: yr === 'a1' },
            { key: 'a2', label: 'Año 2', align: 'right', highlightCol: yr === 'a2' },
            { key: 'a3', label: 'Año 3', align: 'right', highlightCol: yr === 'a3' },
          ]}
          rows={D.tabla}
        />
        <p className="mt-3 text-[13px] italic text-slate-500">{D.tablaNota}</p>
      </div>

      {/* cierre de sección · cuadro destacado */}
      <div className="mt-8 flex items-start gap-4 rounded-2xl bg-brand-900 p-6 text-white shadow-card print-block sm:p-7">
        <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-brand-900 shadow-sm"><Gauge size={22} strokeWidth={2.25} /></span>
        <p className="font-display text-base font-semibold leading-relaxed text-brand-50 sm:text-lg">{D.closing}</p>
      </div>
    </Section>
  )
}

/* 02 · RETORNO PARA EL AYUNTAMIENTO */
const RET_ICONS = [Rocket, Briefcase, BadgeEuro, MapPin]

export function Retorno() {
  const E = EFECTO_MULT
  const max = E.axisMax || Math.max(...E.bars.map((x) => x.valor))
  return (
    <Section id="retorno">
      <Heading num="06" icon={Coins} eyebrow="Retorno para el Ayuntamiento" title={RETORNO.claim} sub={RETORNO.intro} />
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Izq · gráfico de barras (efecto multiplicador) */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-16px_rgba(13,77,140,0.22)] sm:p-7 print-block">
          <h3 className="font-display text-lg font-bold text-slate-900">{E.titulo}</h3>
          <p className="mt-1 text-sm text-slate-600">{E.sub}</p>
          <div className="mt-4">
            <Chart h={230}><EfectoMultBars data={E.bars} max={max} ticks={E.ticks} /></Chart>
          </div>
        </div>
        {/* Der · 4 bullets con icono profesional */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {RETORNO.cards.map((c, i) => {
            const Ic = RET_ICONS[i] || Target
            return (
              <Reveal key={c.t} delay={i * 60} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-[0_10px_28px_-16px_rgba(13,77,140,0.3)]">
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70 shadow-sm"><Ic size={20} strokeWidth={2} /></span>
                <div>
                  <h3 className="font-display font-bold text-slate-900">{c.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.d}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
      {/* Cinta azul a todo el ancho */}
      <div className="mt-6 rounded-2xl bg-brand-700 px-6 py-5 text-center font-display text-lg font-semibold text-white shadow-card print-block">{E.banner}</div>
      {/* Card oscura · multiplicador */}
      <div className="mt-6 overflow-hidden rounded-3xl bg-brand-900 px-6 py-10 text-center text-white shadow-card print-block">
        <p className="text-sm text-brand-200">Por cada euro municipal invertido</p>
        <Counter value={10} prefix="×" aria-label="multiplicador por diez" className="mt-1 block font-display text-6xl font-extrabold leading-none text-white sm:text-7xl" />
        <div className="mx-auto mt-5 h-3 max-w-md overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-amber-400" style={{ width: '100%' }} />
        </div>
        <p className="mt-3 text-sm text-brand-200">se moviliza en inversión privada y fondos captados</p>
      </div>
    </Section>
  )
}

/* 04 · EVIDENCIA */
export function Evidencia() {
  return (
    <Section id="evidencia" alt>
      <Heading num="04" icon={BarChart3} eyebrow="Investigación y validación" title="La propuesta, respaldada con evidencia"
        sub="Cada afirmación clave va acompañada de su dato y su fuente." />

      <h3 className="mb-4 text-xl font-bold">{MEJORES.t}</h3>
      <div className="grid gap-4 lg:grid-cols-3">
        {MEJORES.items.map((m, i) => (
          <Reveal key={m.f} delay={i * 70} className="card p-5">
            <h4 className="font-display font-semibold text-brand-800">{m.f}</h4>
            <p className="mt-2 text-sm text-slate-600">{m.d}</p>
          </Reveal>
        ))}
      </div>

      <h3 className="mb-4 mt-12 text-xl font-bold">Comparativa de incubadoras municipales</h3>
      <ResponsiveTable
        caption="Comparativa de incubadoras municipales"
        cols={[
          { key: 'caso', label: 'Caso', strong: true },
          { key: 'poblacion', label: 'Población', align: 'right' },
          { key: 'financiacion', label: 'Financiación anual' },
          { key: 'modelo', label: 'Modelo de gestión' },
          { key: 'resultados', label: 'Resultados clave' },
        ]}
        rows={BENCHMARK}
        rowHighlight={(r) => r.highlight}
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card flex flex-col items-center justify-center bg-brand-900 p-6 text-center text-white">
          <div className="font-display text-5xl font-extrabold text-amber-300">90 %</div>
          <div className="mt-1 text-sm text-brand-100">Supervivencia a 3 años · CIEM Zaragoza</div>
        </div>
        <div className="card flex flex-col items-center justify-center p-6 text-center">
          <div className="font-display text-5xl font-extrabold text-slate-500">7,7 %</div>
          <div className="mt-1 text-sm text-slate-600">Media española a 3 años</div>
        </div>
        <div className="card flex flex-col items-center justify-center p-6 text-center">
          <div className="font-display text-5xl font-extrabold text-brand-700">33 %</div>
          <div className="mt-1 text-sm text-slate-600">De las empresas de CIEM con patente</div>
        </div>
      </div>
      <div className="marquee no-print mt-8 -mx-5 py-2">
        <div className="marquee-track text-sm font-semibold text-slate-600">
          {[0, 1].map((k) => BENCHMARK_MARQUEE.map((r) => (
            <span key={k + r} className="inline-flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-brand-300" />{r}</span>
          )))}
        </div>
      </div>

      <h3 className="mb-2 mt-12 text-xl font-bold">{BTI_DISTINTO.t}</h3>
      <p className="mb-4 text-slate-600">{BTI_DISTINTO.sub}</p>
      <ResponsiveTable
        caption="Brecha de mercado: incubadoras actuales frente a BTI"
        cols={[
          { key: 'cap', label: 'Capacidad', strong: true },
          { key: 'actuales', label: 'Incubadoras actuales', align: 'center' },
          { key: 'bti', label: 'BTI', align: 'center', highlightCol: true },
        ]}
        rows={BTI_DISTINTO.filas}
      />
      <div className="mt-6 overflow-hidden rounded-3xl bg-brand-900 p-7 text-white shadow-card print-block sm:p-9">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-brand-900 shadow-sm"><Sparkles size={28} strokeWidth={2.25} /></span>
          <p className="font-display text-lg font-bold leading-snug text-white sm:text-xl">{BTI_DISTINTO.nota}</p>
        </div>
        <div className="no-print mt-6 sm:pl-[4.75rem]">
          <a href={CALCOM} target="_blank" rel="noopener" onClick={() => track('agendar', { from: 'bti-distinto' })}
            className="btn-primary inline-flex bg-amber-400 text-brand-900 hover:bg-amber-300 active:scale-[0.98]">Solicitar una reunión →</a>
        </div>
      </div>

      <h3 className="mb-4 mt-12 text-xl font-bold">Lecturas críticas</h3>
      <div className="grid gap-4 lg:grid-cols-3">
        {BENCHMARK_LECTURAS.map((l, i) => (
          <Reveal key={l.t} delay={i * 70} className="card border-t-4 border-brand-600 p-5">
            <h4 className="font-display font-semibold text-brand-800">{l.t}</h4>
            <p className="mt-2 text-sm text-slate-600">{l.d}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* 05 · EL PROGRAMA BTI */
export function Programa() {
  const print = useIsPrint()
  const [openMod, setOpenMod] = useState(-1)
  return (
    <Section id="programa">
      <Heading num="03" icon={Route} eyebrow="El programa BTI" title={PAQUETE.t} sub={PAQUETE.sub} />

      <div className="mb-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="card flex flex-col justify-center bg-brand-900 p-6 text-center text-white print-block">
          <div className="eyebrow text-brand-200">Cuota anual</div>
          <div className="font-display text-5xl font-extrabold">{PAQUETE.fee}</div>
          <p className="mt-3 text-xs leading-relaxed text-brand-200">{PAQUETE.meta}</p>
        </div>
        <div className="card p-6">
          <ul className="grid gap-2 sm:grid-cols-2">
            {PAQUETE.incluye.map((s) => <li key={s} className="flex gap-2 text-sm text-slate-700"><Check size={15} strokeWidth={2.5} aria-hidden className="mt-0.5 shrink-0 text-brand-600" />{s}</li>)}
          </ul>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="eyebrow mb-2 text-slate-500">Servicios opcionales</div>
            <div className="flex flex-wrap gap-2">{PAQUETE.opcionales.map((o) => <span key={o} className="chip">{o}</span>)}</div>
          </div>
        </div>
      </div>

      <h3 className="mb-6 text-xl font-bold">Los 7 módulos del método BTI</h3>
      <ol className="relative">
        <span aria-hidden className="pointer-events-none absolute left-[21px] top-6 bottom-6 hidden w-0.5 rounded bg-gradient-to-b from-brand-300 via-brand-200 to-brand-100 sm:block" />
        {METODO.map((mo, i) => {
          const isOpen = print || openMod === i
          return (
            <Reveal as="li" key={mo.n} delay={i * 60} className="relative grid grid-cols-1 gap-x-5 pb-6 last:pb-0 sm:grid-cols-[44px_1fr] sm:items-start">
              <span className="relative z-10 mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white shadow-card ring-4 ring-canvas sm:mb-0">{mo.n}</span>
              <div className="card overflow-hidden print-block">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenMod(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 p-5 text-left">
                  <h4 className="font-display text-lg font-bold text-brand-800">{mo.t}</h4>
                  <span className="no-print text-2xl leading-none text-brand-500" aria-hidden>{isOpen ? '–' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-0">
                    <p className="text-sm leading-relaxed text-slate-600">{mo.o}</p>
                    <div className="mt-3 flex flex-wrap gap-2">{mo.ent.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                      <span className="rounded-full bg-brand-600 px-1.5 py-0.5 text-[10px] font-bold text-white">KPI</span>{mo.kpi}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          )
        })}
      </ol>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="mb-4 text-lg font-bold">Embudo de selección</h3>
          <Chart h={200}><FunnelChart data={EMBUDO} /></Chart>
        </div>
        <div className="card p-6">
          <h3 className="mb-1 text-lg font-bold">Composición objetivo de la cohorte</h3>
          <p className="mb-4 text-sm text-slate-500">6 empresas por cohorte, por área</p>
          <div className="space-y-3">
            {COHORTE_MIX.map((c, i) => {
              const color = COHORTE_COLORS[i % COHORTE_COLORS.length]
              return (
                <div key={c.s}>
                  <div className="mb-1 flex items-baseline justify-between text-sm">
                    <span className="font-medium text-slate-700">{c.s}</span>
                    <span className="font-display font-bold tabular-nums text-brand-800">{c.q}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full" style={{ width: `${(c.max / 3) * 100}%`, background: color }} />
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-600">{COHORTE_NOTA}</p>
        </div>
      </div>
    </Section>
  )
}

/* Comparador por años: fee constante + lo que se ofrece + gastos por partida */
function ComparadorAnos() {
  const [y, setY] = useState(0)
  const ev = EVOLUCION[y]
  const max = Math.max(...GASTOS_PARTIDA.map((g) => eurNum(g.importe)))
  const colors = Object.values(PARTIDA_COLOR)
  return (
    <div>
      <div className="no-print mb-5 inline-flex rounded-full bg-slate-100 p-1">
        {EVOLUCION.map((e, i) => (
          <button key={e.anio} onClick={() => setY(i)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${y === i ? 'bg-brand-600 text-white' : 'text-slate-600'}`}>{e.anio}</button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="card flex flex-col bg-brand-900 p-6 text-white print-block">
          <div className="eyebrow text-brand-200">{ev.anio} · cuota municipal</div>
          <div className="font-display text-5xl font-extrabold">{ev.fee}</div>
          <div className="mt-1 text-sm text-brand-300">Constante los 3 años</div>
          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="eyebrow text-brand-200">Lo que se ofrece</div>
            <p className="mt-1 text-[15px] leading-relaxed text-brand-50">{ev.hito}</p>
          </div>
        </div>
        <div className="card p-6 print-block">
          <h3 className="mb-1 font-display text-base font-semibold text-brand-800">Gastos por partida de la cuota anual</h3>
          <p className="mb-4 text-xs italic text-slate-500">Desglose orientativo; suma {GASTOS_TOTAL}. Igual cada anualidad.</p>
          <div className="space-y-3">
            {GASTOS_PARTIDA.map((g, i) => (
              <div key={g.partida}>
                <div className="mb-1 flex items-baseline justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-700"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: colors[i % colors.length] }} />{g.partida}</span>
                  <span className="tabular-nums font-semibold text-brand-800">{g.importe}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full" style={{ width: `${(eurNum(g.importe) / max) * 100}%`, background: colors[i % colors.length] }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 font-display font-bold text-brand-800">
            <span>Total anual</span><span className="tabular-nums">{GASTOS_TOTAL}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* 06 · INVERSIÓN Y MODELO FINANCIERO */
export function Inversion() {
  return (
    <Section id="inversion" alt>
      <Heading num="10" icon={Landmark} eyebrow="Inversión y modelo financiero" title="Un presupuesto transparente y escalable"
        sub="Cuota municipal fija de 140.000 € al año durante 3 años. Mismo importe cada anualidad; el impacto crece apalancando cofinanciación europea, no subiendo la cuota." />

      <ComparadorAnos />

      <h3 className="mb-2 mt-12 text-xl font-bold">Trayectoria financiera a 3 años</h3>
      <p className="mb-4 max-w-2xl text-slate-600">{TRAYECTORIA_NOTA}</p>
      <div className="card p-6"><Chart h={300}><TrajectoryBars data={TRAYECTORIA} /></Chart></div>

      <h3 className="mb-2 mt-12 text-xl font-bold">Vivero propio frente a BTI</h3>
      <p className="mb-4 max-w-2xl text-slate-600">{VIVERO_NOTA}</p>
      <ResponsiveTable
        caption="Comparativa vivero municipal propio frente a BTI"
        cols={[
          { key: 'dim', label: '', strong: true },
          { key: 'propio', label: 'Vivero propio' },
          { key: 'bti', label: 'BTI', highlightCol: true },
        ]}
        rows={VIVERO}
        rowHighlight={(r) => r.destacado}
      />

      <h3 className="mb-2 mt-12 text-xl font-bold">Calcula el coste para tu municipio</h3>
      <p className="mb-4 max-w-2xl text-slate-600">La cuota es fija: cuanto mayor el municipio, menor el coste por habitante.</p>
      <Calculator />

      {/* Benchmark coste/habitante (incorporado a §10 Inversión) */}
      <h3 className="mb-2 mt-12 text-xl font-bold">{BENCH_COSTE.t}</h3>
      <p className="mb-4 max-w-2xl text-slate-600">{BENCH_COSTE.habIntro}</p>
      <div className="card p-6"><Chart h={210}><CosteHabBars data={BENCH_COSTE.habBars} /></Chart></div>
      <p className="mb-3 mt-6 max-w-2xl text-slate-600">{BENCH_COSTE.intro}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENCH_COSTE.barras.map((b, i) => (
          <Reveal key={b.caso} delay={i * 60} className={`card p-5 ${b.highlight ? 'bg-brand-900 text-white ring-2 ring-amber-300' : ''}`}>
            <div className={`font-display text-sm font-semibold ${b.highlight ? 'text-brand-100' : 'text-slate-600'}`}>{b.caso}</div>
            <div className={`mt-1 font-display text-2xl font-extrabold ${b.highlight ? 'text-amber-300' : 'text-brand-700'}`}>{b.coste}</div>
            <p className={`mt-1 text-xs ${b.highlight ? 'text-brand-200' : 'text-slate-600'}`}>{b.detalle}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-4"><Callout tone="brand" icon={Info}>{BENCH_COSTE.nota}</Callout></div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-display font-semibold text-brand-800">Modelo de contratación</h3>
          <p className="mt-2 text-sm text-slate-600">{INVERSION.contratacion}</p>
        </div>
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
          <h3 className="font-display font-semibold text-amber-900">Cautela jurídica (no opcional)</h3>
          <p className="mt-2 text-sm text-amber-900">{INVERSION.cautela}</p>
        </div>
      </div>

      <Suspense fallback={<ChartSkel h={320} />}>
        <ScenarioComparator data={ESCENARIOS} />
      </Suspense>
    </Section>
  )
}

/* 07 · PLAN 2026-2029 */
export function Plan() {
  return (
    <Section id="plan">
      <Heading num="11" icon={CalendarRange} eyebrow="Plan de ejecución" title="Una implantación pensada en legislaturas"
        sub="Hitos por fase y umbrales de decisión que modificarían el rumbo." />
      <div className="relative" data-tl>
        <ol className="relative grid gap-6 md:grid-cols-4">
          {PLAN.map((p, i) => (
            <Reveal as="li" key={p.fase} delay={i * 120} className="relative">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white">{i + 1}</div>
              <div className="card h-full p-5">
                <div className="font-display text-xl font-extrabold text-brand-700">{p.fase}</div>
                <div className="text-xs font-semibold uppercase tracking-wide text-brand-500">{p.periodo} · {p.t}</div>
                <p className="mt-2 text-sm text-slate-600">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
      <h3 className="mb-4 mt-20 text-xl font-bold">Umbrales de decisión que modificarían el rumbo</h3>
      <div className="grid items-stretch gap-4 md:grid-cols-2">
        {PLAN_ALERTAS.map((a) => {
          const alerta = a.tipo === 'Alerta'
          const Icon = alerta ? AlertTriangle : CheckCircle2
          return (
            <div key={a.tipo} className={`flex h-full flex-col rounded-2xl border p-6 print-block ${alerta ? 'border-amber-300 bg-amber-50' : 'border-emerald-300 bg-emerald-50'}`}>
              <div className="mb-2 flex items-center gap-2">
                <Icon size={20} strokeWidth={2} aria-hidden className={alerta ? 'text-amber-600' : 'text-emerald-600'} />
                <h4 className={`font-display text-lg font-bold ${alerta ? 'text-amber-900' : 'text-emerald-900'}`}>{a.tipo}</h4>
              </div>
              <p className={`text-sm leading-relaxed ${alerta ? 'text-amber-900' : 'text-emerald-900'}`}>{a.d}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* 08 · RÉDITO POLÍTICO */
export function Prensa() {
  return (
    <Section id="prensa" alt>
      <Heading num="12" icon={Newspaper} eyebrow="Rédito político" title="Qué dirá la prensa" sub={PRENSA_SUB} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PRENSA.map((p, i) => (
          <Reveal key={p.titular} delay={i * 70} className="card flex h-full flex-col border-t-4 border-brand-600 p-6">
            <div className="eyebrow text-brand-500">{p.cat}</div>
            <p className="mt-3 font-display text-lg font-bold leading-snug text-brand-800">«{p.titular}»</p>
            <p className="mt-auto pt-4 text-xs italic text-slate-500">Titular ilustrativo</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* 09 · GOBERNANZA Y DIRECCIÓN */
export function Gobernanza() {
  const print = useIsPrint()
  return (
    <Section id="gobernanza">
      <Heading num="08" icon={Scale} eyebrow="Gobernanza y dirección" title="¿Quién dirige esto?"
        sub="El Ayuntamiento controla y supervisa; la operación se externaliza. Gobernanza de triple hélice, cuadro de mando auditable y rendición de cuentas trimestral." />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="mb-3 rounded-xl bg-brand-800 px-4 py-3 text-center font-display text-base font-semibold text-white">Comité Estratégico de triple hélice</h3>
          <div className="grid gap-2 sm:grid-cols-3">
            {GOBERNANZA.comite.map((c) => <div key={c} className="rounded-lg bg-brand-50 px-3 py-3 text-center text-xs font-medium text-brand-700">{c}</div>)}
          </div>
          <p className="mt-3 text-sm text-slate-600">{GOBERNANZA.comiteNota}</p>
        </div>
        <div className="grid gap-4">
          {GOBERNANZA.controles.map((c, i) => (
            <Reveal key={c.t} delay={i * 60} className="card p-5">
              <h4 className="font-display font-semibold text-brand-800">{c.t}</h4>
              <p className="mt-1 text-sm text-slate-600">{c.d}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-8 card p-6 print-block">
        <h3 className="mb-4 text-lg font-bold text-brand-800">{GOBERNANZA_ORG.t}</h3>
        <div className="mb-3 rounded-xl bg-brand-800 px-4 py-3 text-center font-display font-semibold text-white">{GOBERNANZA_ORG.comite}</div>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {GOBERNANZA_ORG.ramas.map((r) => <div key={r} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-center text-xs font-medium text-brand-700">{r}</div>)}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {GOBERNANZA_ORG.features.map((f) => <span key={f} className="flex items-center gap-1.5 text-sm text-slate-600"><Check size={15} strokeWidth={2.5} aria-hidden className="mt-0.5 shrink-0 text-brand-600" />{f}</span>)}
        </div>
      </div>

      <figure className="mt-8 rounded-2xl border border-brand-200 bg-white p-6 shadow-card print-block sm:p-8">
        <Quote size={28} strokeWidth={1.75} aria-hidden className="text-brand-300" />
        <blockquote className="mt-2 font-display text-lg italic leading-relaxed text-brand-900 sm:text-xl">{GOBERNANZA.cemQuote}</blockquote>
      </figure>

      <h3 className="mb-4 mt-12 text-xl font-bold">Quién dirige BTI</h3>
      <div className="dir-flow card grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
        <div className="flex flex-col items-center">
          <img src={DIRECTOR.foto} width="560" height="655" loading="lazy" decoding="async" alt={DIRECTOR.fotoAlt}
            className="h-40 w-36 rounded-2xl object-cover object-top shadow-card" />
        </div>
        <div>
          <h4 className="font-display text-lg font-bold text-brand-800">{DIRECTOR.titular}</h4>
          <p className="mt-1 font-display italic text-brand-600">{DIRECTOR.claim}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{DIRECTOR.intro}</p>
          <div className="mt-4 space-y-4">
            {DIRECTOR.bioLargo.map((b) => (
              <div key={b.fase} className="print-block">
                <div className="eyebrow text-brand-700">{b.fase} · {b.t}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{b.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-slate-100 pt-3 text-[12px] leading-relaxed text-slate-500">
            <strong className="text-brand-700">Trayectoria verificable:</strong> {DIRECTOR.trayectoria}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-brand-900 p-8 text-white print-block">
        <h3 className="font-display text-xl font-bold text-white">{GOBERNANZA.cuadro.title}</h3>
        <p className="mt-2 max-w-2xl text-sm text-brand-100">{GOBERNANZA.cuadro.desc}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {GOBERNANZA.cuadro.stats.map((s) => (
            <div key={s.l} className="rounded-2xl bg-white/[0.06] p-5 text-center">
              <div className="font-display text-4xl font-extrabold text-amber-300">{s.v}</div>
              <div className="mt-1 text-sm text-brand-100">{s.l}</div>
            </div>
          ))}
        </div>
        <a href="/dashboard" className="btn-primary no-print mt-6 inline-flex bg-brand-600 hover:bg-brand-500 active:scale-[0.98]">{GOBERNANZA.cuadro.cta} →</a>
      </div>
    </Section>
  )
}

/* 10 · CUADRO DE MANDO · KPIS */
export function CuadroKpis() {
  return (
    <Section id="kpis" alt>
      <Heading num="07" icon={Gauge} eyebrow="Cuadro de mando · KPI" title="Cómo se mide y se justifica el gasto público"
        sub="Indicadores económicos y políticos/institucionales, con rendición trimestral al Ayuntamiento." />
      <h3 className="mb-3 text-xl font-bold">KPI económicos (metas acumuladas)</h3>
      <ResponsiveTable
        caption="KPI económicos · Año 1 / 2 / 3"
        cols={[
          { key: 'k', label: 'Indicador' },
          { key: 'a1', label: 'Año 1', align: 'right' },
          { key: 'a2', label: 'Año 2', align: 'right' },
          { key: 'a3', label: 'Año 3', align: 'right', highlightCol: true },
        ]}
        rows={KPIS}
      />
      <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-900 print-block">{KPIS_NOTA}</div>

      <h3 className="mb-3 mt-12 text-xl font-bold">KPI políticos e institucionales</h3>
      <ResponsiveTable
        caption="KPI políticos e institucionales · Año 1 / 2 / 3"
        cols={[
          { key: 'k', label: 'Indicador' },
          { key: 'a1', label: 'Año 1', align: 'right' },
          { key: 'a2', label: 'Año 2', align: 'right' },
          { key: 'a3', label: 'Año 3', align: 'right', highlightCol: true },
        ]}
        rows={KPIS_POLITICOS}
      />

      <div className="mt-8 rounded-2xl bg-brand-900 p-8 text-center text-white print-block">
        <span className="text-sm text-brand-200">Por cada euro de cuota municipal</span>
        <div className="my-2 font-display text-6xl font-extrabold text-amber-300">×{APALANCAMIENTO.multiplier}</div>
        <span className="text-sm text-brand-200">objetivo de inversión movilizada por las empresas ({APALANCAMIENTO.movilizadaTotal})</span>
      </div>

      <h3 className="mb-3 mt-12 text-xl font-bold">Validación frente a casos reales</h3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {KPIS_VALIDACION.map((v) => <li key={v} className="flex gap-2 text-sm text-slate-700"><Check size={15} strokeWidth={2.5} aria-hidden className="mt-0.5 shrink-0 text-brand-600" />{v}</li>)}
      </ul>
    </Section>
  )
}

/* 11 · GESTIÓN DE RIESGOS */
export function Riesgos() {
  const print = useIsPrint()
  const [open, setOpen] = useState(-1)
  return (
    <Section id="riesgos">
      <Heading num="13" icon={ShieldAlert} eyebrow="Gestión de riesgos" title="Riesgos acotados a hitos verificables" sub={RIESGOS_SUB} />
      <div className="mx-auto max-w-3xl space-y-3">
        {RIESGOS.map((it, i) => {
          const isOpen = print || open === i
          return (
            <div key={it.r} className="card overflow-hidden print-block">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                <ImpactPill level={it.nivel} />
                <span className="flex-1 font-display font-semibold text-brand-800">{it.r}</span>
                <span className="no-print text-2xl leading-none text-brand-500" aria-hidden>{isOpen ? '–' : '+'}</span>
              </button>
              {isOpen && <div className="px-5 pb-5 pt-0 text-sm text-slate-600"><span className="font-semibold text-brand-700">Mitigación: </span>{it.m}</div>}
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* 12 · FAQ */
export function Faq() {
  const [q, setQ] = useState('')
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const items = FAQ.filter((f) => !q || norm(f.q + ' ' + f.a).includes(norm(q)))
  return (
    <Section id="faq" alt>
      <Heading num="14" icon={HelpCircle} eyebrow="Preguntas frecuentes" title="Lo que un concejal se pregunta" />
      <div className="no-print mb-5">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar en las preguntas…" aria-label="Buscar en las preguntas frecuentes"
          className="w-full max-w-md rounded-full border border-slate-200 bg-white px-5 py-3 text-sm shadow-card outline-none focus:border-brand-400" />
      </div>
      {items.length
        ? <Accordion items={items.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))} />
        : <p className="text-slate-500">No hay preguntas que coincidan con «{q}».</p>}
    </Section>
  )
}

/* (recuperado) EL COSTE DE NO ACTUAR */
export function CosteNoActuar() {
  const [fuga, posicion] = COSTE.cards
  const card = "group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-14px_rgba(13,77,140,0.22)] transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_16px_40px_-14px_rgba(13,77,140,0.34)] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-brand-600 before:via-brand-500 before:to-brand-300 before:content-[''] sm:p-8 print-block"
  const badge = 'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70 shadow-sm'
  const label = 'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-600'
  const mono = (s) => s.split(/[\s(]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  const assetIcon = { Renta: Coins, Talento: Users, 'Tejido empresarial': Building2, 'Ciudad Grupo Santander': Landmark, 'Clúster cuántico': Atom }
  return (
    <Section id="coste" className="relative overflow-hidden">
      {/* tono claro tintado: la sección resalta entre las oscuras del dosier */}
      <div aria-hidden className="pointer-events-none absolute inset-0 no-print"
        style={{ background: 'radial-gradient(55% 50% at 8% -10%, rgba(75,117,196,0.13), transparent 60%), radial-gradient(45% 55% at 105% 110%, rgba(13,77,140,0.10), transparent 60%)' }} />
      <div aria-hidden className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[9rem] font-extrabold leading-none text-brand-900/[0.05] sm:text-[15rem] no-print">01</div>

      <div className="relative">
        <Heading num="01" icon={TrendingDown} eyebrow="El reto" title="El coste de no actuar" sub={COSTE.sub} />

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Punto 1 · Fuga de talento → cifra-héroe */}
          <Reveal className={`${card} lg:col-span-5`}>
            <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full no-print"
              style={{ background: 'radial-gradient(circle, rgba(75,117,196,0.16), transparent 70%)' }} />
            <div className="relative flex items-center gap-3">
              <span className={badge}><TrendingDown size={24} strokeWidth={2} aria-hidden /></span>
              <h3 className="font-display text-xl font-bold text-slate-900">{fuga.t}</h3>
            </div>
            <div className="relative mt-8">
              <Counter value={10} prefix="~" suffix=" %" aria-label="aproximadamente 10 por ciento"
                className="block bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 bg-clip-text font-display text-7xl font-extrabold leading-[0.9] tracking-tight text-transparent sm:text-8xl" />
              <p className="mt-4 max-w-xs text-sm leading-snug text-slate-600">
                {fuga.statLabel} <span className="whitespace-nowrap text-brand-600">({fuga.statSrc})</span>
              </p>
            </div>
            <p className="relative mt-6 text-[15px] leading-relaxed text-slate-700">{fuga.d}</p>
            <p className="relative mt-auto border-t border-slate-200 pt-4 text-[13px] text-slate-500">{fuga.foot}</p>
          </Reveal>

          {/* Punto 2 · Sin posicionamiento → narrativa de contraste */}
          <Reveal delay={100} className={`${card} lg:col-span-7`}>
            <div className="relative flex items-center gap-3">
              <span className={badge}><Building2 size={24} strokeWidth={2} aria-hidden /></span>
              <h3 className="font-display text-xl font-bold text-slate-900">{posicion.t}</h3>
            </div>
            <div className="relative mt-7 grid gap-4 sm:grid-cols-2">
              {/* Logo-wall: incubadoras que ya lo hacen */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                <div className="flex items-center justify-between">
                  <div className={label}><ArrowUpRight size={14} strokeWidth={2.5} aria-hidden /> Ya lo hacen</div>
                  <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-bold tabular-nums text-brand-700">{posicion.refs.length}</span>
                </div>
                <ul className="mt-3 space-y-1">
                  {posicion.refs.map((r) => (
                    <li key={r} className="group/row flex items-center gap-2.5 rounded-lg px-1.5 py-1 transition-colors hover:bg-brand-50">
                      <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-white text-[11px] font-extrabold text-brand-700 ring-1 ring-brand-200 transition-transform group-hover/row:scale-105">{mono(r)}</span>
                      <span className="text-[13px] font-semibold leading-tight text-slate-800">{r}</span>
                      <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden className="ml-auto text-brand-400 opacity-0 transition-opacity group-hover/row:opacity-100" />
                    </li>
                  ))}
                </ul>
              </div>
              {/* Activos de Boadilla → checklist en azul muy suave */}
              <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                <div className={label}>Boadilla lo tiene</div>
                <ul className="mt-3 space-y-1">
                  {posicion.assets.map((a) => {
                    const Ic = assetIcon[a] || Target
                    return (
                      <li key={a} className="group/row flex items-center gap-2.5 rounded-lg px-1.5 py-1 transition-colors hover:bg-white">
                        <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70 shadow-sm transition-transform group-hover/row:scale-105"><Ic size={16} strokeWidth={2} /></span>
                        <span className="text-[13px] font-medium text-slate-700">{a}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Cierre + transición a "Qué es BTI" */}
        <Reveal delay={160} className="relative mx-auto mt-8 max-w-3xl text-center">
          <p className="text-base font-medium text-slate-700 sm:text-lg">{COSTE.closing}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-slate-500">
            <ArrowDown size={14} strokeWidth={2} aria-hidden className="text-brand-500" />{COSTE.transition}
          </p>
        </Reveal>
      </div>
    </Section>
  )
}

/* (recuperado) QUÉ ES BTI (+ verticales + proceso) */
const TESIS_ICONS = { Sparkles, TrendingDown, Handshake, Gauge }

export function QueEsBti() {
  return (
    <Section id="que-es" alt>
      <Heading num="02" icon={Building2} eyebrow="Qué es BTI" title="La infraestructura de conversión que falta" sub={QUE_ES.def} />

      <div className="mb-10"><Callout tone="dark" icon={Sparkles} title="La tesis">{TESIS.claim}</Callout></div>

      {/* Tesis resumida y visual (incorporada de la §02) */}
      <div className="mb-10">
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">La tesis, en breve</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TESIS.resumen.map((m, i) => {
            const Ic = TESIS_ICONS[m.icon] || Target
            return (
              <Reveal key={m.t} delay={i * 60} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-[0_10px_28px_-16px_rgba(13,77,140,0.3)]">
                <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70 shadow-sm"><Ic size={18} strokeWidth={2} /></span>
                <h4 className="mt-3 font-display text-sm font-bold text-slate-900">{m.t}</h4>
                <p className="mt-1 text-[13px] leading-snug text-slate-600">{m.d}</p>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <h3 className="mb-4 text-xl font-bold">Qué conecta BTI</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {QUE_ES.conecta.map((c, i) => (
              <Reveal key={c.t} delay={i * 50} className={`card p-5 ${c.star ? 'ring-2 ring-amber-300 bg-gradient-to-br from-white to-amber-50' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display font-semibold text-brand-800">{c.t}</h4>
                  {c.star && <span className="shrink-0 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-brand-900">ACTIVO ÚNICO</span>}
                </div>
                <p className="mt-2 text-sm text-slate-600">{c.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-8 print-block lg:min-h-full">
          {/* halo + anillos concéntricos (decorativo, sin print, reduced-motion safe) */}
          <div aria-hidden className="no-print pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 44%, rgba(75,117,196,0.40), transparent 62%)' }} />
          <span aria-hidden className="no-print pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
          <span aria-hidden className="no-print pointer-events-none absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 motion-safe:animate-pulse" />
          <span aria-hidden className="no-print pointer-events-none absolute left-1/2 top-[44%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-2xl" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <Logo variant="light" showText={false} className="scale-[2.4]" />
            <span className="mt-7 font-display text-4xl font-extrabold tracking-tight text-white">BTI</span>
            <span className="mt-1.5 font-display text-sm font-semibold tracking-wide text-brand-200">Boadilla Tech Innovation Hub</span>
          </div>
        </div>
      </div>

      {/* Cómo funciona: el itinerario */}
      <h3 className="mb-6 mt-12 text-xl font-bold">Cómo funciona: el itinerario, paso a paso</h3>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESO.map((p, i) => (
          <Reveal as="li" key={p.n} delay={i * 80} className="relative flex flex-col items-center rounded-2xl bg-brand-50 p-5 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">{p.n}</span>
            <h4 className="mt-3 font-display font-semibold text-brand-800">{p.t}</h4>
            <p className="mt-1 text-sm text-slate-600">{p.d}</p>
            {i < PROCESO.length - 1 && <span aria-hidden className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-2xl font-bold text-brand-300 lg:block">→</span>}
          </Reveal>
        ))}
      </ol>

      {/* El modelo, en una frase — banda destacada */}
      <div className="mt-12 overflow-hidden rounded-3xl bg-brand-900 p-7 text-center text-white shadow-card print-block sm:p-10">
        <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">El modelo, en una frase</h3>
        <p className="mx-auto mt-3 max-w-3xl font-display text-xl font-semibold leading-snug text-white sm:text-2xl">{QUE_ES.modelo}</p>
      </div>

      {/* El ecosistema de Boadilla (incorporado de la antigua §05) */}
      <h3 className="mb-2 mt-14 font-display text-2xl font-extrabold text-brand-900">El ecosistema de Boadilla</h3>
      <p className="mb-6 max-w-3xl text-slate-600">{ECOSISTEMA.intro}</p>

      <div className="mb-10 print-block">
        <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {/* Cuadro 1 · Recursos actuales */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-card">
            <div className="eyebrow mb-3 text-brand-700">Recursos actuales</div>
            <div className="flex flex-1 flex-wrap content-center justify-center gap-1.5">{ECOSISTEMA.flujo.recursos.map((r) => <span key={r} className="chip">{r}</span>)}</div>
          </div>
          {/* Flecha (gira en vertical en móvil) */}
          <div aria-hidden className="flex items-center justify-center text-3xl font-bold text-brand-400"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></div>
          {/* Cuadro 2 · Capa BTI (destacado) */}
          <div className="flex flex-col justify-center rounded-2xl bg-brand-600 p-5 text-center text-white shadow-card ring-2 ring-brand-300">
            <div className="eyebrow mb-3 text-brand-100">Capa BTI</div>
            <div className="flex flex-1 items-center justify-center text-sm font-semibold leading-snug">{ECOSISTEMA.flujo.capa}</div>
          </div>
          <div aria-hidden className="flex items-center justify-center text-3xl font-bold text-brand-400"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></div>
          {/* Cuadro 3 · Resultados */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-card">
            <div className="eyebrow mb-3 text-brand-700">Resultados</div>
            <div className="flex flex-1 flex-wrap content-center justify-center gap-1.5">{ECOSISTEMA.flujo.resultados.map((r) => <span key={r} className="chip">{r}</span>)}</div>
          </div>
        </div>
        <p className="mt-5 text-center font-display text-lg font-semibold italic text-brand-800">«{ECOSISTEMA.flujo.quote}»</p>
      </div>

      <h3 className="mb-4 text-xl font-bold">Hoy en Boadilla → Qué aporta BTI</h3>
      <ResponsiveTable
        caption="Hoy en Boadilla y qué aporta BTI"
        cols={[
          { key: 'elemento', label: 'Elemento', strong: true },
          { key: 'hoy', label: 'Hoy en Boadilla' },
          { key: 'bti', label: 'Qué aporta BTI', highlightCol: true },
        ]}
        rows={ECOSISTEMA.tabla}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-brand-900 text-white print-block">
          <img src="/assets/cluster-cuantico.webp" width="1200" height="896" loading="lazy" decoding="async"
            alt="Representación abstracta del clúster de computación cuántica: retícula de nodos interconectados"
            className="h-44 w-full object-cover" />
          <div className="p-6">
            <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-brand-900">DEEP TECH</span>
            <h3 className="mt-3 font-display text-lg font-bold text-white">{ECOSISTEMA.track.t}</h3>
            <p className="mt-2 text-sm text-brand-100">{ECOSISTEMA.track.d}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 print-block">
          <h3 className="font-display text-lg font-bold text-brand-800">{ECOSISTEMA.complementario.t}</h3>
          <ul className="mt-3 space-y-2.5">
            {ECOSISTEMA.complementario.items.map((it) => (
              <li key={it.p} className="rounded-xl bg-slate-50 p-3 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span className="font-semibold text-brand-800">{it.p}</span>
                  <span className="text-xs text-slate-500">{it.o}</span>
                </div>
                <p className="mt-0.5 text-slate-600">{it.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="text-sm font-semibold text-brand-800">{ECOSISTEMA.complementario.notaTitulo}</p>
            <p className="mt-1 text-sm text-slate-600">{ECOSISTEMA.complementario.nota}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* (recuperado) MODELO DE FINANCIACIÓN · dos fuentes */
export function Financiacion() {
  return (
    <Section id="financiacion">
      <Heading num="09" icon={Wallet} eyebrow="Modelo de financiación" title="Dos fuentes de financiación para distinto fin" sub={FINANCIACION.intro} />
      <div className="grid gap-6 lg:grid-cols-2">
        {FINANCIACION.fuentes.map((f, i) => (
          <Reveal key={f.n} delay={i * 80} className={`card flex h-full flex-col p-6 ${i === 0 ? 'border-2 border-brand-200' : ''}`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">{f.n}</span>
            <h3 className="mt-3 font-display text-xl font-bold text-brand-800">{f.t}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{f.d}</p>
            <span className="mt-4 inline-block self-start rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{f.tag}</span>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-5 font-display font-semibold text-brand-900 print-block">{FINANCIACION.clave}</div>
    </Section>
  )
}

/* CTA · DECISIÓN */
export function Cierre() {
  return (
    <section id="cta" className="bg-brand-900 py-20 text-white">
      <div className="container-c">
        <Heading icon={Flag} eyebrow="Decisión requerida" title="Una decisión de bajo coste y alto retorno" dark center sub={CIERRE.sub} />
        <div className="mx-auto max-w-2xl">
          <ol className="space-y-3">
            {CIERRE.acuerdos.map((a, i) => (
              <li key={i} className="flex gap-3 rounded-2xl bg-white/[0.07] p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold">{i + 1}</span>
                <span className="text-brand-50">{a}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={CALCOM} target="_blank" rel="noopener" onClick={() => track('agendar', { from: 'cierre' })} className="btn-primary bg-brand-600 hover:bg-brand-500">Solicitar reunión con el equipo</a>
            <a href={PDF_PATH} target="_blank" rel="noopener" onClick={() => track('descarga-dosier', { from: 'cierre' })} className="btn-ghost">Descargar la memoria (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  )
}
