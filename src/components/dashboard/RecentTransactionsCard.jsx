import { Link } from 'react-router-dom'
import { ArrowUpRight, ReceiptText } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { formatTransactionDate } from '../../utils/dates'
import { getCategory } from '../../data/categories'
import { Card } from '../ui/Card'
import { CategoryIcon } from '../ui/CategoryIcon'
import { EmptyState } from '../ui/EmptyState'

export function RecentTransactionsCard({ transactions, onSelect }) {
  const { money } = usePreferences()

  return (
    <Card className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
            Recent transactions
          </h2>
          <p className="mt-1 text-[11px] text-muted">Your latest activity, newest first.</p>
        </div>
        <Link
          to="/transactions"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold text-brand transition-colors hover:text-brand-strong"
        >
          View all
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          icon={ReceiptText}
          title="No transactions yet"
          description="Add your first transaction to start seeing activity here."
          className="flex-1"
        />
      ) : (
        <ul className="-mx-2 mt-3 flex-1" aria-label="Recent transactions">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === 'income'
            const category = getCategory(transaction.category)
            return (
              <li key={transaction.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => onSelect(transaction)}
                  className="group flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-surface-2"
                  aria-label={`View details for ${transaction.description}`}
                >
                  <CategoryIcon categoryId={transaction.category} size="md" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-semibold text-ink">
                      {transaction.description}
                    </span>
                    <span className="mt-0.5 block truncate text-[10.5px] text-subtle">
                      {category.name} · {formatTransactionDate(transaction.date)}
                    </span>
                  </span>
                  <span
                    className={`numeric shrink-0 text-right text-[12.5px] font-bold ${
                      isIncome ? 'text-positive' : 'text-ink'
                    }`}
                  >
                    {isIncome ? '+' : '−'}
                    {money(transaction.amount)}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
