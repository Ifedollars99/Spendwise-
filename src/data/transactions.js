import {
  getDaysInMonth,
  getMonthKey,
  getMonthLabel,
  toDateKey,
  toLocalDateTime,
} from '../utils/dates'

const hashString = (value) => {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

const seededRandom = (seed) => {
  let state = seed >>> 0
  return () => {
    state += 0x6d2b79f5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

const CURRENT_MONTH_TRENDS = {
  food: 0.84,
  transportation: 1.28,
  shopping: 1.18,
  utilities: 1.02,
  entertainment: 0.96,
  health: 0.9,
}

const PREVIOUS_MONTH_TRENDS = {
  food: 1.04,
  transportation: 0.97,
  shopping: 0.95,
  utilities: 1,
  entertainment: 1,
  health: 0.98,
}

const getCategoryTrend = (category, monthOffset, monthKey) => {
  if (monthOffset === 0) return CURRENT_MONTH_TRENDS[category] ?? 1
  if (monthOffset === 1) return PREVIOUS_MONTH_TRENDS[category] ?? 1
  const random = seededRandom(hashString(`${monthKey}:trend:${category}`))
  return 0.9 + random() * 0.2
}

const fixedTemplates = [
  {
    id: 'salary',
    type: 'income',
    category: 'salary',
    description: 'Monthly salary — Meridian Labs',
    merchant: 'Meridian Labs',
    day: 1,
    time: '06:30',
    amount: 850000,
    method: 'Bank transfer',
  },
  {
    id: 'rent',
    type: 'expense',
    category: 'housing',
    description: 'Rent — Lekki Phase 1 apartment',
    merchant: 'Lekki Phase 1 landlord',
    day: 1,
    time: '08:10',
    amount: 280000,
    method: 'Bank transfer',
  },
  {
    id: 'gym',
    type: 'expense',
    category: 'health',
    description: 'Pulse Fitness membership',
    merchant: 'Pulse Fitness',
    day: 3,
    time: '07:15',
    amount: 25000,
    method: 'Card •••• 4821',
  },
  {
    id: 'internet',
    type: 'expense',
    category: 'utilities',
    description: 'Spectranet unlimited internet',
    merchant: 'Spectranet',
    day: 5,
    time: '10:00',
    amount: 27500,
    method: 'Card •••• 4821',
  },
  {
    id: 'freelance',
    type: 'income',
    category: 'freelance',
    description: 'Product design retainer — Kora Studio',
    merchant: 'Kora Studio',
    day: 14,
    time: '11:40',
    amount: 90000,
    method: 'Bank transfer',
    variableIncome: true,
  },
  {
    id: 'netflix',
    type: 'expense',
    category: 'subscriptions',
    description: 'Netflix Premium',
    merchant: 'Netflix',
    day: 24,
    time: '12:30',
    amount: 8500,
    method: 'Card •••• 4821',
  },
  {
    id: 'interest',
    type: 'income',
    category: 'other-income',
    description: 'Savings interest — SpendWise',
    merchant: 'SpendWise',
    day: 26,
    time: '06:00',
    amount: 8500,
    method: 'Bank transfer',
  },
  {
    id: 'spotify',
    type: 'expense',
    category: 'subscriptions',
    description: 'Spotify Premium',
    merchant: 'Spotify',
    day: 28,
    time: '09:20',
    amount: 2900,
    method: 'Card •••• 4821',
  },
]

const variableTemplates = [
  {
    id: 'food-groceries-1',
    category: 'food',
    description: 'Groceries — Shoprite Lekki',
    merchant: 'Shoprite',
    day: 5,
    time: '18:42',
    baseAmount: 38500,
    variability: 0.06,
    method: 'Card •••• 4821',
  },
  {
    id: 'food-lunch',
    category: 'food',
    description: 'Team lunch — Yellow Chilli',
    merchant: 'Yellow Chilli',
    day: 12,
    time: '13:20',
    baseAmount: 14500,
    variability: 0.08,
    method: 'Card •••• 4821',
  },
  {
    id: 'food-delivery-1',
    category: 'food',
    description: 'Food delivery — Chowdeck',
    merchant: 'Chowdeck',
    day: 15,
    time: '20:05',
    baseAmount: 7200,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'food-groceries-2',
    category: 'food',
    description: 'Groceries — Ebeano Supermarket',
    merchant: 'Ebeano',
    day: 21,
    time: '11:15',
    baseAmount: 27500,
    variability: 0.06,
    method: 'Card •••• 4821',
  },
  {
    id: 'food-dinner',
    category: 'food',
    description: 'Dinner — Nok by Alara',
    merchant: 'Nok by Alara',
    day: 24,
    time: '19:45',
    baseAmount: 21000,
    variability: 0.08,
    method: 'Card •••• 4821',
  },
  {
    id: 'food-delivery-2',
    category: 'food',
    description: 'Food delivery — Chowdeck',
    merchant: 'Chowdeck',
    day: 27,
    time: '20:30',
    baseAmount: 6500,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-fuel-1',
    category: 'transportation',
    description: 'Fuel — TotalEnergies VI',
    merchant: 'TotalEnergies',
    day: 3,
    time: '07:50',
    baseAmount: 24000,
    variability: 0.04,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-bolt-1',
    category: 'transportation',
    description: 'Bolt rides',
    merchant: 'Bolt',
    day: 7,
    time: '08:35',
    baseAmount: 4600,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-fuel-2',
    category: 'transportation',
    description: 'Fuel — Ardova Plc',
    merchant: 'Ardova',
    day: 10,
    time: '18:10',
    baseAmount: 21000,
    variability: 0.04,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-bolt-2',
    category: 'transportation',
    description: 'Bolt rides',
    merchant: 'Bolt',
    day: 13,
    time: '19:25',
    baseAmount: 5200,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-fuel-3',
    category: 'transportation',
    description: 'Fuel — TotalEnergies VI',
    merchant: 'TotalEnergies',
    day: 16,
    time: '07:40',
    baseAmount: 23000,
    variability: 0.04,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-bolt-3',
    category: 'transportation',
    description: 'Bolt rides',
    merchant: 'Bolt',
    day: 19,
    time: '20:10',
    baseAmount: 4800,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-fuel-4',
    category: 'transportation',
    description: 'Fuel — NNPCL Retail',
    merchant: 'NNPCL',
    day: 22,
    time: '08:05',
    baseAmount: 22000,
    variability: 0.04,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-bolt-4',
    category: 'transportation',
    description: 'Bolt rides',
    merchant: 'Bolt',
    day: 25,
    time: '21:00',
    baseAmount: 5500,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'transport-bolt-5',
    category: 'transportation',
    description: 'Bolt rides',
    merchant: 'Bolt',
    day: 28,
    time: '09:15',
    baseAmount: 4100,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'utilities-data',
    category: 'utilities',
    description: 'MTN data bundle',
    merchant: 'MTN',
    day: 11,
    time: '10:05',
    baseAmount: 15000,
    variability: 0,
    method: 'USSD transfer',
  },
  {
    id: 'utilities-power',
    category: 'utilities',
    description: 'Ikeja Electric prepaid token',
    merchant: 'Ikeja Electric',
    day: 8,
    time: '09:20',
    baseAmount: 42000,
    variability: 0.1,
    method: 'Bank transfer',
  },
  {
    id: 'utilities-water',
    category: 'utilities',
    description: 'Lagos Water Corporation',
    merchant: 'Lagos Water',
    day: 17,
    time: '12:00',
    baseAmount: 7500,
    variability: 0,
    method: 'Bank transfer',
  },
  {
    id: 'shopping-jumia',
    category: 'shopping',
    description: 'Jumia order — home essentials',
    merchant: 'Jumia',
    day: 9,
    time: '14:30',
    baseAmount: 24500,
    variability: 0.16,
    method: 'Card •••• 4821',
  },
  {
    id: 'shopping-fashion',
    category: 'shopping',
    description: 'Fashion — Zara',
    merchant: 'Zara',
    day: 18,
    time: '16:45',
    baseAmount: 32000,
    variability: 0.14,
    method: 'Card •••• 4821',
  },
  {
    id: 'shopping-home',
    category: 'shopping',
    description: 'Household items — Game',
    merchant: 'Game',
    day: 23,
    time: '15:10',
    baseAmount: 18500,
    variability: 0.16,
    method: 'Card •••• 4821',
  },
  {
    id: 'entertainment-cinema',
    category: 'entertainment',
    description: 'Movie night — Filmhouse Cinemas',
    merchant: 'Filmhouse Cinemas',
    day: 14,
    time: '19:30',
    baseAmount: 9500,
    variability: 0.1,
    method: 'Card •••• 4821',
  },
  {
    id: 'entertainment-bowling',
    category: 'entertainment',
    description: 'Bowling night — Upbeat Centre',
    merchant: 'Upbeat Centre',
    day: 26,
    time: '18:20',
    baseAmount: 14000,
    variability: 0.12,
    method: 'Card •••• 4821',
  },
  {
    id: 'health-pharmacy',
    category: 'health',
    description: 'Pharmacy — HealthPlus',
    merchant: 'HealthPlus',
    day: 12,
    time: '17:35',
    baseAmount: 12800,
    variability: 0.18,
    method: 'Card •••• 4821',
  },
]

const roundAmount = (value) => Math.max(50, Math.round(value / 50) * 50)

const makeTransaction = ({
  monthKey,
  template,
  amount,
  dateKey,
  referenceNumber,
}) => ({
  id: `seed_${monthKey}_${template.id}`,
  type: template.type ?? 'expense',
  category: template.category,
  description: template.description,
  merchant: template.merchant,
  amount,
  date: toLocalDateTime(dateKey, template.time),
  method: template.method,
  status: 'completed',
  reference: `SW-${monthKey.replace('-', '')}-${String(referenceNumber).padStart(3, '0')}`,
  note: '',
  source: 'sample',
})

export const generateSeedTransactions = (now = new Date()) => {
  const transactions = []

  for (let monthOffset = 5; monthOffset >= 0; monthOffset -= 1) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1)
    const monthKey = getMonthKey(monthDate)
    const year = monthDate.getFullYear()
    const monthIndex = monthDate.getMonth()
    const daysInMonth = getDaysInMonth(year, monthIndex)
    const cutoffDay = monthOffset === 0 ? now.getDate() : daysInMonth
    let referenceNumber = 1

    fixedTemplates.forEach((template) => {
      if (template.day > cutoffDay || template.day > daysInMonth) return
      let amount = template.amount

      if (template.variableIncome) {
        const trend =
          monthOffset === 0 ? 1.15 : monthOffset === 1 ? 0.95 : 0.92 + seededRandom(hashString(`${monthKey}:freelance`))() * 0.22
        amount = roundAmount(template.amount * trend)
      }

      const dateKey = toDateKey(new Date(year, monthIndex, template.day))
      transactions.push(
        makeTransaction({ monthKey, template, amount, dateKey, referenceNumber }),
      )
      referenceNumber += 1
    })

    variableTemplates.forEach((template) => {
      if (template.day > cutoffDay || template.day > daysInMonth) return
      const trend = getCategoryTrend(template.category, monthOffset, monthKey)
      const random = seededRandom(hashString(`${monthKey}:${template.id}`))()
      const noise = 1 + (random * 2 - 1) * template.variability
      const amount = roundAmount(template.baseAmount * trend * noise)
      const dateKey = toDateKey(new Date(year, monthIndex, template.day))
      transactions.push(
        makeTransaction({ monthKey, template, amount, dateKey, referenceNumber }),
      )
      referenceNumber += 1
    })
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date))
}

export const getMonthDisplayName = (monthKey) => getMonthLabel(monthKey, { year: true })
