import { useInView, useCountUp } from '../lib/hooks'
import { formatCounter } from '../lib/format'

// Contador animado con formato español. Cuenta al entrar en viewport.
export default function Counter({ value, format, prefix = '', suffix = '', className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const n = useCountUp(value, inView, { duration: 1400 })
  return (
    <span ref={ref} className={className}>
      {formatCounter(n, { format, prefix, suffix })}
    </span>
  )
}
