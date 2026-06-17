// Tabla en escritorio, tarjetas apiladas en móvil (etiqueta:valor). Sin scroll horizontal.
// cols: [{key,label,align,highlightCol}], rows: [{...}], rowHighlight: (row)=>bool
import { Check } from 'lucide-react'

// Renderiza ✔ como icono profesional y — como guion atenuado; el resto, texto.
function cell(v) {
  if (v === '✔' || v === '✓') return <Check size={18} strokeWidth={2.5} aria-label="Sí" className="inline-block text-emerald-600" />
  if (v === '—' || v === '-') return <span aria-label="No" className="text-slate-300">—</span>
  return v
}

export default function ResponsiveTable({ cols, rows, rowHighlight, caption }) {
  return (
    <div className="chart-box">
      {/* Escritorio */}
      <div className="rt-desktop hidden md:block overflow-hidden rounded-2xl shadow-card">
        <table className="w-full border-collapse bg-white text-[15px]">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c.key} scope="col"
                  className={`bg-brand-800 px-4 py-3 font-display text-sm font-semibold text-white ${c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : 'text-left'} ${c.highlightCol ? 'bg-brand-700' : ''}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={rowHighlight?.(r) ? 'bg-brand-50 font-semibold' : i % 2 ? 'bg-slate-50/60' : 'bg-white'}>
                {cols.map((c) => (
                  <td key={c.key}
                    className={`border-b border-slate-100 px-4 py-3 ${c.align === 'right' ? 'text-right tabular-nums' : c.align === 'center' ? 'text-center tabular-nums' : ''} ${c.strong ? 'text-brand-800' : ''} ${c.highlightCol ? 'bg-brand-50/70 font-semibold text-brand-800' : ''}`}>
                    {cell(r[c.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Móvil: cards */}
      <div className="rt-cards space-y-3 md:hidden">
        {rows.map((r, i) => (
          <div key={i} className={`rounded-2xl p-4 shadow-card ${rowHighlight?.(r) ? 'bg-brand-50 ring-1 ring-brand-200' : 'bg-white'}`}>
            <div className="mb-2 font-display font-semibold text-brand-800">{r[cols[0].key]}</div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5">
              {cols.slice(1).map((c) => (
                <div key={c.key} className="flex flex-col">
                  <dt className="text-xs uppercase tracking-wide text-slate-600">{c.label}</dt>
                  <dd className="font-medium tabular-nums">{cell(r[c.key])}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  )
}
