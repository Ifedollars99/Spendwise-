import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { formatCurrency } from '../utils/currency'
import { getInitialPreferences, normalizePreferences, savePreferences } from '../services/preferencesService'

export const PreferencesContext = createContext(null)

const applyTheme = (theme) => {
  const root = document.documentElement
  const isDark = theme === 'dark'
  root.classList.toggle('dark', isDark)
  root.style.colorScheme = isDark ? 'dark' : 'light'
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', isDark ? '#0a100e' : '#f4f2ed')
}

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() => getInitialPreferences())
  const [isSaving, setIsSaving] = useState(false)
  const preferencesRef = useRef(preferences)

  useEffect(() => {
    applyTheme(preferences.theme)
  }, [preferences.theme])

  const updatePreferences = useCallback(async (patch) => {
    const previous = preferencesRef.current
    const next = normalizePreferences({ ...previous, ...patch })
    preferencesRef.current = next
    setPreferences(next)
    applyTheme(next.theme)
    setIsSaving(true)

    try {
      const saved = await savePreferences(next)
      preferencesRef.current = saved
      setPreferences(saved)
      return saved
    } catch (error) {
      preferencesRef.current = previous
      setPreferences(previous)
      applyTheme(previous.theme)
      throw error
    } finally {
      setIsSaving(false)
    }
  }, [])

  const money = useCallback(
    (amount, options = {}) => formatCurrency(amount, preferences, options),
    [preferences],
  )

  const value = useMemo(
    () => ({
      preferences,
      isSaving,
      updatePreferences,
      money,
    }),
    [preferences, isSaving, updatePreferences, money],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}
