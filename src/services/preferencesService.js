import {
  CURRENCIES,
  DEFAULT_PREFERENCES,
} from '../utils/currency'
import { simulateRequest } from './api'
import {
  STORAGE_KEYS,
  readJSON,
  removeStoredItem,
  writeJSON,
} from './storage'

export const normalizePreferences = (preferences = {}) => {
  const displayName =
    typeof preferences.displayName === 'string' && preferences.displayName.trim().length >= 2
      ? preferences.displayName.trim().slice(0, 40)
      : DEFAULT_PREFERENCES.displayName

  return {
    displayName,
    currency: CURRENCIES[preferences.currency] ? preferences.currency : DEFAULT_PREFERENCES.currency,
    showDecimals:
      typeof preferences.showDecimals === 'boolean'
        ? preferences.showDecimals
        : DEFAULT_PREFERENCES.showDecimals,
    theme: preferences.theme === 'dark' ? 'dark' : 'light',
  }
}

export const getInitialPreferences = () => {
  const stored = readJSON(STORAGE_KEYS.preferences, {})
  return normalizePreferences(stored)
}

export const savePreferences = (preferences) =>
  simulateRequest(() => {
    const normalized = normalizePreferences(preferences)
    writeJSON(STORAGE_KEYS.preferences, normalized)
    return normalized
  }, 180)

export const resetDemoData = () =>
  simulateRequest(() => {
    Object.values(STORAGE_KEYS).forEach(removeStoredItem)
    return true
  }, 300)
