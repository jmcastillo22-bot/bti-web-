import Counter from '../components/Counter'
import { HERO, CALCOM, PDF_PATH, STATUS } from '../data/content'
import { track } from '../lib/analytics'

export default function Hero() {
  const words = HERO.h1.split(' ')
  return (
    <section id="top" className="hero-bg relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      <img src="/assets/hero-bti.webp" width="1920" height="1072" loading="lazy" decoding="async" alt=""
        aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-[0.5]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#072D54] via-[#072D54]/70 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '52px 52px' }} />
      <div className="container-c relative">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          <span className="text-brand-100">Fase actual: <strong className="text-white">{STATUS.fase}</strong> · {STATUS.hito}</span>
        </div>
        <p className="eyebrow text-brand-300">{HERO.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl" aria-label={HERO.h1}>
          {words.map((w, i) => (
            <span key={i} aria-hidden className="heroword" style={{ animationDelay: `${i * 45}ms` }}>{w}</span>
          ))}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-brand-100 sm:text-xl">{HERO.sub}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#tesis" className="btn-primary bg-brand-600 hover:bg-brand-500 active:scale-[0.98]">Ver la propuesta</a>
          <a href={PDF_PATH} target="_blank" rel="noopener" onClick={() => track('descarga-dosier', { from: 'hero' })} className="btn-ghost active:scale-[0.98]">Descargar memoria (PDF)</a>
          <a href={CALCOM} target="_blank" rel="noopener" onClick={() => track('agendar', { from: 'hero' })} className="btn-ghost active:scale-[0.98]">Solicitar reunión</a>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HERO.stats.map((c, i) => (
            <div key={i} className="rounded-2xl border border-white/15 bg-white/[0.07] p-5">
              <dd className="hero-stat font-display text-3xl font-extrabold text-white sm:text-[34px]" style={{ animationDelay: `${300 + i * 90}ms` }}>
                {c.value != null
                  ? <Counter value={c.value} format={c.format} prefix={c.prefix} suffix={c.suffix} />
                  : c.text}
              </dd>
              <dt className="mt-1 text-sm text-brand-100">{c.label}</dt>
              {c.note && <dt className="mt-0.5 text-[11px] text-brand-300">{c.note}</dt>}
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-2xl text-[13px] text-brand-300">{HERO.trust}</p>
      </div>
    </section>
  )
}
