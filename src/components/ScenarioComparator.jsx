import { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { PARTIDA_COLOR } from '../lib/dataColors'
import { useIsPrint } from '../lib/hooks'

const eur = (n) => `${n.toLocaleString('es-ES')} €`

// Comparador del modelo escalable por escenarios (80/140/180/250 k€), estilo prod:
// selector de tramo + gráfico redondo (donut) del desglose por partidas del
// escenario seleccionado + lista de partidas y total. Alternativa al fee fijo.
export default function ScenarioComparator({ data }) {
  const items = data.items
  const recIdx = Math.max(0, items.findIndex((i) => i.tag === 'Recomendado'))
  const [sel, setSel] = useState(recIdx)
  const print = useIsPrint()
  const active = items[sel]
  const partidas = Object.entries(active.partidas).map(([name, value]) => ({ name, value }))
  const total = partidas.reduce((a, p) => a + p.value, 0)

  return (
    <div className="mt-12">
      <h3 className="mb-2 text-xl font-bold">{data.t}</h3>
      <p className="mb-5 max-w-2xl text-slate-600">{data.intro}</p>

      <div role="tablist" aria-label="Tramos del modelo escalable" className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <button
            key={it.label}
            type="button"
            role="tab"
            aria-selected={i === sel}
            onClick={() => setSel(i)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              i === sel
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-300 bg-white text-brand-800 hover:border-brand-400'
            }`}
          >
            {it.label}{it.tag ? ` · ${it.tag}` : ''}
          </button>
        ))}
      </div>

      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
        {/* Desglose por partidas del escenario seleccionado */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-baseline justify-between">
            <h4 className="font-display text-xl font-bold text-brand-800">Escenario {active.label}</h4>
            <span className="text-sm font-semibold text-slate-500">{active.tag}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">{active.valor}</p>
          <ul className="mt-4 space-y-2">
            {partidas.map((p) => (
              <li key={p.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: PARTIDA_COLOR[p.name] }} />
                  {p.name}
                </span>
                <span className="font-semibold text-slate-900">{eur(p.value)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="font-display font-semibold text-brand-800">Total anual</span>
            <span className="font-display text-lg font-bold text-brand-800">{eur(total)}</span>
          </div>
        </div>

        {/* Gráfico redondo (donut) del escenario seleccionado */}
        <div className="card flex items-center justify-center p-6">
          <div
            className="relative h-[280px] w-full"
            role="img"
            aria-label={`Desglose por partidas del escenario ${active.label}, total ${eur(total)}.`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={partidas} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="88%" paddingAngle={1} stroke="none" isAnimationActive={!print}>
                  {partidas.map((p) => <Cell key={p.name} fill={PARTIDA_COLOR[p.name]} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [eur(v), n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl font-extrabold text-brand-800">{active.label}</span>
              <span className="text-xs text-slate-500">total anual</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
