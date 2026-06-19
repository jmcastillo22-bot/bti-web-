import { useEffect, useRef, useState } from 'react'
import Counter from '../components/Counter'
import FlowField from '../components/FlowField'
import { usePrefersReducedMotion } from '../lib/hooks'
import { HERO, CALCOM, PDF_PATH, STATUS } from '../data/content'
import { track } from '../lib/analytics'

// Palabra que cicla: "Boadilla convierte talento en ___" — la conversión, hecha viva.
function RotatingWord({ words, reduced }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2100)
    return () => clearInterval(id)
  }, [reduced, words.length])
  return (
    <span className="rotword" aria-hidden>
      <span key={i} className="rotword-in text-gold-400">{words[i]}</span>
    </span>
  )
}

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const rootRef = useRef(null)
  const output = HERO.stats[0]          // 2,5 M€ inversión movilizada → cifra-titular
  const proofs = HERO.stats.slice(1)    // 50 empleos · 18 empresas · 1.er clúster

  useEffect(() => {
    if (reduced || !rootRef.current) return
    let ctx, cancelled = false

    // El estado en reposo (CSS) ya es legible: la entrada SÓLO la potencia.
    const run = () => {
      import('gsap').then(({ gsap }) => {
        // Guard: si reduced viró durante el import async, o el componente se
        // desmontó, no aplicamos los transforms del .from() (titular roto).
        if (cancelled || !rootRef.current) return
        ctx = gsap.context(() => {
          gsap.set('.hero-line', { overflow: 'hidden' })
          const tl = gsap.timeline({
            defaults: { ease: 'expo.out' },
            // Limpia los transforms inline al terminar: ni residuos ni capas.
            onComplete: () => gsap.set(
              ['.hero-line__inner', '[data-h-pill]', '[data-h-eyebrow]', '[data-h-sub]', '[data-h-cta] > *', '[data-h-eq]', '[data-h-out]', '[data-h-proof]'],
              { clearProps: 'all' }
            ),
          })
          tl.from('[data-h-pill]', { y: -10, opacity: 0, duration: 0.5 })
            .from('[data-h-eyebrow]', { y: 12, opacity: 0, duration: 0.6 }, '-=0.25')
            .from('.hero-line__inner', { yPercent: 118, duration: 0.95, stagger: 0.11 }, '-=0.3')
            .add(() => gsap.set('.hero-line', { overflow: 'visible' }))
            .from('[data-h-sub]', { y: 16, opacity: 0, duration: 0.7 }, '-=0.5')
            .from('[data-h-cta] > *', { y: 14, opacity: 0, duration: 0.6, stagger: 0.07 }, '-=0.45')
            .from('[data-h-eq]', { y: 24, opacity: 0, duration: 0.8 }, '-=0.4')
            .from('[data-h-out]', { scale: 0.9, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.55')
            .from('[data-h-proof]', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.4')
        }, rootRef.current)
      })
    }

    // Si la página carga en una pestaña de fondo, GSAP duerme su ticker y el
    // titular quedaría congelado a medias. Diferimos la entrada hasta que sea
    // visible; mientras tanto el reposo CSS ya muestra todo correcto.
    if (document.hidden) {
      const onVis = () => {
        if (document.hidden) return
        document.removeEventListener('visibilitychange', onVis)
        if (!cancelled) run()
      }
      document.addEventListener('visibilitychange', onVis)
      return () => {
        cancelled = true
        document.removeEventListener('visibilitychange', onVis)
        ctx && ctx.revert()
      }
    }

    run()
    return () => { cancelled = true; ctx && ctx.revert() }
  }, [reduced])

  return (
    <section ref={rootRef} id="top" className="hero-bg relative overflow-hidden pt-28 pb-20 text-white sm:pt-32 sm:pb-28">
      <FlowField className="pointer-events-none absolute inset-0 h-full w-full opacity-90" />
      <img src="/assets/hero-bti.webp" width="1920" height="1072" loading="lazy" decoding="async" alt=""
        aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-[0.32]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-900/70 to-transparent" />

      <div className="container-c relative">
        <div data-h-pill className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          <span className="text-brand-100">Fase actual: <strong className="text-white">{STATUS.fase}</strong> · {STATUS.hito}</span>
        </div>

        <p data-h-eyebrow className="eyebrow text-gold-400">{HERO.eyebrow}</p>

        <h1 className="hero-title mt-4 font-display font-extrabold tracking-[-0.02em] text-white"
          aria-label="Boadilla convierte talento en empresas, empleo e inversión.">
          <span className="hero-line"><span className="hero-line__inner">Boadilla convierte talento</span></span>
          <span className="hero-line"><span className="hero-line__inner">en&nbsp;<RotatingWord words={HERO.rotate} reduced={reduced} />.</span></span>
        </h1>

        <p data-h-sub className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-100 sm:text-xl">{HERO.sub}</p>

        <div data-h-cta className="mt-8 flex flex-wrap gap-3">
          <a href="#tesis" className="btn-gold">Ver la propuesta</a>
          <a href={PDF_PATH} target="_blank" rel="noopener" onClick={() => track('descarga-dosier', { from: 'hero' })} className="btn-ghost active:scale-[0.97]">Descargar memoria (PDF)</a>
          <a href={CALCOM} target="_blank" rel="noopener" onClick={() => track('agendar', { from: 'hero' })} className="btn-ghost active:scale-[0.97]">Solicitar reunión</a>
        </div>

        {/* ===== Firma · la ecuación municipal, a escala: 2 € → ×10 → 2,5 M€ ===== */}
        <div data-h-eq className="mt-14 flex flex-col gap-x-12 gap-y-8 border-t border-white/10 pt-9 sm:flex-row sm:items-end">
          <div className="flex items-end gap-5 sm:gap-8">
            <div className="pb-1">
              <div className="font-display text-3xl font-semibold leading-none text-white sm:text-4xl">{HERO.input.value}</div>
              <div className="mt-2 text-sm text-brand-100">{HERO.input.label}</div>
            </div>

            {/* Conector con badge ×10: el apalancamiento, hecho explícito */}
            <div className="eq-flow mb-2 flex shrink-0 flex-col items-center gap-1.5">
              <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-2 py-0.5 font-display text-xs font-semibold text-gold-300">{HERO.leverage}</span>
              <svg width="70" height="14" viewBox="0 0 70 14" fill="none" aria-hidden>
                <line className="eq-line" x1="2" y1="7" x2="56" y2="7" stroke="#F5C451" strokeWidth="2" strokeLinecap="round" />
                <path className="eq-head" d="M50 2 L66 7 L50 12" stroke="#F5C451" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>

            <div data-h-out>
              <div className="font-display text-6xl font-bold leading-[0.82] text-gold-400 sm:text-7xl lg:text-[5.5rem]">
                <Counter value={output.value} format={output.format} prefix={output.prefix} suffix={output.suffix} />
              </div>
              <div className="mt-2.5 text-sm font-semibold text-white">{output.label}</div>
            </div>
          </div>

          <dl className="grid flex-1 grid-cols-1 gap-x-6 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:border-l sm:border-white/10 sm:pl-8">
            {proofs.map((c, i) => (
              <div data-h-proof key={i} className="flex items-baseline gap-2.5 py-2 sm:flex-col sm:items-start sm:gap-0.5 sm:px-5 sm:py-0 sm:first:pl-0">
                <dd className="font-display text-4xl font-bold leading-none text-white sm:text-[44px]">
                  {c.value != null
                    ? <Counter value={c.value} format={c.format} prefix={c.prefix} suffix={c.suffix} />
                    : c.text}
                </dd>
                <dt className="text-sm text-brand-100">{c.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-7 max-w-2xl text-[13px] text-brand-300">{HERO.trust}</p>
      </div>
    </section>
  )
}
