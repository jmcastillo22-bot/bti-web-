import Logo from './Logo'
import { CALCOM, PDF_PATH, NAV, BRAND } from '../data/content'
import { track } from '../lib/analytics'

export default function Footer() {
  return (
    <footer className="no-print bg-brand-950 py-12 text-sm text-brand-200">
      <div className="container-c">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Logo variant="light" />
            <p className="mt-4 leading-relaxed">
              BTI · {BRAND.full}<br />Memoria técnico-económica · Boadilla del Monte
            </p>
            <p className="mt-3 text-brand-300">Un proyecto de <strong className="text-white">{BRAND.promotor}</strong></p>
          </div>
          <div>
            <h3 className="mb-3 font-display font-semibold text-white">Secciones</h3>
            <ul className="grid grid-cols-2 gap-1">
              {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-white">{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-display font-semibold text-white">Acción</h3>
            <ul className="space-y-1.5">
              <li><a href={CALCOM} target="_blank" rel="noopener" className="hover:text-white">Solicitar reunión →</a></li>
              <li><a href={PDF_PATH} target="_blank" rel="noopener" onClick={() => track('descarga-dosier', { from: 'footer' })} className="hover:text-white">Descargar memoria (PDF) →</a></li>
              <li><a href="/dashboard" className="hover:text-white">Cuadro de mando demo →</a></li>
              <li><a href="/fuentes.html" target="_blank" rel="noopener" className="hover:text-white">Datos, fuentes y notas metodológicas →</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-[12px] text-brand-400">
          © 2026 {BRAND.promotor} · Documento confidencial · Boadilla del Monte.
        </div>
      </div>
    </footer>
  )
}
