import { int, dec } from '../lib/format'

export function ChartTip({ active, payload, label, unit = '', totalLabel }) {
  if (!active || !payload || !payload.length) return null
  const total = payload.reduce((s, p) => s + (p.value || 0), 0)
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-sm shadow-cardhover">
      {label && <div className="mb-1 font-semibold text-brand-800">{label}</div>}
      {payload.map((p) => (
        <div key={p.dataKey || p.name} className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: p.color || p.fill }} />
          <span className="text-slate-600">{p.name}:</span>
          <span className="font-semibold tabular-nums">{int(p.value)}{unit}</span>
          {totalLabel && total > 0 && <span className="text-slate-400">({dec((p.value / total) * 100)}%)</span>}
        </div>
      ))}
      {totalLabel && payload.length > 1 && (
        <div className="mt-1 border-t border-slate-100 pt-1 text-xs text-slate-500">{totalLabel}: <b className="tabular-nums">{int(total)}{unit}</b></div>
      )}
    </div>
  )
}

export const axisStyle = { fontSize: 12, fill: '#64748B', fontFamily: 'Inter, sans-serif' }
