import { useState } from 'react'
import { useIsPrint } from '../lib/hooks'

// items: [{ title, render() | content }]. En print y con openAll, todo abierto
// (para que el texto de la web coincida con el del PDF).
export default function Accordion({ items, defaultOpen = -1, openAll = false }) {
  const print = useIsPrint()
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = print || openAll || open === i
        return (
          <div key={i} className="card overflow-hidden print-block">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display font-semibold text-brand-800">{it.title}</span>
              {!openAll && <span className="no-print text-2xl leading-none text-brand-500" aria-hidden>{isOpen ? '–' : '+'}</span>}
            </button>
            {isOpen && <div className="px-5 pb-5 pt-0 text-slate-600">{it.content}</div>}
          </div>
        )
      })}
    </div>
  )
}
