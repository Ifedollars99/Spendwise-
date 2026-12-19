import { useEffect, useId, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { getCategoriesForType } from '../../data/categories'
import { usePreferences } from '../../hooks/usePreferences'
import { useToast } from '../../hooks/useToast'
import { addTransaction } from '../../services/financeService'
import { cn } from '../../utils/cn'
import { convertToNgn, formatCurrency, getCurrencySymbol } from '../../utils/currency'
import { toDateKey } from '../../utils/dates'
import { parseAmount, validateTransaction } from '../../utils/validation'
import { Button } from '../ui/Button'
import { Field, Input, Select, Textarea } from '../ui/Field'
import { Modal } from '../ui/Modal'

const getInitialForm = (todayKey) => ({
  type: 'expense',
  description: '',
  amount: '',
  category: 'food',
  date: todayKey,
  note: '',
})

export function TransactionFormModal({ open, onClose, onSaved }) {
  const { preferences } = usePreferences()
  const { addToast } = useToast()
  const formId = useId()
  const fieldPrefix = useId()
  const todayKey = toDateKey(new Date())
  const [form, setForm] = useState(() => getInitialForm(todayKey))
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setForm(getInitialForm(todayKey))
      setErrors({})
      setSubmitting(false)
    }
  }, [open, todayKey])

  const currencySymbol = getCurrencySymbol(preferences.currency)
  const amountValue = parseAmount(form.amount)
  const amountInNgn =
    Number.isFinite(amountValue) && amountValue > 0
      ? Math.round(convertToNgn(amountValue, preferences.currency) * 100) / 100
      : 0

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleTypeChange = (type) => {
    const firstCategory = getCategoriesForType(type)[0]?.id ?? ''
    setForm((current) => ({ ...current, type, category: firstCategory }))
    setErrors((current) => {
      const next = { ...current }
      delete next.type
      delete next.category
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    const rawAmount = String(form.amount).replace(/,/g, '').trim()
    const nextErrors = {}

    if (!rawAmount) {
      nextErrors.amount = 'Enter an amount.'
    } else if (!/^\d+(\.\d{1,2})?$/.test(rawAmount)) {
      nextErrors.amount = 'Enter a valid amount with up to 2 decimal places.'
    }

    const baseValues = {
      ...form,
      amount: amountInNgn,
    }
    const validation = validateTransaction(baseValues)
    const formErrors = { ...validation.errors, ...nextErrors }

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }

    setSubmitting(true)
    setErrors({})

    try {
      const created = await addTransaction(baseValues)
      addToast({
        title: 'Transaction added',
        description: `${created.description} · ${formatCurrency(created.amount, preferences)}`,
        variant: 'success',
      })
      onSaved?.(created)
      onClose()
    } catch (error) {
      if (error?.errors) setErrors(error.errors)
      addToast({
        title: 'Could not add transaction',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const categories = getCategoriesForType(form.type)
  const descriptionId = `${fieldPrefix}-description`
  const amountId = `${fieldPrefix}-amount`
  const categoryId = `${fieldPrefix}-category`
  const dateId = `${fieldPrefix}-date`
  const noteId = `${fieldPrefix}-note`

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!submitting) onClose()
      }}
      title="Add transaction"
      description="Log money in or out. New entries are saved on this device."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={submitting}>
            Save transaction
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-ink-2">Type</span>
          <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-line bg-surface-2 p-1.5">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={cn(
                'flex h-9 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition-all',
                form.type === 'expense'
                  ? 'bg-surface text-ink shadow-sm ring-1 ring-line'
                  : 'text-muted hover:text-ink',
              )}
              aria-pressed={form.type === 'expense'}
            >
              <ArrowUpRight size={14} className="text-negative" aria-hidden="true" />
              Expense
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={cn(
                'flex h-9 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition-all',
                form.type === 'income'
                  ? 'bg-surface text-ink shadow-sm ring-1 ring-line'
                  : 'text-muted hover:text-ink',
              )}
              aria-pressed={form.type === 'income'}
            >
              <ArrowDownLeft size={14} className="text-positive" aria-hidden="true" />
              Income
            </button>
          </div>
          {errors.type ? <p className="mt-1.5 text-[11px] text-negative">{errors.type}</p> : null}
        </div>

        <Field label="Description" htmlFor={descriptionId} error={errors.description}>
          <Input
            id={descriptionId}
            value={form.description}
            onChange={(event) => updateField('description', event.target.value)}
            placeholder="e.g. Groceries — Shoprite"
            maxLength={80}
            data-autofocus="true"
            error={errors.description}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Amount"
            htmlFor={amountId}
            error={errors.amount}
            hint={
              preferences.currency !== 'NGN' && amountInNgn > 0
                ? `Recorded as ${formatCurrency(amountInNgn, { currency: 'NGN', showDecimals: true })} at the demo rate.`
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

          <Field label="Date" htmlFor={dateId} error={errors.date}>
            <Input
              id={dateId}
              type="date"
              value={form.date}
              max={todayKey}
              onChange={(event) => updateField('date', event.target.value)}
              error={errors.date}
            />
          </Field>
        </div>

        <Field label="Category" htmlFor={categoryId} error={errors.category}>
          <Select
            id={categoryId}
            value={form.category}
            onChange={(event) => updateField('category', event.target.value)}
            error={errors.category}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Note" htmlFor={noteId} optional error={errors.note}>
          <Textarea
            id={noteId}
            value={form.note}
            onChange={(event) => updateField('note', event.target.value)}
            placeholder="Add context for later (optional)"
            maxLength={160}
            error={errors.note}
            className="min-h-[76px]"
          />
        </Field>

        {preferences.currency !== 'NGN' ? (
          <p className="rounded-lg bg-surface-2 px-3 py-2 text-[10px] leading-relaxed text-subtle">
            Your display currency is {preferences.currency}. Amounts are converted to Naira before
            they are stored.
          </p>
        ) : null}
      </form>
    </Modal>
  )
}
