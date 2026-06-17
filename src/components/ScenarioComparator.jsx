import { useState } from 'react'
import { ScenarioStacked } from '../charts/HomeCharts'
import { PARTIDA_COLOR } from '../lib/dataColors'

const eur = (n) => `${n.toLocaleString('es-ES')} €`

// Comparador interactivo del modelo escalable por escenarios (80/120/180/250 k€).
// Alternativa al fee fijo: el usuario elige un tramo y ve su desglose por partidas
// y lo que obtiene el Ayuntamiento, junto al gráfico comparativo de todos los tramos.
export default function ScenarioComparator({ data }) {
  const items = data.items
  const [sel, setSel] = useState(items.findIndex((i) => i.tag === 'Recomendado') >= 0
    ? items.findIndex((i) => i.tag === 'Recomendado') : 0)
  const active = items[sel]
  const total = Object.values(active.partidas).reduce((a, b) => a + b, 0)

  return (
    <div className="mt-12">
      <h3 className="mb-2 text-xl font-bold">{data.t}</h3>
      <p className="mb-5 max-w-2xl text-slate-600">{data.intro}</p>

      <div role="tablist" aria-label="Tramos del modelo escalable" className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <button
            key={it.label}
            role="tab"
            aria-selected={i === sel}
            onClick={() => setSel(i)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              i === sel
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-slate-300 bg-white text-brand-800 hover:border-brand-400'
            }`}
          >
            {it.label} · {it.tag}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-2xl font-bold text-brand-800">{active.label}</span>
            <span className="text-sm font-semibold text-slate-500">{active.tag}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">{active.valor}</p>
          <ul className="mt-4 space-y-2">
            {Object.entries(active.partidas).map(([k, v]) => (
              <li key={k} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: PARTIDA_COLOR[k] }} />
                  {k}
                </span>
                <span className="font-semibold text-slate-900">{eur(v)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="font-display font-semibold text-brand-800">Total anual</span>
            <span className="font-display text-lg font-bold text-brand-800">{eur(total)}</span>
          </div>
        </div>

        <div className="card p-6">
          <ScenarioStacked items={items} />
        </div>
      </div>
    </div>
  )
}
