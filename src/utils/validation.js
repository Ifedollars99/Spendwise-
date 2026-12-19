import { EXPENSE_CATEGORIES, getCategoriesForType } from '../data/categories'
import { FREQUENCY_MAP } from '../data/recurring'
import { isValidDateKey, parseDateKey, toDateKey } from './dates'

export const parseAmount = (value) => {
  if (value == null) return Number.NaN
  const normalized = String(value).replace(/,/g, '').trim()
  if (!normalized) return Number.NaN
  return Number(normalized)
}

export const validateTransaction = (values, now = new Date()) => {
  const errors = {}
  const description = String(values.description ?? '').trim()
  const type = values.type
  const amount = parseAmount(values.amount)
  const amountText = String(values.amount ?? '').replace(/,/g, '').trim()
  const todayKey = toDateKey(now)

  if (description.length < 2) {
    errors.description = 'Add a short description (at least 2 characters).'
  } else if (description.length > 80) {
    errors.description = 'Keep the description under 80 characters.'
  }

  if (!['expense', 'income'].includes(type)) {
    errors.type = 'Choose a transaction type.'
  }

  if (!amountText) {
    errors.amount = 'Enter an amount.'
  } else if (!/^\d+(\.\d{1,2})?$/.test(amountText)) {
    errors.amount = 'Enter a valid amount with up to 2 decimal places.'
  } else if (!Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Amount must be greater than zero.'
  } else if (amount > 1000000000) {
    errors.amount = 'Amount cannot exceed ₦1,000,000,000.'
  }

  const validCategories = getCategoriesForType(type).map((category) => category.id)
  if (!values.category) {
    errors.category = 'Choose a category.'
  } else if (!validCategories.includes(values.category)) {
    errors.category = 'Choose a valid category for this transaction type.'
  }

  if (!values.date) {
    errors.date = 'Choose a date.'
  } else if (!isValidDateKey(values.date)) {
    errors.date = 'Enter a valid date.'
  } else if (values.date > todayKey) {
    errors.date = 'Transactions cannot be dated in the future.'
  } else if (parseDateKey(values.date) < new Date(now.getFullYear() - 5, now.getMonth(), now.getDate())) {
    errors.date = 'Choose a date within the last 5 years.'
  }

  const note = String(values.note ?? '').trim()
  if (note.length > 160) {
    errors.note = 'Keep notes under 160 characters.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: {
      description,
      type,
      amount,
      category: values.category,
      date: values.date,
      note,
    },
  }
}

export const validateRecurring = (values, now = new Date()) => {
  const errors = {}
  const name = String(values.name ?? '').trim()
  const amount = parseAmount(values.amount)
  const amountText = String(values.amount ?? '').replace(/,/g, '').trim()
  const todayKey = toDateKey(now)
  const categoryIds = EXPENSE_CATEGORIES.map((category) => category.id)

  if (name.length < 2) {
    errors.name = 'Add a name for this payment.'
  } else if (name.length > 60) {
    errors.name = 'Keep the name under 60 characters.'
  }

  if (!amountText) {
    errors.amount = 'Enter an amount.'
  } else if (!/^\d+(\.\d{1,2})?$/.test(amountText)) {
    errors.amount = 'Enter a valid amount with up to 2 decimal places.'
  } else if (!Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Amount must be greater than zero.'
  } else if (amount > 1000000000) {
    errors.amount = 'Amount cannot exceed ₦1,000,000,000.'
  }

  if (!values.category || !categoryIds.includes(values.category)) {
    errors.category = 'Choose a category.'
  }

  if (!values.frequency || !FREQUENCY_MAP[values.frequency]) {
    errors.frequency = 'Choose how often this payment repeats.'
  }

  if (!values.nextPaymentDate) {
    errors.nextPaymentDate = 'Choose the next payment date.'
  } else if (!isValidDateKey(values.nextPaymentDate)) {
    errors.nextPaymentDate = 'Enter a valid date.'
  } else if (values.nextPaymentDate < todayKey) {
    errors.nextPaymentDate = 'The next payment date cannot be in the past.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: {
      name,
      amount,
      category: values.category,
      frequency: values.frequency,
      nextPaymentDate: values.nextPaymentDate,
    },
  }
}

export const validateDisplayName = (displayName) => {
  const name = String(displayName ?? '').trim()
  if (!name) return { valid: false, error: 'Enter your display name.' }
  if (name.length < 2) return { valid: false, error: 'Use at least 2 characters.' }
  if (name.length > 40) return { valid: false, error: 'Keep your name under 40 characters.' }
  return { valid: true, error: '', name }
}
