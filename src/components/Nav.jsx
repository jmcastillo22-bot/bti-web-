import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { NAV, PDF_PATH } from '../data/content'
import { track } from '../lib/analytics'

export default function Nav() {
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0)
      setSolid(h.scrollTop > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50">
      <div className={`transition-all duration-300 ${solid ? 'bg-brand-900/90 backdrop-blur-md shadow-lg' : 'bg-brand-900/75 backdrop-blur'}`}>
        <div className={`container-c flex items-center justify-between transition-all duration-300 ${solid ? 'h-14' : 'h-16'}`}>
          <a href="#top" aria-label="Inicio"><Logo variant="light" /></a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-brand-100 lg:flex">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-white">{n.label}</a>
            ))}
            <Link to="/dashboard" className="hover:text-white">Cuadro de mando (demo)</Link>
          </nav>
          <div className="flex items-center gap-3">
            <a href={PDF_PATH} target="_blank" rel="noopener" onClick={() => track('descarga-dosier', { from: 'nav' })}
               className="hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-display font-semibold text-white hover:bg-brand-500 sm:inline-block">
              Descargar memoria (PDF)
            </a>
            <button className="text-white lg:hidden" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 7h16M4 12h16M4 17h16'} strokeLinecap="round"/></svg>
            </button>
          </div>
        </div>
        {/* progress */}
        <div className="h-0.5 bg-white/10">
          <div className="h-full bg-brand-400 transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
      </div>
      {/* mobile menu */}
      {open && (
        <div className="bg-brand-900/98 backdrop-blur lg:hidden">
          <nav className="container-c flex flex-col gap-1 py-3 text-brand-100">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-white/10">{n.label}</a>
            ))}
            <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-white/10">Cuadro de mando (demo)</Link>
            <a href={PDF_PATH} target="_blank" rel="noopener" onClick={() => track('descarga-dosier', { from: 'nav-movil' })} className="mt-2 rounded-full bg-brand-600 px-4 py-2.5 text-center font-display font-semibold text-white">Descargar memoria (PDF)</a>
          </nav>
        </div>
      )}
    </header>
  )
}
