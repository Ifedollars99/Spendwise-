import { useId } from 'react'
import { AlertCircle, RotateCcw, Search, X } from 'lucide-react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../data/categories'
import { toDateKey } from '../../utils/dates'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Field, Input, Select } from '../ui/Field'

export const PERIOD_OPTIONS = [
  { value: 'all', label: 'All time' },
  { value: 'this-month', label: 'This month' },
  { value: 'last-month', label: 'Last month' },
  { value: 'last-30', label: 'Last 30 days' },
  { value: 'last-90', label: 'Last 90 days' },
  { value: 'custom', label: 'Custom range' },
]

const selectClass = 'h-10'

export function TransactionsToolbar({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
  rangeError,
}) {
  const searchId = useId()
  const typeId = useId()
  const categoryId = useId()
  const periodId = useId()
  const fromId = useId()
  const toId = useId()
  const todayKey = toDateKey(new Date())

  const showExpenses = filters.type !== 'income'
  const showIncome = filters.type !== 'expense'
  const isAllTypes = filters.type === 'all'

  return (
    <Card className="p-3">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.6fr)_repeat(3,minmax(120px,1fr))_auto] xl:items-center">
        <div className="relative sm:col-span-2 xl:col-span-1">
          <label htmlFor={searchId} className="sr-only">
            Search transactions
          </label>
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-3.5 z-10 -translate-y-1/2 text-subtle"
            aria-hidden="true"
          />
          <Input
            id={searchId}
            type="text"
            value={filters.search}
            onChange={(event) => onChange('search', event.target.value)}
            placeholder="Search description, category or reference…"
            className="h-10 pr-9 pl-9 text-[12.5px]"
            autoComplete="off"
          />
          {filters.search ? (
            <button
              type="button"
              onClick={() => onChange('search', '')}
              className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-3 hover:text-ink"
              aria-label="Clear search"
            >
              <X size={13} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div>
          <label htmlFor={typeId} className="sr-only">
            Filter by transaction type
          </label>
          <Select
            id={typeId}
            value={filters.type}
            onChange={(event) => onChange('type', event.target.value)}
            className={selectClass}
          >
            <option value="all">All types</option>
            <option value="expense">Expenses</option>
            <option value="income">Income</option>
          </Select>
        </div>

        <div>
          <label htmlFor={categoryId} className="sr-only">
            Filter by category
          </label>
          <Select
            id={categoryId}
            value={filters.category}
            onChange={(event) => onChange('category', event.target.value)}
            className={selectClass}
          >
            <option value="all">All categories</option>
            {isAllTypes ? (
              <>
                {showExpenses ? (
                  <optgroup label="Expenses">
                    {EXPENSE_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </optgroup>
                ) : null}
                {showIncome ? (
                  <optgroup label="Income">
                    {INCOME_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </optgroup>
                ) : null}
              </>
            ) : (
              (showIncome ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))
            )}
          </Select>
        </div>

        <div>
          <label htmlFor={periodId} className="sr-only">
            Filter by date range
          </label>
          <Select
            id={periodId}
            value={filters.period}
            onChange={(event) => onChange('period', event.target.value)}
            className={selectClass}
          >
            {PERIOD_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <Button
          variant="ghost"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="h-10 border border-transparent px-3 text-[12px] text-muted disabled:opacity-35 sm:col-span-2 xl:col-span-1"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset
        </Button>
      </div>

      {filters.period === 'custom' ? (
        <div className="mt-3 border-t border-line pt-3">
          <div className="grid grid-cols-2 gap-3 sm:max-w-md">
            <Field label="From" htmlFor={fromId}>
              <Input
                id={fromId}
                type="date"
                value={filters.customStart}
                max={todayKey}
                onChange={(event) => onChange('customStart', event.target.value)}
                className="h-10 text-[12px]"
                aria-invalid={rangeError ? 'true' : undefined}
              />
            </Field>
            <Field label="To" htmlFor={toId}>
              <Input
                id={toId}
                type="date"
                value={filters.customEnd}
                max={todayKey}
                onChange={(event) => onChange('customEnd', event.target.value)}
                className="h-10 text-[12px]"
                aria-invalid={rangeError ? 'true' : undefined}
              />
            </Field>
          </div>
          {rangeError ? (
            <p
              className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-negative"
              role="alert"
            >
              <AlertCircle size={13} aria-hidden="true" />
              The start date must be on or before the end date.
            </p>
          ) : null}
        </div>
      ) : null}
    </Card>
  )
}
