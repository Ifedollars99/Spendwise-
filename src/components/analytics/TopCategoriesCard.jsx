import { ChartPie } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { Card } from '../ui/Card'
import { CategoryIcon } from '../ui/CategoryIcon'
import { EmptyState } from '../ui/EmptyState'
import { SpendingTrendBadge } from './SpendingTrendBadge'

export function TopCategoriesCard({ categories }) {
  const { money } = usePreferences()
  const topAmount = categories[0]?.amount || 1

  return (
    <Card className="flex h-full flex-col p-5 sm:p-6">
      <div>
        <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
          Top spending categories
        </h2>
        <p className="mt-1 text-[11px] text-muted">Where most of your money went this month.</p>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          icon={ChartPie}
          title="Nothing to rank yet"
          description="Add an expense this month and your biggest categories will show up here."
          className="flex-1"
        />
      ) : (
        <ol className="mt-5 flex flex-1 flex-col justify-center gap-5">
          {categories.map((category) => (
            <li key={category.id}>
              <div className="flex items-start gap-3">
                <CategoryIcon categoryId={category.id} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate text-[12.5px] font-semibold text-ink">
                      {category.name}
                    </p>
                    <p className="numeric shrink-0 text-[12.5px] font-bold text-ink">
                      {money(category.amount)}
                    </p>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <p className="text-[10px] text-subtle">
                      {Math.round(category.percentage)}% of spending
                    </p>
                    <SpendingTrendBadge
                      changePct={category.changePct}
                      previousAmount={category.previousAmount}
                      currentAmount={category.amount}
                    />
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                    <div
                      className="h-full rounded-full transition-[width] duration-700"
                      style={{
                        width: `${Math.max(3, (category.amount / topAmount) * 100)}%`,
                        backgroundColor: category.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}
