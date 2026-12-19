import { Pencil, Trash2 } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { getFrequency } from '../../data/recurring'
import { usePreferences } from '../../hooks/usePreferences'
import { formatDate, getRelativeDueLabel, parseDateKey } from '../../utils/dates'
import { Badge } from '../ui/Badge'
import { CategoryIcon } from '../ui/CategoryIcon'

const formatNextDate = (dateKey, now = new Date()) => {
  const date = parseDateKey(dateKey)
  if (!date) return '—'
  return formatDate(dateKey, {
    year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric',
  })
}

const dueToneClass = (tone) =>
  tone === 'negative'
    ? 'font-semibold text-negative'
    : tone === 'warning'
      ? 'font-semibold text-warning'
      : 'text-subtle'

function IconActions({ item, onEdit, onDelete, className }) {
  const buttonClass =
    'flex h-8 w-8 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-surface-3 hover:text-ink'
  return (
    <div className={`flex items-center gap-1 ${className ?? ''}`}>
      <button
        type="button"
        onClick={() => onEdit(item)}
        className={buttonClass}
        aria-label={`Edit ${item.name}`}
        title="Edit"
      >
        <Pencil size={14} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(item)}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-negative-soft hover:text-negative"
        aria-label={`Delete ${item.name}`}
        title="Delete"
      >
        <Trash2 size={14} aria-hidden="true" />
      </button>
    </div>
  )
}

export function RecurringList({ items, onEdit, onDelete, now = new Date() }) {
  const { money } = usePreferences()

  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-surface-2/60">
              <th
                scope="col"
                className="px-5 py-3 text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Payment
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Frequency
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Next payment
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Monthly est.
              </th>
              <th scope="col" className="px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const category = getCategory(item.category)
              const frequency = getFrequency(item.frequency)
              const due = getRelativeDueLabel(item.nextPaymentDate, now)
              return (
                <tr
                  key={item.id}
                  className="border-b border-line transition-colors last:border-b-0 hover:bg-surface-2/60"
                >
                  <td className="max-w-[270px] px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <CategoryIcon categoryId={item.category} size="md" />
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-[10.5px] text-subtle">
                          {category.name} ·{' '}
                          <span className={item.detected ? 'text-brand' : undefined}>
                            {item.detected ? 'Auto-detected' : 'Added by you'}
                          </span>
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Badge variant="neutral" className="px-2 py-0.5 text-[9.5px]">
                      {frequency.label}
                    </Badge>
                    <p className="numeric mt-1.5 text-[10px] text-subtle">
                      {money(item.amount)} per charge
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <p className="text-[11.5px] font-semibold text-ink-2">
                      {formatNextDate(item.nextPaymentDate, now)}
                    </p>
                    <p className={`mt-0.5 text-[10px] ${dueToneClass(due.tone)}`}>{due.label}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <p className="numeric text-[12.5px] font-bold text-ink">
                      {money(item.monthlyEquivalent)}
                      <span className="ml-0.5 text-[9.5px] font-medium text-subtle">/mo</span>
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 pr-5 text-right">
                    <IconActions
                      item={item}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      className="justify-end"
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-line md:hidden" aria-label="Recurring payments">
        {items.map((item) => {
          const category = getCategory(item.category)
          const frequency = getFrequency(item.frequency)
          const due = getRelativeDueLabel(item.nextPaymentDate, now)
          return (
            <li key={item.id} className="p-4">
              <div className="flex items-start gap-3">
                <CategoryIcon categoryId={item.category} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-ink">{item.name}</p>
                  <p className="mt-0.5 truncate text-[10.5px] text-subtle">
                    {category.name} ·{' '}
                    <span className={item.detected ? 'text-brand' : undefined}>
                      {item.detected ? 'Auto-detected' : 'Added by you'}
                    </span>
                  </p>
                </div>
                <IconActions item={item} onEdit={onEdit} onDelete={onDelete} className="-mr-1 -mt-1" />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-surface-2 p-2.5">
                <div className="min-w-0">
                  <p className="text-[8.5px] font-bold tracking-[0.1em] text-subtle uppercase">
                    Frequency
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-ink-2">{frequency.label}</p>
                  <p className="numeric mt-0.5 truncate text-[9.5px] text-subtle">
                    {money(item.amount)} each
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-[8.5px] font-bold tracking-[0.1em] text-subtle uppercase">
                    Next payment
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-ink-2">
                    {formatNextDate(item.nextPaymentDate, now)}
                  </p>
                  <p className={`mt-0.5 truncate text-[9.5px] ${dueToneClass(due.tone)}`}>
                    {due.label}
                  </p>
                </div>
                <div className="min-w-0 text-right">
                  <p className="text-[8.5px] font-bold tracking-[0.1em] text-subtle uppercase">
                    Monthly est.
                  </p>
                  <p className="numeric mt-1 text-[11px] font-bold text-ink">
                    {money(item.monthlyEquivalent)}
                  </p>
                  <p className="mt-0.5 text-[9.5px] text-subtle">per month</p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
