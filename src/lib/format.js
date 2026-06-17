// Formato numérico español: punto de miles, coma decimal.
const nf0 = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 })
const nf1 = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const int = (n) => nf0.format(n)
export const dec = (n) => nf1.format(n)
export const euro = (n) => `${nf0.format(n)} €`
export const eurok = (n) => `${nf0.format(n)} k€` // n en miles

export function formatCounter(value, { format, prefix = '', suffix = '' }) {
  let body
  if (format === 'euro') body = euro(value)
  else if (format === 'decimal') body = dec(value)
  else if (format === 'mult') body = int(value)
  else body = int(value)
  return `${prefix}${body}${suffix}`
}
