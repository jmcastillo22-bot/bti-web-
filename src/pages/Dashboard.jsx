import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { track } from '../lib/analytics'
import Logo from '../components/Logo'
import { Sparkline, EmpleoInversion, FinanciacionFuente, Pipeline, Cumplimiento } from '../charts/DashboardCharts'
import { DATA } from '../lib/dataColors'
import { dec, int } from '../lib/format'
import dash from '../data/dashboard-data.json'

const PERIOD_LABEL = { '2026': 'Año 1', '2027': 'Año 2', '2028': 'Año 3', 'acumulado': 'Acumulado' }
const SECTOR_COLOR = { 'Supply Chain': DATA.municipal, 'IA/Fintech': DATA.patrocinio, 'eHealth': DATA.ip, 'Sostenibilidad': DATA.empleo }

function KpiCard({ k, accent }) {
  const eur2 = (n) => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const val = k.unit === 'M€' ? `${dec(k.value)} M€` : k.unit === '€' ? `${eur2(k.value)} €` : int(k.value)
  const pct = k.goal ? Math.min(100, Math.round((k.value / k.goal) * 100)) : 100
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between">
        <div className="text-xs font-medium text-slate-500">{k.label}</div>
        {k.delta != null && (
          <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${k.delta > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
            {k.delta > 0 ? '▲' : '▬'} {k.delta > 0 ? `+${k.delta}%` : '0%'}
          </span>
        )}
      </div>
      <div className="mt-1 font-display text-3xl font-extrabold text-brand-800">{val}</div>
      <div className="mt-1"><Sparkline data={k.spark} color={accent} /></div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: accent }} />
      </div>
      <div className="mt-1 text-[11px] text-slate-400">Meta del periodo: {pct}%</div>
    </div>
  )
}

export default function Dashboard() {
  const [period, setPeriod] = useState('2027')
  const [sort, setSort] = useState({ key: 'inversion', dir: 'desc' })
  useEffect(() => { track('dashboard') }, [])
  const d = dash.data[period]

  const accents = [DATA.municipal, DATA.empleo, DATA.inversion, DATA.ayudas, DATA.ip, DATA.patrocinio]
  const kpiOrder = ['startups', 'empleo', 'inversion', 'fondos', 'ip', 'coste']

  const cartera = useMemo(() => {
    const parseNum = (s) => parseFloat(String(s).replace(/[^\d,.]/g, '').replace('.', '').replace(',', '.')) || 0
    const rows = [...d.cartera]
    rows.sort((a, b) => {
      let av = a[sort.key], bv = b[sort.key]
      if (sort.key === 'inversion' || sort.key === 'empleo') { av = parseNum(av); bv = parseNum(bv) }
      if (av < bv) return sort.dir === 'asc' ? -1 : 1
      if (av > bv) return sort.dir === 'asc' ? 1 : -1
      return 0
    })
    return rows
  }, [d, sort])

  const toggleSort = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }))
  const arrow = (key) => (sort.key === key ? (sort.dir === 'desc' ? ' ↓' : ' ↑') : '')

  return (
    <div className="min-h-dvh bg-canvas pb-20">
      {/* header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-c flex h-16 items-center justify-between gap-4">
          <Link to="/"><Logo /></Link>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 sm:inline">DEMO · datos de ejemplo</span>
            <button onClick={() => window.print()} className="btn-ghost-dark px-4 py-2 text-sm">Descargar informe (PDF)</button>
          </div>
        </div>
      </header>

      <div className="container-c pt-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-brand-800 sm:text-3xl">Cuadro de mando municipal · BTI Boadilla</h1>
            <p className="mt-1 text-slate-600">Vista que recibe el Ayuntamiento cada trimestre. <Link to="/" className="font-semibold text-brand-600 hover:underline">← Volver a la propuesta</Link></p>
          </div>
          <div className="inline-flex rounded-full bg-slate-100 p-1">
            {dash.periodos.map((p) => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition sm:px-4 ${period === p ? 'bg-brand-600 text-white' : 'text-slate-600 hover:text-brand-700'}`}>
                {PERIOD_LABEL[p]}
              </button>
            ))}
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {kpiOrder.map((key, i) => <KpiCard key={key} k={d.kpis[key]} accent={accents[i]} />)}
        </div>

        {/* charts 2x2 */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="card p-5"><h3 className="mb-3 font-display font-semibold text-brand-800">Empleo e inversión por periodo</h3><EmpleoInversion data={d.trimestral} /></div>
          <div className="card p-5"><h3 className="mb-3 font-display font-semibold text-brand-800">Financiación por fuente</h3><FinanciacionFuente data={d.financiacion} /></div>
          <div className="card p-5"><h3 className="mb-3 font-display font-semibold text-brand-800">Embudo de cohorte</h3><Pipeline data={d.pipeline} /></div>
          <div className="card p-5"><h3 className="mb-3 font-display font-semibold text-brand-800">Cumplimiento de KPI (real frente a objetivo)</h3><Cumplimiento data={d.cumplimiento} /></div>
        </div>

        {/* cartera */}
        <div className="mt-6 card p-5">
          <h3 className="mb-3 font-display font-semibold text-brand-800">Cartera de startups</h3>
          {/* desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  {[['startup', 'Startup'], ['sector', 'Sector'], ['fase', 'Fase'], ['empleo', 'Empleo'], ['inversion', 'Inversión'], ['hito', 'Próximo hito']].map(([k, l]) => (
                    <th key={k} className="cursor-pointer select-none px-3 py-2 font-semibold hover:text-brand-700" onClick={() => toggleSort(k)}>{l}{arrow(k)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cartera.map((r) => (
                  <tr key={r.startup} className="border-b border-slate-100">
                    <td className="px-3 py-2 font-semibold text-brand-800">{r.startup}</td>
                    <td className="px-3 py-2"><span className="rounded-full px-2 py-0.5 text-xs font-medium text-white" style={{ background: SECTOR_COLOR[r.sector] }}>{r.sector}</span></td>
                    <td className="px-3 py-2 text-slate-600">{r.fase}</td>
                    <td className="px-3 py-2 tabular-nums">{r.empleo}</td>
                    <td className="px-3 py-2 tabular-nums">{r.inversion}</td>
                    <td className="px-3 py-2 text-slate-600">{r.hito}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* mobile cards */}
          <div className="space-y-3 md:hidden">
            {cartera.map((r) => (
              <div key={r.startup} className="rounded-xl border border-slate-100 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-brand-800">{r.startup}</span>
                  <span className="rounded-full px-2 py-0.5 text-xs font-medium text-white" style={{ background: SECTOR_COLOR[r.sector] }}>{r.sector}</span>
                </div>
                <div className="mt-1 grid grid-cols-3 gap-2 text-xs text-slate-600">
                  <span>Fase: <b>{r.fase}</b></span><span>Empleo: <b>{r.empleo}</b></span><span>Inv.: <b>{r.inversion}</b></span>
                </div>
                <div className="mt-1 text-xs text-slate-500">Hito: {r.hito}</div>
              </div>
            ))}
          </div>
        </div>

        {/* hitos feed */}
        <div className="mt-6 card p-5">
          <h3 className="mb-3 font-display font-semibold text-brand-800">Hitos del periodo</h3>
          <ol className="relative space-y-4 border-l-2 border-brand-100 pl-5">
            {d.hitos.map((h, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-brand-600 ring-4 ring-brand-50" />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">{h.fecha}</span>
                  <span className="chip text-xs">{h.tipo}</span>
                </div>
                <p className="mt-0.5 text-sm text-slate-700">{h.txt}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
