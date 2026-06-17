import { useEffect } from 'react'
import Logo from '../components/Logo'
import {
  CosteNoActuar, Tesis, ImpactoEsperado, Retorno, QueEsBti, Ecosistema, Evidencia,
  Programa, Financiacion, Inversion, Plan, Prensa, Gobernanza, CuadroKpis, Riesgos, Faq, Cierre,
} from '../sections/Sections'
import { HERO, BRAND, INVERSION } from '../data/content'
import { formatCounter } from '../lib/format'

const BUILD = typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : ''

function statText(c) {
  return c.value != null ? formatCounter(c.value, c) : c.text
}

// Portada estática dedicada (sin animaciones ni capas superpuestas).
function CoverPrint() {
  return (
    <div className="dossier-cover flex min-h-[260mm] flex-col justify-between bg-brand-900 p-[18mm] text-white">
      <Logo variant="light" />
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-300">Infraestructura municipal de innovación · Boadilla del Monte</p>
        <h1 className="mt-4 text-[40px] font-extrabold leading-[1.08] text-white">BTI · {BRAND.full}</h1>
        <p className="mt-4 max-w-xl text-lg text-brand-100">Memoria técnico-económica — dirigida a la Alcaldía e Intervención del Ayuntamiento de Boadilla del Monte.</p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          {HERO.stats.map((c, i) => (
            <div key={i} className="rounded-xl border border-white/15 bg-white/10 p-4">
              <div className="font-display text-2xl font-extrabold">{statText(c)}</div>
              <div className="text-sm text-brand-100">{c.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 inline-block rounded-lg bg-amber-400 px-4 py-2 font-display font-bold text-brand-900">
          Fee municipal fijo {INVERSION.fee}/año · {INVERSION.porHab} {INVERSION.porHabLabel}
        </p>
      </div>
      <div className="text-sm text-brand-300">
        Un proyecto de {BRAND.promotor} · Documento confidencial{BUILD ? ` · v. ${BUILD}` : ''}
      </div>
    </div>
  )
}

// Versión print-optimized. Las gráficas y acordeones se renderizan en estado final (useIsPrint detecta /dosier).
export default function Dosier() {
  useEffect(() => {
    document.title = `BTI · ${BRAND.full} — Memoria técnico-económica`
    document.documentElement.classList.add('print-doc')
    window.__CHARTS_READY = false
    let tries = 0
    const iv = setInterval(() => {
      tries++
      const noSkel = !document.body.innerText.includes('Cargando gráfica')
      const charts = document.querySelectorAll('svg.recharts-surface').length
      if ((noSkel && charts >= 2) || tries > 40) {
        window.__CHARTS_READY = true
        clearInterval(iv)
      }
    }, 250)
    return () => { clearInterval(iv); document.documentElement.classList.remove('print-doc') }
  }, [])

  return (
    <div className="print-doc bg-white">
      <CoverPrint />
      <div className="dossier-content">
        <CosteNoActuar />
        <Tesis />
        <ImpactoEsperado />
        <Retorno />
        <QueEsBti />
        <Ecosistema />
        <Evidencia />
        <Programa />
        <Financiacion />
        <Inversion />
        <Plan />
        <Prensa />
        <Gobernanza />
        <CuadroKpis />
        <Riesgos />
        <Faq />
        <Cierre />
      </div>
    </div>
  )
}
