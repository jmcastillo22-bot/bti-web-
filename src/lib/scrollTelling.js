// Smooth scroll (Lenis) + scroll-telling con GSAP/ScrollTrigger.
// TODO se carga lazy. GSAP solo en desktop con puntero fino y sin reduced-motion;
// en móvil/reduced-motion los elementos quedan en su estado final (sin JS de animación).

let started = false

export function initSmoothAndTelling() {
  if (started || typeof window === 'undefined') return
  started = true

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const path = window.location.pathname
  if (reduced || /^\/(dosier|dashboard|presentacion)/.test(path)) return

  const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches

  import('lenis').then(({ default: Lenis }) => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })

    if (!isDesktop) {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf) }
      requestAnimationFrame(raf)
      return
    }

    // Desktop: GSAP + ScrollTrigger sincronizado con Lenis
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add((time) => lenis.raf(time * 1000))
      gsap.ticker.lagSmoothing(0)

      // 1) Timeline 2026-2029: la línea se dibuja con el scroll
      const tl = document.querySelector('[data-tl-line]')
      if (tl) {
        const len = tl.getTotalLength()
        gsap.set(tl, { strokeDasharray: len, strokeDashoffset: len })
        gsap.to(tl, {
          strokeDashoffset: 0, ease: 'none',
          scrollTrigger: { trigger: tl.closest('[data-tl]'), start: 'top 75%', end: 'bottom 70%', scrub: 0.6 },
        })
        gsap.utils.toArray('[data-tl-node]').forEach((n, i) => {
          gsap.from(n, { scale: 0, opacity: 0, ease: 'back.out(2)',
            scrollTrigger: { trigger: n, start: 'top 80%', toggleActions: 'play none none none' } })
        })
      }

      // 2) Embudo de selección: cada barra encaja al avanzar
      const funnel = document.querySelector('[data-funnel]')
      if (funnel) {
        gsap.utils.toArray('[data-funnel-bar]').forEach((bar, i) => {
          gsap.from(bar, { scaleX: 0, transformOrigin: 'left center', ease: 'none',
            scrollTrigger: { trigger: funnel, start: 'top 70%', end: 'bottom 80%', scrub: 0.5 } })
        })
      }

      // 3) ROI "1 € → ×5-10": se fija y el scroll multiplica
      const pin = document.querySelector('[data-roi-pin]')
      if (pin) {
        const num = pin.querySelector('[data-roi-num]')
        const bar = pin.querySelector('[data-roi-bar]')
        const obj = { v: 1 }
        const t = gsap.timeline({
          scrollTrigger: { trigger: pin, start: 'center center', end: '+=80%', scrub: 0.4, pin: true, pinSpacing: true },
        })
        t.to(obj, { v: 10, ease: 'none', onUpdate: () => { if (num) num.textContent = '×' + Math.round(obj.v) } }, 0)
        if (bar) t.fromTo(bar, { scaleX: 0.1 }, { scaleX: 1, ease: 'none' }, 0)
      }

      ScrollTrigger.refresh()
    }).catch(() => {})
  }).catch(() => {})
}
