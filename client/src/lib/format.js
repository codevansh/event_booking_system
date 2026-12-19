const CURRENCY = 'INR'
const LOCALE = 'en-IN'

export const CATEGORIES = ['Music', 'Tech', 'Sports', 'Party', 'Wedding']

export const formatPrice = (n) =>
  Number(n) === 0
    ? 'Free'
    : new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY, maximumFractionDigits: 0 }).format(n)

export const formatDate = (d, opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(d).toLocaleDateString(LOCALE, opts)

export const formatTime = (d) =>
  new Date(d).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' })

export const isPast = (d) => new Date(d) <= new Date()

export const toInputDateTime = (d) => {
  const x = new Date(d)
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset())
  return x.toISOString().slice(0, 16)
}
