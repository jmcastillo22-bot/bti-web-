import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList, Cell,
} from 'recharts'
import { useInView, useIsPrint } from '../lib/hooks'
import { ChartTip, axisStyle } from './common'
import { DATA, PARTIDA_COLOR } from '../lib/dataColors'
import { dec } from '../lib/format'

function useAnim() {
  const print = useIsPrint()
  const [ref, inView] = useInView({ threshold: 0.25 })
  return { ref, animate: !print && inView, print }
}

// Embudo de selección: barras escalonadas animadas (diseño de producción).
export function FunnelChart({ data }) {
  const { ref, animate } = useAnim()
  const max = data[0].valor
  const shades = ['#0D4D8C', '#2B62A0', '#4B75C4', '#80A3E5']
  return (
    <div ref={ref} className="chart-box space-y-2" role="img" aria-label="El embudo de selección pasa de más de 50 candidaturas a 6 startups seleccionadas.">
      {data.map((d, i) => (
        <div key={d.etapa} className="group">
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium text-slate-700">{d.etapa}</span>
            <span className="tabular-nums text-slate-500">{d.nota}</span>
          </div>
          <div className="mx-auto h-9 rounded-lg transition-all"
            style={{
              width: animate ? `${30 + (d.valor / max) * 70}%` : '0%',
              background: shades[i],
              transition: `width .8s cubic-bezier(.22,1,.36,1) ${i * 120}ms`,
            }}>
            <span className="flex h-full items-center justify-center text-sm font-bold text-white">{d.valor}{i === 0 ? '+' : ''}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Legend({ items }) {
  return (
    <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-sm text-slate-600">
      {items.map(([label, color]) => (
        <span key={label} className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: color }} />{label}
        </span>
      ))}
    </div>
  )
}

// KPIs de recuento por año (Año 1/2/3) — barras agrupadas.
export function KpiGroupedBars({ chart }) {
  const { ref, animate } = useAnim()
  const data = chart.years.map((y, i) => {
    const row = { year: y }
    chart.series.forEach((s) => { row[s.key] = s.values[i] })
    return row
  })
  return (
    <div ref={ref} className="chart-box" role="img"
      aria-label="Objetivos por año: startups incubadas 6, 12 y 18; empleo 15, 30 y 50; patentes 2, 5 y 9; convenios 3, 6 y 9.">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ left: -10, right: 8, top: 12, bottom: 4 }} barGap={2} barCategoryGap="22%">
          <CartesianGrid vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="year" tick={axisStyle} />
          <YAxis tick={axisStyle} />
          <Tooltip content={<ChartTip />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
          {chart.series.map((s) => (
            <Bar key={s.key} dataKey={s.key} name={s.label} fill={DATA[s.color]} radius={[4, 4, 0, 0]} isAnimationActive={animate} />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <Legend items={chart.series.map((s) => [s.label, DATA[s.color]])} />
    </div>
  )
}

// Trayectoria financiera a 3 años: fee municipal constante vs cofinanciación
// captada para el Ayuntamiento, en k€. La cofinanciación supera al fee.
export function TrajectoryBars({ data }) {
  const { ref, animate } = useAnim()
  return (
    <div ref={ref} className="chart-box" role="img"
      aria-label="Cuota municipal constante de 140 mil euros al año. Cofinanciación captada para el Ayuntamiento: 100, 400 y 800 mil euros; supera a la cuota desde el Año 2.">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ left: -6, right: 8, top: 16, bottom: 4 }} barGap={4} barCategoryGap="32%">
          <CartesianGrid vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="year" tick={axisStyle} />
          <YAxis tick={axisStyle} tickFormatter={(v) => `${v} k€`} />
          <Tooltip content={<ChartTip unit=" k€" />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
          <Bar dataKey="fee" name="Cuota municipal (constante)" fill={DATA.municipal} radius={[5, 5, 0, 0]} isAnimationActive={animate}>
            <LabelList dataKey="fee" position="top" formatter={(v) => `${v} k€`} style={{ fontSize: 11, fill: '#334155', fontWeight: 700 }} />
          </Bar>
          <Bar dataKey="cofin" name="Cofinanciación captada para el Ayto" fill={DATA.patrocinio} radius={[5, 5, 0, 0]} isAnimationActive={animate}>
            <LabelList dataKey="cofin" position="top" formatter={(v) => `${v} k€`} style={{ fontSize: 11, fill: '#334155', fontWeight: 700 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <Legend items={[['Cuota municipal · constante', DATA.municipal], ['Cofinanciación captada al Ayuntamiento', DATA.patrocinio]]} />
    </div>
  )
}

// Escenarios escalables: desglose presupuestario por partida (barras apiladas),
// una barra por escenario (80/120/180/250 k€).
export function ScenarioStacked({ items }) {
  const { ref, animate } = useAnim()
  const keys = Object.keys(items[0].partidas)
  const data = items.map((s) => ({ name: s.label, ...s.partidas }))
  return (
    <div ref={ref} className="chart-box" role="img" aria-label="Desglose presupuestario por escenario y partida, de 80 a 250 mil euros.">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ left: -4, right: 8, top: 12, bottom: 4 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="name" tick={axisStyle} />
          <YAxis tick={axisStyle} tickFormatter={(v) => `${v / 1000} k€`} />
          <Tooltip content={<ChartTip unit=" €" />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
          {keys.map((k, i) => (
            <Bar key={k} dataKey={k} name={k} stackId="s" fill={PARTIDA_COLOR[k]} isAnimationActive={animate}
              radius={i === keys.length - 1 ? [4, 4, 0, 0] : 0} />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <Legend items={keys.map((k) => [k, PARTIDA_COLOR[k]])} />
    </div>
  )
}

// Apalancamiento: inversión movilizada por startups vs
// cofinanciación captada por el Ayuntamiento, en M€.
export function InvestmentBars({ data }) {
  const { ref, animate } = useAnim()
  return (
    <div ref={ref} className="chart-box" role="img"
      aria-label="Inversión movilizada por las startups: 0,5, 1,2 y 2,5 millones de euros. Cofinanciación captada por el Ayuntamiento: 0,1, 0,4 y 0,8 millones.">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ left: -6, right: 8, top: 16, bottom: 4 }} barGap={4} barCategoryGap="32%">
          <CartesianGrid vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="year" tick={axisStyle} />
          <YAxis tick={axisStyle} tickFormatter={(v) => `${dec(v)} M€`} />
          <Tooltip content={<ChartTip unit=" M€" />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
          <Bar dataKey="movilizada" name="Inversión movilizada" fill={DATA.inversion} radius={[5, 5, 0, 0]} isAnimationActive={animate}>
            <LabelList dataKey="movilizada" position="top" formatter={(v) => `${dec(v)} M€`} style={{ fontSize: 11, fill: '#334155', fontWeight: 700 }} />
          </Bar>
          <Bar dataKey="cofinanciacion" name="Cofinanciación al Ayuntamiento" fill={DATA.municipal} radius={[5, 5, 0, 0]} isAnimationActive={animate}>
            <LabelList dataKey="cofinanciacion" position="top" formatter={(v) => `${dec(v)} M€`} style={{ fontSize: 11, fill: '#334155', fontWeight: 700 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <Legend items={[['Inversión movilizada por las startups', DATA.inversion], ['Cofinanciación al Ayuntamiento', DATA.municipal]]} />
    </div>
  )
}

// Efecto multiplicador: barras HORIZONTALES (aportación municipal vs inversión/fondos
// movilizados, en k€). Mismo gráfico que producción: eje 0–2400 k€, rejilla vertical,
// etiquetas de categoría a la izquierda (envueltas a 2 líneas), animado al entrar en vista.
function MultTick({ x, y, payload }) {
  const words = String(payload.value).split(' ')
  const mid = Math.ceil(words.length / 2)
  const l1 = words.slice(0, mid).join(' ')
  const l2 = words.slice(mid).join(' ')
  return (
    <text x={x} y={y} textAnchor="end" fontFamily="Inter, sans-serif" fontSize={12} fill="#475569">
      <tspan x={x} dy={l2 ? '-0.1em' : '0.32em'}>{l1}</tspan>
      {l2 && <tspan x={x} dy="1.1em">{l2}</tspan>}
    </text>
  )
}

// Benchmark coste/habitante: barras HORIZONTALES en €/hab (mismo gráfico que producción).
// Eje 0–13 €, rejilla vertical, BTI resaltado (ámbar) como el modelo más barato.
const eur = (v) => `${String(v).replace('.', ',')} €`
export function CosteHabBars({ data, max = 13, ticks = [0, 4, 8, 13] }) {
  const { ref, animate } = useAnim()
  return (
    <div ref={ref} className="chart-box" role="img"
      aria-label={`Coste anual por habitante: ${data.map((d) => `${d.name}, ${eur(d.valor)}`).join('; ')}.`}>
      <ResponsiveContainer width="100%" height={210}>
        <BarChart layout="vertical" data={data} margin={{ left: 8, right: 44, top: 6, bottom: 4 }} barCategoryGap="30%">
          <CartesianGrid horizontal={false} stroke="#E2E8F0" />
          <XAxis type="number" domain={[0, max]} ticks={ticks} tick={axisStyle} tickFormatter={eur} />
          <YAxis type="category" dataKey="name" width={150} tickLine={false} axisLine={false} tick={<MultTick />} />
          <Tooltip content={<ChartTip unit=" €/hab" />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
          <Bar dataKey="valor" radius={[0, 5, 5, 0]} isAnimationActive={animate}>
            {data.map((d) => <Cell key={d.name} fill={d.color} />)}
            <LabelList dataKey="valor" position="right" formatter={eur} style={{ fontSize: 12, fill: '#334155', fontWeight: 700 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function EfectoMultBars({ data, max = 2400, ticks = [0, 600, 1200, 1800, 2400] }) {
  const { ref, animate } = useAnim()
  return (
    <div ref={ref} className="chart-box" role="img"
      aria-label={`Efecto multiplicador a 3 años: ${data.map((d) => `${d.name}, ${d.valor} mil euros`).join('; ')}.`}>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart layout="vertical" data={data} margin={{ left: 8, right: 16, top: 6, bottom: 4 }} barCategoryGap="30%">
          <CartesianGrid horizontal={false} stroke="#E2E8F0" />
          <XAxis type="number" domain={[0, max]} ticks={ticks} tick={axisStyle} tickFormatter={(v) => `${v} k€`} />
          <YAxis type="category" dataKey="name" width={120} tickLine={false} axisLine={false} tick={<MultTick />} />
          <Tooltip content={<ChartTip unit=" k€" />} cursor={{ fill: 'rgba(13,77,140,0.05)' }} />
          <Bar dataKey="valor" radius={[0, 5, 5, 0]} isAnimationActive={animate}>
            {data.map((d) => <Cell key={d.name} fill={d.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
