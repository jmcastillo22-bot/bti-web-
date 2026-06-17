// Monograma BTI: anillo + barras ascendentes. variant 'light' para fondos oscuros.
export default function Logo({ variant = 'dark', showText = true, className = '' }) {
  const ringColor = variant === 'light' ? '#FFFFFF' : '#0D4D8C'
  const barColor = variant === 'light' ? '#80A3E5' : '#4B75C4'
  const textColor = variant === 'light' ? '#FFFFFF' : '#072D54'
  const subColor = variant === 'light' ? '#AECBF0' : '#4B75C4'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" width="34" height="34" role="img" aria-label="BTI" className="shrink-0">
        <circle cx="24" cy="24" r="20" fill="none" stroke={ringColor} strokeWidth="3" opacity="0.85" />
        <rect x="16" y="26" width="4.4" height="8" rx="1.4" fill={barColor} />
        <rect x="21.8" y="21" width="4.4" height="13" rx="1.4" fill={barColor} />
        <rect x="27.6" y="15" width="4.4" height="19" rx="1.4" fill={ringColor} />
      </svg>
      {showText && (
        <span className="leading-tight">
          <span className="block font-display font-extrabold tracking-tight text-[18px]" style={{ color: textColor }}>BTI</span>
          <span className="block font-display font-semibold text-[10px] tracking-wide" style={{ color: subColor }}>Boadilla Tech Innovation Hub</span>
        </span>
      )}
    </span>
  )
}
