import { useEffect, useId, useState } from 'react'
import { Repeat2 } from 'lucide-react'
import { EXPENSE_CATEGORIES } from '../../data/categories'
import { FREQUENCIES, getFrequency, getMonthlyEquivalent } from '../../data/recurring'
import { usePreferences } from '../../hooks/usePreferences'
import { useToast } from '../../hooks/useToast'
import { createRecurring, updateRecurring } from '../../services/recurringService'
import {
  convertFromNgn,
  convertToNgn,
  formatCurrency,
  getCurrencySymbol,
} from '../../utils/currency'
import { addDays, parseDateKey, toDateKey } from '../../utils/dates'
import { validateRecurring } from '../../utils/validation'
import { Button } from '../ui/Button'
import { Field, Input, Select } from '../ui/Field'
import { Modal } from '../ui/Modal'

const toInputAmount = (amountNgn, currency) => {
  const converted = convertFromNgn(amountNgn, currency)
  return String(Number(converted.toFixed(2)))
}

const getInitialForm = (recurring, preferences, todayKey) => {
  if (recurring) {
    return {
      name: recurring.name,
      amount: toInputAmount(recurring.amount, preferences.currency),
      category: recurring.category,
      frequency: recurring.frequency,
      nextPaymentDate: recurring.nextPaymentDate,
    }
  }
  const today = parseDateKey(todayKey) ?? new Date()
  return {
    name: '',
    amount: '',
    category: 'subscriptions',
    frequency: 'monthly',
    nextPaymentDate: toDateKey(addDays(today, 7)),
  }
}

export function RecurringFormModal({ open, onClose, onSaved, recurring = null }) {
  const { preferences, money } = usePreferences()
  const { addToast } = useToast()
  const formId = useId()
  const fieldPrefix = useId()
  const todayKey = toDateKey(new Date())
  const isEditing = Boolean(recurring)

  const [form, setForm] = useState(() => getInitialForm(recurring, preferences, todayKey))
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setForm(getInitialForm(recurring, preferences, todayKey))
      setErrors({})
      setSubmitting(false)
    }
    // Reset only when the dialog opens for a different payment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, recurring?.id, preferences.currency, todayKey])

  const currencySymbol = getCurrencySymbol(preferences.currency)
  const rawAmount = String(form.amount).replace(/,/g, '').trim()
  const amountIsValid = /^\d+(\.\d{1,2})?$/.test(rawAmount) && Number(rawAmount) > 0
  const baselineInput = recurring
    ? toInputAmount(recurring.amount, preferences.currency)
    : null
  const isUnchangedBaseline = Boolean(recurring) && rawAmount === baselineInput
  const convertedAmountNgn = amountIsValid
    ? Math.round(convertToNgn(Number(rawAmount), preferences.currency) * 100) / 100
    : 0
  const amountNgn = isUnchangedBaseline ? recurring.amount : convertedAmountNgn
  const monthlyPreview = amountNgn > 0 ? getMonthlyEquivalent(amountNgn, form.frequency) : null

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    const nextErrors = {}
    if (!rawAmount) {
      nextErrors.amount = 'Enter an amount.'
    } else if (!/^\d+(\.\d{1,2})?$/.test(rawAmount)) {
      nextErrors.amount = 'Enter a valid amount with up to 2 decimal places.'
    } else if (Number(rawAmount) <= 0) {
      nextErrors.amount = 'Amount must be greater than zero.'
    }

    const baseValues = {
      name: form.name,
      amount: amountNgn,
      category: form.category,
      frequency: form.frequency,
      nextPaymentDate: form.nextPaymentDate,
    }
    const validation = validateRecurring(baseValues)
    const formErrors = { ...validation.errors, ...nextErrors }

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }

    setSubmitting(true)
    setErrors({})

    try {
      const saved = isEditing
        ? await updateRecurring(recurring.id, validation.values)
        : await createRecurring(validation.values)
      const savedMonthly = getMonthlyEquivalent(saved.amount, saved.frequency)
      addToast({
        title: isEditing ? 'Recurring payment updated' : 'Recurring payment added',
        description: `${saved.name} · ${money(savedMonthly)} estimated per month`,
        variant: 'success',
      })
      onSaved?.(saved)
      onClose()
    } catch (error) {
      if (error?.errors) setErrors(error.errors)
      addToast({
        title: isEditing ? 'Could not update payment' : 'Could not add payment',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const nameId = `${fieldPrefix}-name`
  const amountId = `${fieldPrefix}-amount`
  const categoryId = `${fieldPrefix}-category`
  const frequencyId = `${fieldPrefix}-frequency`
  const dateId = `${fieldPrefix}-date`

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!submitting) onClose()
      }}
      title={isEditing ? 'Edit recurring payment' : 'Add recurring payment'}
      description={
        isEditing
          ? 'Update the amount, schedule or next payment date.'
          : 'Track a bill or subscription that repeats. It stays on this device.'
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={submitting}>
            {isEditing ? 'Save changes' : 'Add payment'}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field label="Payment name" htmlFor={nameId} error={errors.name}>
          <Input
            id={nameId}
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="e.g. Netflix Premium"
            maxLength={60}
            data-autofocus="true"
            error={errors.name}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Amount per charge"
            htmlFor={amountId}
            error={errors.amount}
            hint={
              preferences.currency !== 'NGN'
                ? `Converted from ${preferences.currency} at the demo rate.`
                : undefined
            }
          >
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-subtle">
                {currencySymbol}
              </span>
              <Input
                id={amountId}
                inputMode="decimal"
                value={form.amount}
                onChange={(event) => updateField('amount', event.target.value)}
                placeholder="0.00"
                className="numeric pl-8"
                error={errors.amount}
              />
            </div>
          </Field>

          <Field label="Frequency" htmlFor={frequencyId} error={errors.frequency}>
            <Select
              id={frequencyId}
              value={form.frequency}
              onChange={(event) => updateField('frequency', event.target.value)}
              error={errors.frequency}
            >
              {FREQUENCIES.map((frequency) => (
                <option key={frequency.id} value={frequency.id}>
                  {frequency.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category" htmlFor={categoryId} error={errors.category}>
            <Select
              id={categoryId}
              value={form.category}
              onChange={(event) => updateField('category', event.target.value)}
              error={errors.category}
            >
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label="Next payment date"
            htmlFor={dateId}
            error={errors.nextPaymentDate}
          >
            <Input
              id={dateId}
              type="date"
              value={form.nextPaymentDate}
              min={todayKey}
              onChange={(event) => updateField('nextPaymentDate', event.target.value)}
              error={errors.nextPaymentDate}
            />
          </Field>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface-2 px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Repeat2 size={16} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-ink-2">Estimated monthly cost</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-subtle">
                {monthlyPreview != null
                  ? `Billed ${getFrequency(form.frequency).label.toLowerCase()}, normalised to a monthly figure.`
                  : 'Enter an amount to see the monthly equivalent.'}
              </p>
            </div>
          </div>
          <p className="numeric shrink-0 text-[14px] font-bold text-ink">
            {monthlyPreview != null
              ? formatCurrency(Math.round(monthlyPreview * 100) / 100, preferences)
              : '—'}
          </p>
        </div>
      </form>
    </Modal>
  )
}
