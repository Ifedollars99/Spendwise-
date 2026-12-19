export const STORAGE_KEYS = {
  preferences: 'spendwise:preferences',
  userTransactions: 'spendwise:user-transactions',
  recurring: 'spendwise:recurring',
}

const canUseStorage = () => {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage)
  } catch {
    return false
  }
}

export const readJSON = (key, fallback = null) => {
  if (!canUseStorage()) return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export const writeJSON = (key, value) => {
  if (!canUseStorage()) {
    throw new Error('Local storage is unavailable in this browser.')
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    throw new Error('SpendWise could not save to this browser. Check your storage settings.')
  }
}

export const removeStoredItem = (key) => {
  if (!canUseStorage()) return
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Resetting data should not block the rest of the app.
  }
}

export const hasStoredValue = (key) => {
  if (!canUseStorage()) return false
  try {
    return window.localStorage.getItem(key) != null
  } catch {
    return false
  }
}
