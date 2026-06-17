import {
  ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, RadialBarChart, RadialBar, PieChart, Pie, Cell, LineChart,
} from 'recharts'
import { ChartTip, axisStyle } from './common'
import { DATA } from '../lib/dataColors'
import { dec } from '../lib/format'

export function Sparkline({ data, color = '#0D4D8C' }) {
  const d = data.map((v, i) => ({ i, v }))
  return (
    <ResponsiveContainer width="100%" height={36}>
      <LineChart data={d} margin={{ top: 3, bottom: 3, left: 0, right: 0 }}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export function EmpleoInversion({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={data} margin={{ left: -8, right: 8, top: 8, bottom: 4 }}>
        <CartesianGrid vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="q" tick={axisStyle} />
        <YAxis yAxisId="l" tick={axisStyle} />
        <YAxis yAxisId="r" orientation="right" tick={axisStyle} tickFormatter={(v) => `${dec(v)}M`} />
        <Tooltip content={<ChartTip />} />
        <Area yAxisId="l" type="monotone" dataKey="empleo" name="Empleo" stroke={DATA.empleo} fill={DATA.empleo} fillOpacity={0.15} strokeWidth={2} isAnimationActive={false} />
        <Line yAxisId="r" type="monotone" dataKey="inversion" name="Inversión (M€)" stroke={DATA.inversion} strokeWidth={2.5} dot={{ r: 3 }} isAnimationActive={false} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}

export function FinanciacionFuente({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ left: -8, right: 8, top: 8, bottom: 4 }}>
        <CartesianGrid vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="year" tick={axisStyle} />
        <YAxis tick={axisStyle} tickFormatter={(v) => `${v}k`} />
        <Tooltip content={<ChartTip unit=" k€" totalLabel="Total" />} />
        <Bar dataKey="municipal" name="Municipal" stackId="a" fill={DATA.municipal} isAnimationActive={false} />
        <Bar dataKey="patrocinio" name="Patrocinio" stackId="a" fill={DATA.patrocinio} isAnimationActive={false} />
        <Bar dataKey="ayudas" name="Ayudas" stackId="a" fill={DATA.ayudas} radius={[5, 5, 0, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function Pipeline({ data }) {
  const shades = ['#0D4D8C', '#2B62A0', '#4B75C4', '#80A3E5']
  const max = Math.max(...data.map((d) => d.valor))
  return (
    <div className="space-y-2 py-2">
      {data.map((d, i) => (
        <div key={d.etapa}>
          <div className="mb-0.5 flex justify-between text-xs"><span className="text-slate-600">{d.etapa}</span><span className="font-semibold tabular-nums">{d.valor}</span></div>
          <div className="h-7 rounded-md" style={{ width: `${20 + (d.valor / max) * 80}%`, background: shades[i] }}>
            <span className="flex h-full items-center px-2 text-xs font-bold text-white">{d.valor}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Cumplimiento({ data }) {
  // barras horizontales real vs objetivo (% de cumplimiento)
  const rows = data.map((d) => ({ kpi: d.kpi, pct: Math.round((d.real / d.objetivo) * 100) }))
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart layout="vertical" data={rows} margin={{ left: 8, right: 30, top: 4, bottom: 4 }}>
        <CartesianGrid horizontal={false} stroke="#E2E8F0" />
        <XAxis type="number" domain={[0, 100]} tick={axisStyle} tickFormatter={(v) => `${v}%`} />
        <YAxis type="category" dataKey="kpi" width={70} tick={axisStyle} />
        <Tooltip content={<ChartTip unit="%" />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
        <Bar dataKey="pct" name="Cumplimiento" fill={DATA.empleo} radius={[0, 6, 6, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  )
}
