import { addDays, addMonths, toDateKey } from '../utils/dates'

export const FREQUENCIES = [
  { id: 'weekly', label: 'Weekly', shortLabel: 'Weekly', perMonth: 52 / 12, yearlyCount: 52 },
  { id: 'monthly', label: 'Monthly', shortLabel: 'Monthly', perMonth: 1, yearlyCount: 12 },
  { id: 'quarterly', label: 'Quarterly', shortLabel: 'Quarterly', perMonth: 1 / 3, yearlyCount: 4 },
  { id: 'yearly', label: 'Yearly', shortLabel: 'Yearly', perMonth: 1 / 12, yearlyCount: 1 },
]

export const FREQUENCY_MAP = Object.fromEntries(
  FREQUENCIES.map((frequency) => [frequency.id, frequency]),
)

export const getFrequency = (frequencyId) =>
  FREQUENCY_MAP[frequencyId] ?? FREQUENCY_MAP.monthly

export const getMonthlyEquivalent = (amount, frequencyId) =>
  Number(amount || 0) * getFrequency(frequencyId).perMonth

const getNextMonthlyDue = (dueDay, now = new Date()) => {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let candidate = new Date(now.getFullYear(), now.getMonth(), dueDay)
  if (candidate < today) {
    const nextMonth = addMonths(new Date(now.getFullYear(), now.getMonth(), 1), 1)
    candidate = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), dueDay)
  }
  return toDateKey(candidate)
}

export const getSeedRecurring = (now = new Date()) => [
  {
    id: 'rec_rent',
    name: 'Rent — Lekki Phase 1',
    category: 'housing',
    amount: 280000,
    frequency: 'monthly',
    nextPaymentDate: getNextMonthlyDue(1, now),
    detected: true,
    method: 'Bank transfer',
  },
  {
    id: 'rec_gym',
    name: 'Pulse Fitness membership',
    category: 'health',
    amount: 25000,
    frequency: 'monthly',
    nextPaymentDate: getNextMonthlyDue(3, now),
    detected: true,
    method: 'Card',
  },
  {
    id: 'rec_internet',
    name: 'Spectranet unlimited internet',
    category: 'utilities',
    amount: 27500,
    frequency: 'monthly',
    nextPaymentDate: getNextMonthlyDue(5, now),
    detected: true,
    method: 'Card',
  },
  {
    id: 'rec_netflix',
    name: 'Netflix Premium',
    category: 'subscriptions',
    amount: 8500,
    frequency: 'monthly',
    nextPaymentDate: getNextMonthlyDue(24, now),
    detected: true,
    method: 'Card',
  },
  {
    id: 'rec_spotify',
    name: 'Spotify Premium',
    category: 'subscriptions',
    amount: 2900,
    frequency: 'monthly',
    nextPaymentDate: getNextMonthlyDue(28, now),
    detected: true,
    method: 'Card',
  },
  {
    id: 'rec_autochek',
    name: 'Autochek car service plan',
    category: 'transportation',
    amount: 85000,
    frequency: 'quarterly',
    nextPaymentDate: toDateKey(addDays(now, 18)),
    detected: true,
    method: 'Direct debit',
  },
  {
    id: 'rec_cipm',
    name: 'CIPM membership renewal',
    category: 'subscriptions',
    amount: 60000,
    frequency: 'yearly',
    nextPaymentDate: toDateKey(addDays(now, 64)),
    detected: true,
    method: 'Bank transfer',
  },
]
