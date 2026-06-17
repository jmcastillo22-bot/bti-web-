import { useInView } from '../lib/hooks'

// Revela hijos al entrar en viewport (fade + slide-up). En print, visible directo.
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(16px)',
        transition: `opacity .6s ease-out ${delay}ms, transform .6s ease-out ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  )
}

export function Section({ id, alt = false, dark = false, className = '', children }) {
  const bg = dark ? 'bg-brand-900 text-white' : alt ? 'bg-white' : 'bg-canvas'
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 ${bg} ${className}`}>
      <div className="container-c">{children}</div>
    </section>
  )
}

export function Heading({ num, eyebrow, title, sub, dark = false, center = false, icon: Icon }) {
  return (
    <div className={`${center ? 'text-center mx-auto max-w-2xl' : 'w-full'} mb-8`}>
      {(num || eyebrow || Icon) && (
        <div className={`eyebrow mb-2 flex items-center gap-2 ${center ? 'justify-center' : ''}`} style={dark ? { color: '#80A3E5' } : undefined}>
          {Icon && <Icon size={15} strokeWidth={1.75} aria-hidden className="shrink-0" />}
          <span>{num ? `${num} · ` : ''}{eyebrow}</span>
        </div>
      )}
      <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${dark ? 'text-white' : ''}`}>{title}</h2>
      <div className="mt-3 h-1 w-14 rounded bg-brand-600" style={center ? { marginInline: 'auto' } : undefined} />
      {sub && <p className={`mt-4 text-lg ${dark ? 'text-brand-100' : 'text-slate-600'}`}>{sub}</p>}
    </div>
  )
}

export function Source({ children, dark = false }) {
  return <p className={`mt-3 text-[13px] italic ${dark ? 'text-brand-200' : 'text-slate-500'}`}>{children}</p>
}

export function ImpactPill({ level }) {
  const map = {
    Alto: 'bg-red-100 text-red-700',
    Medio: 'bg-amber-100 text-amber-700',
    Bajo: 'bg-emerald-100 text-emerald-700',
  }
  return <span className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${map[level] || ''}`}>{level}</span>
}
