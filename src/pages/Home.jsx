import { useState, useEffect } from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import {
  CosteNoActuar, Tesis, ImpactoEsperado, Retorno, QueEsBti, Ecosistema, Evidencia,
  Programa, Financiacion, Inversion, Plan, Prensa, Gobernanza, CuadroKpis, Riesgos, Faq, Cierre,
} from '../sections/Sections'

// Pinta Nav + Hero de inmediato (LCP rápido) y monta el resto tras el primer paint.
export default function Home() {
  const [rest, setRest] = useState(false)
  useEffect(() => {
    if (window.location.hash) { setRest(true); return }
    const cb = () => setRest(true)
    const id = 'requestIdleCallback' in window
      ? requestIdleCallback(cb, { timeout: 700 })
      : setTimeout(cb, 150)
    return () => ('cancelIdleCallback' in window ? cancelIdleCallback(id) : clearTimeout(id))
  }, [])

  useEffect(() => {
    if (!rest) return
    const t = setTimeout(() => import('../lib/scrollTelling').then(({ initSmoothAndTelling }) => initSmoothAndTelling()).catch(() => {}), 300)
    return () => clearTimeout(t)
  }, [rest])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        {rest && (
          <>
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
          </>
        )}
      </main>
      {rest && <Footer />}
    </>
  )
}
