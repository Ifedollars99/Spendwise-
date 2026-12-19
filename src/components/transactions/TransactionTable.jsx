import { ChevronRight } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { usePreferences } from '../../hooks/usePreferences'
import { formatDate, parseDateKey } from '../../utils/dates'
import { CategoryIcon } from '../ui/CategoryIcon'

const formatTableDate = (dateKey, now = new Date()) => {
  const date = parseDateKey(dateKey)
  if (!date) return '—'
  const sameYear = date.getFullYear() === now.getFullYear()
  return formatDate(dateKey, { year: sameYear ? undefined : 'numeric' })
}

function Amount({ transaction, money }) {
  const isIncome = transaction.type === 'income'
  return (
    <span
      className={`numeric whitespace-nowrap text-[12.5px] font-bold ${
        isIncome ? 'text-positive' : 'text-ink'
      }`}
    >
      {isIncome ? '+' : '−'}
      {money(transaction.amount)}
    </span>
  )
}

export function TransactionTable({ transactions, onSelect }) {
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
                Transaction
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Date
              </th>
              <th
                scope="col"
                className="px-5 py-3 text-right text-[9.5px] font-bold tracking-[0.12em] text-subtle uppercase"
              >
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const category = getCategory(transaction.category)
              const dateKey = transaction.date.slice(0, 10)
              return (
                <tr
                  key={transaction.id}
                  onClick={() => onSelect(transaction)}
                  className="group cursor-pointer border-b border-line transition-colors last:border-b-0 hover:bg-surface-2/70"
                >
                  <td className="max-w-[320px] px-5 py-3.5">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        onSelect(transaction)
                      }}
                      className="flex min-w-0 max-w-full items-center gap-3 text-left"
                      aria-label={`View details for ${transaction.description}`}
                    >
                      <CategoryIcon categoryId={transaction.category} size="md" />
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-semibold text-ink">
                          {transaction.description}
                        </span>
                        <span className="mt-0.5 block truncate text-[10.5px] text-subtle">
                          {transaction.source === 'user'
                            ? 'Added by you'
                            : transaction.method || 'Card'}
                        </span>
                      </span>
                    </button>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap text-[11.5px] font-medium text-muted">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: category.color }}
                        aria-hidden="true"
                      />
                      {category.name}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-[11.5px] font-medium text-muted">
                    {formatTableDate(dateKey)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="inline-flex items-center gap-2">
                      <Amount transaction={transaction} money={money} />
                      <ChevronRight
                        size={14}
                        className="text-subtle opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-line md:hidden" aria-label="Transactions">
        {transactions.map((transaction) => {
          const category = getCategory(transaction.category)
          return (
            <li key={transaction.id}>
              <button
                type="button"
                onClick={() => onSelect(transaction)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors active:bg-surface-2"
                aria-label={`View details for ${transaction.description}`}
              >
                <CategoryIcon categoryId={transaction.category} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-semibold text-ink">
                    {transaction.description}
                  </span>
                  <span className="mt-1 block truncate text-[10.5px] text-subtle">
                    {category.name} · {formatTableDate(transaction.date.slice(0, 10))}
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <Amount transaction={transaction} money={money} />
                  <span className="text-[9.5px] font-medium text-subtle">
                    {transaction.type === 'income' ? 'Income' : 'Expense'}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
