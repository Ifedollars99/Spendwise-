import { getAccounts } from '../data/accounts'
import { generateSeedTransactions } from '../data/transactions'
import { buildAnalytics, buildDashboard } from '../utils/finance'
import {
  getTimeNow,
  toDateKey,
  toLocalDateTime,
} from '../utils/dates'
import { validateTransaction } from '../utils/validation'
import { simulateRequest } from './api'
import { getRecurringListSync } from './recurringService'
import { STORAGE_KEYS, readJSON, writeJSON } from './storage'

const normalizeStoredTransactions = (items) => {
  if (!Array.isArray(items)) return []
  return items.filter(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      typeof item.description === 'string' &&
      Number.isFinite(Number(item.amount)) &&
      typeof item.date === 'string',
  )
}

const sortTransactions = (transactions) =>
  [...transactions].sort((a, b) => {
    const dayA = a.date.slice(0, 10)
    const dayB = b.date.slice(0, 10)
    if (dayA !== dayB) return dayB.localeCompare(dayA)
    // Put user-added entries ahead of sample entries from the same day so a
    // newly saved transaction is always visible at the top, even when the
    // sample data carries a later time of day.
    const userA = a.source === 'user' ? 1 : 0
    const userB = b.source === 'user' ? 1 : 0
    if (userA !== userB) return userB - userA
    if (userA && userB) {
      return new Date(b.createdAt ?? b.date) - new Date(a.createdAt ?? a.date)
    }
    return new Date(b.date) - new Date(a.date)
  })

const getAllTransactionsSync = (now = new Date()) => {
  const stored = normalizeStoredTransactions(readJSON(STORAGE_KEYS.userTransactions, []))
  return sortTransactions([...generateSeedTransactions(now), ...stored])
}

const persistUserTransactions = (transactions) => {
  writeJSON(STORAGE_KEYS.userTransactions, transactions)
}

const createReference = () => {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `SW-${Date.now().toString(36).slice(-5).toUpperCase()}-${random}`
}

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `txn_${crypto.randomUUID()}`
  }
  return `txn_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export const fetchTransactions = () =>
  simulateRequest(() => getAllTransactionsSync(), 420)

export const fetchDashboard = () =>
  simulateRequest(() => {
    const now = new Date()
    const transactions = getAllTransactionsSync(now)
    return buildDashboard({
      transactions,
      recurring: getRecurringListSync(),
      accounts: getAccounts(transactions.filter((transaction) => transaction.source === 'user')),
      now,
    })
  }, 520)

export const fetchAnalytics = () =>
  simulateRequest(() => {
    const now = new Date()
    return buildAnalytics(getAllTransactionsSync(now), now)
  }, 460)

export const addTransaction = (input) =>
  simulateRequest(() => {
    const now = new Date()
    const validation = validateTransaction(input, now)
    if (!validation.valid) {
      const error = new Error('Please check the highlighted fields.')
      error.errors = validation.errors
      throw error
    }

    const values = validation.values
    const time = values.date === toDateKey(now) ? getTimeNow(now) : '12:00'
    const created = {
      id: createId(),
      type: values.type,
      category: values.category,
      description: values.description,
      merchant: values.description,
      amount: Math.round(values.amount * 100) / 100,
      date: toLocalDateTime(values.date, time),
      method: values.type === 'income' ? 'Bank transfer' : 'Card',
      status: 'completed',
      reference: createReference(),
      note: values.note,
      source: 'user',
      createdAt: now.toISOString(),
    }

    const stored = normalizeStoredTransactions(
      readJSON(STORAGE_KEYS.userTransactions, []),
    )
    persistUserTransactions([created, ...stored])
    return created
  }, 520)

export const deleteTransaction = (id) =>
  simulateRequest(() => {
    const stored = normalizeStoredTransactions(
      readJSON(STORAGE_KEYS.userTransactions, []),
    )
    const target = stored.find((transaction) => transaction.id === id)
    if (!target) {
      throw new Error('Only transactions you added can be removed.')
    }
    persistUserTransactions(stored.filter((transaction) => transaction.id !== id))
    return id
  }, 360)
