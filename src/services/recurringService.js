import { getSeedRecurring } from '../data/recurring'
import { validateRecurring } from '../utils/validation'
import { simulateRequest } from './api'
import { STORAGE_KEYS, readJSON, writeJSON } from './storage'

const sortByNextPayment = (items) =>
  [...items].sort((a, b) => a.nextPaymentDate.localeCompare(b.nextPaymentDate))

const normalizeStoredRecurring = (items) => {
  if (!Array.isArray(items)) return null
  return items
    .filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Number.isFinite(Number(item.amount)) &&
        typeof item.nextPaymentDate === 'string',
    )
    .map((item) => ({
      ...item,
      amount: Number(item.amount),
      detected: Boolean(item.detected),
    }))
}

export const getRecurringListSync = () => {
  const stored = normalizeStoredRecurring(readJSON(STORAGE_KEYS.recurring, null))
  if (stored !== null) return sortByNextPayment(stored)

  const seeded = getSeedRecurring()
  try {
    writeJSON(STORAGE_KEYS.recurring, seeded)
  } catch {
    // Sample bills still render when storage is unavailable.
  }
  return sortByNextPayment(seeded)
}

const createValidationError = (errors) => {
  const error = new Error('Please check the highlighted fields.')
  error.errors = errors
  throw error
}

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `rec_${crypto.randomUUID()}`
  }
  return `rec_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

const persist = (items) => {
  writeJSON(STORAGE_KEYS.recurring, items)
  return sortByNextPayment(items)
}

export const fetchRecurring = () =>
  simulateRequest(() => getRecurringListSync(), 380)

export const createRecurring = (values) =>
  simulateRequest(() => {
    const validation = validateRecurring(values)
    if (!validation.valid) createValidationError(validation.errors)

    const items = getRecurringListSync()
    const created = {
      id: createId(),
      ...validation.values,
      detected: false,
      method: 'Manual',
      createdAt: new Date().toISOString(),
    }
    persist([...items, created])
    return created
  }, 460)

export const updateRecurring = (id, values) =>
  simulateRequest(() => {
    const validation = validateRecurring(values)
    if (!validation.valid) createValidationError(validation.errors)

    const items = getRecurringListSync()
    const existing = items.find((item) => item.id === id)
    if (!existing) throw new Error('This recurring payment could not be found.')

    const updated = {
      ...existing,
      ...validation.values,
      updatedAt: new Date().toISOString(),
    }
    persist(items.map((item) => (item.id === id ? updated : item)))
    return updated
  }, 460)

export const deleteRecurring = (id) =>
  simulateRequest(() => {
    const items = getRecurringListSync()
    if (!items.some((item) => item.id === id)) {
      throw new Error('This recurring payment could not be found.')
    }
    persist(items.filter((item) => item.id !== id))
    return id
  }, 360)
