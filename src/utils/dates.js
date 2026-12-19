const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const LONG_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export const toDateKey = (date = new Date()) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const parseDateKey = (key) => {
  if (!key || typeof key !== 'string') return null
  const [year, month, day] = key.split('-').map(Number)
  if (!year || !month || !day) return null
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

export const isValidDateKey = (key) => Boolean(parseDateKey(key))

export const getMonthKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

export const getMonthKeyFromKey = (dateKey) => dateKey.slice(0, 7)

export const getMonthParts = (monthKey) => {
  const [year, month] = monthKey.split('-').map(Number)
  return { year, monthIndex: month - 1 }
}

export const getMonthLabel = (monthKey, { short = false, year = false } = {}) => {
  if (!monthKey) return ''
  const { year: y, monthIndex } = getMonthParts(monthKey)
  const month = short ? SHORT_MONTHS[monthIndex] : LONG_MONTHS[monthIndex]
  return year ? `${month} ${y}` : month
}

export const getDaysInMonth = (year, monthIndex) =>
  new Date(year, monthIndex + 1, 0).getDate()

export const addMonths = (date, amount) => {
  const next = new Date(date.getFullYear(), date.getMonth() + amount, 1)
  const day = Math.min(date.getDate(), getDaysInMonth(next.getFullYear(), next.getMonth()))
  next.setDate(day)
  return next
}

export const addDays = (date, amount) => {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

export const getPreviousMonthKey = (monthKey) => {
  const { year, monthIndex } = getMonthParts(monthKey)
  const date = new Date(year, monthIndex - 1, 1)
  return getMonthKey(date)
}

export const getRecentMonthKeys = (count = 6, now = new Date()) => {
  const keys = []
  for (let index = count - 1; index >= 0; index -= 1) {
    keys.push(getMonthKey(new Date(now.getFullYear(), now.getMonth() - index, 1)))
  }
  return keys
}

export const formatDate = (value, options = {}) => {
  const date = typeof value === 'string' && value.length === 10 ? parseDateKey(value) : new Date(value)
  if (!date || Number.isNaN(date.getTime())) return '—'
  const {
    month = 'short',
    day = 'numeric',
    year = 'numeric',
    weekday,
  } = options
  return new Intl.DateTimeFormat('en-GB', { day, month, year, weekday }).format(date)
}

export const formatShortDate = (value) => formatDate(value, { year: undefined })

export const formatDateTime = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const datePart = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
  const timePart = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
  return `${datePart} · ${timePart}`
}

export const formatTransactionDate = (value, now = new Date()) => {
  const dateKey = value.slice(0, 10)
  const todayKey = toDateKey(now)
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  if (dateKey === todayKey) return 'Today'
  if (dateKey === toDateKey(yesterday)) return 'Yesterday'
  const date = parseDateKey(dateKey)
  if (!date) return '—'
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric',
  }).format(date)
}

export const formatPeriod = (startKey, endKey) => {
  const start = parseDateKey(startKey)
  const end = parseDateKey(endKey)
  if (!start || !end) return ''
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()
  if (sameMonth) {
    return `${start.getDate()}–${end.getDate()} ${SHORT_MONTHS[end.getMonth()]}`
  }
  return `${formatDate(startKey, { year: undefined })} – ${formatDate(endKey, { year: undefined })}`
}

export const formatMonthYear = (value) => {
  const date = typeof value === 'string' && value.length === 10 ? parseDateKey(value) : new Date(value)
  if (!date || Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(date)
}

export const getGreeting = (now = new Date()) => {
  const hour = now.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export const getTodayLabel = (now = new Date()) =>
  new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(now)

export const getRelativeDueLabel = (dateKey, now = new Date()) => {
  const due = parseDateKey(dateKey)
  if (!due) return { label: 'No date set', tone: 'neutral', days: null }
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startDue = new Date(due.getFullYear(), due.getMonth(), due.getDate())
  const days = Math.round((startDue - startToday) / 86400000)
  if (days < 0) {
    return { label: days === -1 ? 'Overdue by 1 day' : `Overdue by ${Math.abs(days)} days`, tone: 'negative', days }
  }
  if (days === 0) return { label: 'Due today', tone: 'warning', days }
  if (days === 1) return { label: 'Due tomorrow', tone: 'neutral', days }
  if (days <= 7) return { label: `Due in ${days} days`, tone: 'neutral', days }
  return { label: formatDate(dateKey, { year: undefined }), tone: 'neutral', days }
}

export const getDaysUntil = (dateKey, now = new Date()) => {
  const due = parseDateKey(dateKey)
  if (!due) return null
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startDue = new Date(due.getFullYear(), due.getMonth(), due.getDate())
  return Math.round((startDue - startToday) / 86400000)
}

export const getComparisonPeriod = (now = new Date()) => {
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const previousMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const previousMonthEndDay = Math.min(
    now.getDate(),
    getDaysInMonth(previousMonthDate.getFullYear(), previousMonthDate.getMonth()),
  )
  return {
    currentStartKey: toDateKey(currentMonthStart),
    currentEndKey: toDateKey(now),
    previousStartKey: toDateKey(previousMonthDate),
    previousEndKey: toDateKey(
      new Date(previousMonthDate.getFullYear(), previousMonthDate.getMonth(), previousMonthEndDay),
    ),
    previousMonthKey: getMonthKey(previousMonthDate),
    throughDay: now.getDate(),
  }
}

export const getDaysInRange = (startKey, endKey) => {
  const start = parseDateKey(startKey)
  const end = parseDateKey(endKey)
  if (!start || !end) return 0
  return Math.max(0, Math.round((end - start) / 86400000) + 1)
}

export const getLastNDaysRange = (days, now = new Date()) => ({
  start: toDateKey(addDays(now, -(days - 1))),
  end: toDateKey(now),
})

export const toLocalDateTime = (dateKey, time = '12:00') => `${dateKey}T${time}:00`

export const getTimeNow = (now = new Date()) =>
  `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

export const getWeekdayShort = (date) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(date)

export { LONG_MONTHS, SHORT_MONTHS }
