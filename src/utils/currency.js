export const CURRENCIES = {
  NGN: {
    code: 'NGN',
    symbol: '₦',
    name: 'Nigerian Naira',
    locale: 'en-NG',
    perNgn: 1,
    demoRate: 'Base currency',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    locale: 'en-US',
    perNgn: 1 / 1550,
    demoRate: '₦1,550 = $1',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    locale: 'en-GB',
    perNgn: 1 / 1950,
    demoRate: '₦1,950 = £1',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    locale: 'de-DE',
    perNgn: 1 / 1680,
    demoRate: '₦1,680 = €1',
  },
}

export const CURRENCY_OPTIONS = Object.values(CURRENCIES)

export const DEFAULT_PREFERENCES = {
  displayName: 'Adaeze Okafor',
  currency: 'NGN',
  showDecimals: true,
  theme: 'light',
}

export const getCurrency = (code = 'NGN') => CURRENCIES[code] ?? CURRENCIES.NGN

export const getCurrencySymbol = (code = 'NGN') => getCurrency(code).symbol

export const convertFromNgn = (amount, currencyCode = 'NGN') => {
  const currency = getCurrency(currencyCode)
  return Number(amount || 0) * currency.perNgn
}

export const convertToNgn = (amount, currencyCode = 'NGN') => {
  const currency = getCurrency(currencyCode)
  return Number(amount || 0) / currency.perNgn
}

export const formatCurrency = (amountNgn, preferences = {}, options = {}) => {
  const normalizedPreferences =
    typeof preferences === 'string' ? { currency: preferences } : preferences ?? {}
  const currency = getCurrency(normalizedPreferences.currency)
  const showDecimals =
    options.showDecimals ?? normalizedPreferences.showDecimals ?? true
  const compact = Boolean(options.compact)
  const amount = convertFromNgn(amountNgn, currency.code)

  const formatter = new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    notation: compact ? 'compact' : 'standard',
    compactDisplay: 'short',
    minimumFractionDigits: compact ? 0 : showDecimals ? 2 : 0,
    maximumFractionDigits: compact ? 1 : showDecimals ? 2 : 0,
  })

  return formatter.format(amount)
}

export const formatSignedCurrency = (amountNgn, preferences = {}, options = {}) => {
  const amount = Number(amountNgn || 0)
  const sign = amount > 0 ? '+' : amount < 0 ? '−' : ''
  return `${sign}${formatCurrency(Math.abs(amount), preferences, options)}`
}

export const formatCompactCurrency = (amountNgn, preferences = {}) =>
  formatCurrency(amountNgn, preferences, { compact: true })

export const formatPercent = (value, digits = 0) => {
  if (value == null || Number.isNaN(Number(value))) return '—'
  const rounded = Number(value).toFixed(digits)
  return `${Number(rounded).toLocaleString('en-GB')}%`
}

export const formatPercentChange = (value, digits = 1) => {
  if (value == null || !Number.isFinite(Number(value))) return null
  const numeric = Number(value)
  if (Math.abs(numeric) < 0.05) return { label: 'No change', direction: 'neutral', value: 0 }
  const direction = numeric > 0 ? 'up' : 'down'
  const sign = numeric > 0 ? '+' : '−'
  return {
    label: `${sign}${Math.abs(numeric).toFixed(digits)}%`,
    direction,
    value: numeric,
  }
}

export const formatExchangeSummary = () =>
  CURRENCY_OPTIONS.filter((currency) => currency.code !== 'NGN')
    .map((currency) => currency.demoRate)
    .join(' · ')
