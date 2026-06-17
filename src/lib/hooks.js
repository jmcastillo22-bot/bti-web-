import { useEffect, useRef, useState } from 'react'

// ¿Estamos en modo impresión/dosier? (ruta /dosier o media print)
export function useIsPrint() {
  const isDossierRoute = typeof window !== 'undefined' && window.location.pathname.startsWith('/dosier')
  const [print, setPrint] = useState(isDossierRoute)
  useEffect(() => {
    if (isDossierRoute) { setPrint(true); return }
    const mq = window.matchMedia('print')
    const on = () => setPrint(true)
    const off = () => setPrint(false)
    mq.addEventListener?.('change', (e) => (e.matches ? on() : off()))
    window.addEventListener('beforeprint', on)
    window.addEventListener('afterprint', off)
    return () => {
      window.removeEventListener('beforeprint', on)
      window.removeEventListener('afterprint', off)
    }
  }, [isDossierRoute])
  return print
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener?.('change', handler)
    return () => mq.removeEventListener?.('change', handler)
  }, [])
  return reduced
}

// Revela un elemento al entrar en viewport (una sola vez).
export function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // En print, todo visible de inmediato
    if (window.location.pathname.startsWith('/dosier')) { setInView(true); return }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect() }
    }, options)
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

// Cuenta de 0 → value cuando `active` es true. Respeta reduced-motion / print.
export function useCountUp(value, active, { duration = 1400 } = {}) {
  const reduced = usePrefersReducedMotion()
  const print = useIsPrint()
  const [n, setN] = useState(reduced || print ? value : 0)
  const started = useRef(false)
  useEffect(() => {
    if (reduced || print) { setN(value); return }
    if (!active || started.current) return
    started.current = true
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min((t - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
      else setN(value)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, value, reduced, print, duration])
  return n
}
