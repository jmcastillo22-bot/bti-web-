import { useState, useMemo } from 'react'
import { CALC } from '../data/content'
import { int } from '../lib/format'
import { track } from '../lib/analytics'

// Simulador: con fee FIJO de 140.000 €, coste/habitante = fee / población.
export default function Calculator() {
  const [pob, setPob] = useState(CALC.boadilla)
  const costeHab = useMemo(() => (pob > 0 ? Math.round(CALC.fee / pob) : 0), [pob])

  return (
    <div className="card p-6 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <label htmlFor="pob" className="text-sm font-semibold text-slate-700">Población del municipio</label>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-brand-700 tabular-nums">{int(pob)}</span>
            <span className="text-slate-500">habitantes</span>
          </div>
          <input id="pob" type="range" min="20000" max="200000" step="500" value={pob}
            onChange={(e) => setPob(Number(e.target.value))}
            onMouseUp={() => track('calculadora', { pob })}
            className="mt-4 w-full accent-brand-600" aria-valuetext={`${int(pob)} habitantes`} />
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {CALC.presets.map((p) => (
              <button key={p.label} onClick={() => setPob(p.pob)}
                className={`rounded-full px-3 py-1 font-medium transition active:scale-[0.97] ${pob === p.pob ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700 hover:bg-brand-100'}`}>{p.label}</button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-brand-900 p-6 text-white">
          <div className="text-sm text-brand-200">Cuota municipal fija</div>
          <div className="font-display text-4xl font-extrabold">140.000 €<span className="text-lg font-semibold text-brand-200"> / año</span></div>
          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="text-sm text-brand-200">Coste por habitante y año</div>
            <div className="font-display text-4xl font-extrabold text-amber-300">{costeHab} €</div>
          </div>
          <p className="mt-3 text-[12px] text-brand-300">La cuota no cambia con la población: cuanto mayor el municipio, menor el coste por habitante. Para Boadilla (67.964 hab.): 2 €.</p>
        </div>
      </div>
    </div>
  )
}
