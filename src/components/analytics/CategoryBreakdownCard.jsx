import { ChartPie } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { Card } from '../ui/Card'
import { CategoryIcon } from '../ui/CategoryIcon'
import { SpendingTrendBadge } from './SpendingTrendBadge'

const formatShare = (percentage) => {
  if (percentage === 0) return '0%'
  if (percentage >= 10) return `${Math.round(percentage)}%`
  return `${percentage.toFixed(1)}%`
}

export function CategoryBreakdownCard({ categories, previousLabel }) {
  const { money } = usePreferences()

  return (
    <Card className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
            Spending by category
          </h2>
          <p className="mt-1 text-[11px] text-muted">
            This month compared with {previousLabel}.
          </p>
        </div>
      </div>

      <ul className="mt-5 flex-1 divide-y divide-line" aria-label="Spending by category">
        {categories.length === 0 ? (
          <li className="flex h-full flex-col items-center justify-center py-12 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-3 text-muted">
              <ChartPie size={19} aria-hidden="true" />
            </span>
            <p className="mt-3 text-xs font-semibold text-ink">No spending recorded yet</p>
            <p className="mt-1 max-w-[230px] text-[11px] leading-relaxed text-muted">
              Add an expense this month and its category will show up here with a comparison to
              last month.
            </p>
          </li>
        ) : null}
        {categories.map((category) => {
          const width = Math.min(100, Math.max(0, category.percentage))
          const count = category.transactionCount
          return (
            <li key={category.id} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-start gap-3">
                <CategoryIcon categoryId={category.id} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate text-[12.5px] font-semibold text-ink">{category.name}</p>
                    <p className="numeric shrink-0 text-[12.5px] font-bold text-ink">
                      {money(category.amount)}
                    </p>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <p className="min-w-0 truncate text-[10px] text-subtle">
                      {formatShare(category.percentage)} of spending · {count}{' '}
                      {count === 1 ? 'transaction' : 'transactions'}
                    </p>
                    <span
                      className="shrink-0"
                      title={`${money(category.previousAmount)} in ${previousLabel}`}
                    >
                      <SpendingTrendBadge
                        changePct={category.changePct}
                        previousAmount={category.previousAmount}
                        currentAmount={category.amount}
                      />
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                    <div
                      className="h-full rounded-full transition-[width] duration-700 ease-out"
                      style={{ width: `${width}%`, backgroundColor: category.color }}
                    />
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
