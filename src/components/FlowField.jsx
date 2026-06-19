import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../lib/hooks'

// Campo de partículas: el talento (azul) fluye y acelera hacia la derecha,
// se convierte en valor (ámbar). Movimiento ambiental, GPU-light, con fallback estático.
export default function FlowField({ className = '' }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, w = 0, h = 0, dpr = 1, particles = [], running = true

    const COUNT = 60
    const spawn = (seed = false) => ({
      x: seed ? Math.random() * w : -10,
      y: Math.random() * h,
      vx: 0.18 + Math.random() * 0.55,
      r: 0.5 + Math.random() * 1.9,
      a: 0.05 + Math.random() * 0.20,
      gold: Math.random() < 0.30,
    })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = Math.max(1, w * dpr); canvas.height = Math.max(1, h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const paint = (p) => {
      const fade = p.x > w * 0.74 ? Math.max(0, 1 - (p.x - w * 0.74) / (w * 0.26)) : 1
      const col = p.gold ? '245,196,81' : '150,185,235'
      ctx.strokeStyle = `rgba(${col},${p.a * fade * 0.5})`
      ctx.lineWidth = p.r * 0.7
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 7, p.y); ctx.stroke()
      ctx.fillStyle = `rgba(${col},${p.a * fade})`
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
    }

    const step = () => {
      ctx.clearRect(0, 0, w, h)
      const focus = h * 0.46
      for (const p of particles) {
        p.y += (focus - p.y) * 0.0016
        p.x += p.vx
        p.vx += 0.0045
        if (p.x > w + 10) Object.assign(p, spawn())
        paint(p)
      }
      if (running) raf = requestAnimationFrame(step)
    }

    resize()
    particles = Array.from({ length: COUNT }, () => spawn(true))

    if (reduced) {
      particles.forEach(paint)
    } else {
      raf = requestAnimationFrame(step)
    }

    const onResize = () => { resize(); if (reduced) { ctx.clearRect(0, 0, w, h); particles.forEach(paint) } }
    const onVis = () => {
      running = !document.hidden
      if (running && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(step) }
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden className={className} />
}
