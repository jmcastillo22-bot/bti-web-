import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import { CosteNoActuar, Tesis, ImpactoEsperado, Retorno, QueEsBti, Ecosistema, Evidencia, Programa, Financiacion, Inversion, Plan, Prensa, Gobernanza, CuadroKpis, Riesgos, Faq, Cierre } from '../sections/Sections'
import { CALCOM, BRAND, INVERSION } from '../data/content'

// Modo presentación: secciones clave como diapositivas navegables con el teclado.
const SLIDES = [
  { t: 'Portada', render: () => (
    <div className="flex h-full flex-col items-center justify-center text-center text-white">
      <Logo variant="light" className="scale-150" />
      <h1 className="mt-10 max-w-4xl text-5xl font-extrabold leading-tight text-white">{BRAND.tagline}</h1>
      <p className="mt-6 text-2xl text-brand-100">{BRAND.full} · Memoria técnico-económica</p>
      <div className="mt-10 flex flex-wrap justify-center gap-6 text-center">
        {[['67.964', 'Habitantes'], ['3ª', 'Renta de España'], [INVERSION.fee, 'Fee anual fijo'], [INVERSION.porHab, 'Por habitante/año']].map(([v, l]) => (
          <div key={l} className="rounded-2xl border border-white/15 bg-white/10 px-6 py-4"><div className="font-display text-3xl font-extrabold">{v}</div><div className="text-sm text-brand-200">{l}</div></div>
        ))}
      </div>
    </div>
  ) },
  { t: 'El coste de no actuar', dark: false, render: () => <CosteNoActuar /> },
  { t: 'Tesis', dark: false, render: () => <Tesis /> },
  { t: 'Impacto esperado', dark: false, render: () => <ImpactoEsperado /> },
  { t: 'Retorno para el Ayuntamiento', dark: false, render: () => <Retorno /> },
  { t: 'Qué es BTI', dark: false, render: () => <QueEsBti /> },
  { t: 'El ecosistema de Boadilla', dark: false, render: () => <Ecosistema /> },
  { t: 'Evidencia', dark: false, render: () => <Evidencia /> },
  { t: 'El programa BTI', dark: false, render: () => <Programa /> },
  { t: 'Modelo de financiación', dark: false, render: () => <Financiacion /> },
  { t: 'Inversión', dark: false, render: () => <Inversion /> },
  { t: 'Plan 2026-2029', dark: false, render: () => <Plan /> },
  { t: 'Qué dirá la prensa', dark: false, render: () => <Prensa /> },
  { t: 'Gobernanza y dirección', dark: false, render: () => <Gobernanza /> },
  { t: 'Cuadro de mando · KPIs', dark: false, render: () => <CuadroKpis /> },
  { t: 'Gestión de riesgos', dark: false, render: () => <Riesgos /> },
  { t: 'Preguntas frecuentes', dark: false, render: () => <Faq /> },
  { t: 'Dashboard', render: () => (
    <div className="flex h-full flex-col items-center justify-center text-center text-white">
      <h2 className="text-4xl font-extrabold text-white">El cuadro de mando, en vivo</h2>
      <p className="mt-4 max-w-2xl text-xl text-brand-100">Lo que el Ayuntamiento recibe cada trimestre, funcionando con datos de ejemplo.</p>
      <Link to="/dashboard" className="btn-primary mt-8 bg-brand-600 px-8 py-4 text-lg hover:bg-brand-500">Abrir el dashboard →</Link>
      <a href={CALCOM} target="_blank" rel="noopener" className="mt-4 text-brand-200 underline">Solicitar reunión</a>
    </div>
  ) },
  { t: 'Decisión', render: () => <Cierre /> },
]

export default function Presentacion() {
  const [i, setI] = useState(0)
  const go = useCallback((d) => setI((x) => Math.min(SLIDES.length - 1, Math.max(0, x + d))), [])
  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); go(1) }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const slide = SLIDES[i]
  return (
    <div className={`presento fixed inset-0 overflow-y-auto ${slide.dark === false ? 'bg-canvas' : 'hero-bg'}`}>
      <div className="min-h-full">{slide.render()}</div>
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between bg-gradient-to-t from-black/40 to-transparent px-6 py-4">
        <Link to="/" className="text-sm font-semibold text-white/80 hover:text-white">← Salir</Link>
        <div className="flex items-center gap-3">
          <button onClick={() => go(-1)} disabled={i === 0} className="rounded-full bg-white/90 px-4 py-2 font-semibold text-brand-800 disabled:opacity-30">‹</button>
          <span className="rounded-full bg-black/40 px-3 py-1 text-sm font-semibold text-white tabular-nums">{i + 1} / {SLIDES.length} · {slide.t}</span>
          <button onClick={() => go(1)} disabled={i === SLIDES.length - 1} className="rounded-full bg-white/90 px-4 py-2 font-semibold text-brand-800 disabled:opacity-30">›</button>
        </div>
      </div>
    </div>
  )
}
