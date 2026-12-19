import { ArrowDownLeft, ArrowUpRight, TrendingDown, TrendingUp } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { formatPercentChange } from '../../utils/currency'
import { cn } from '../../utils/cn'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

function Delta({ value, favourableWhenUp }) {
  const change = formatPercentChange(value)
  if (!change) {
    return <span className="text-[10px] font-medium text-subtle">No prior data</span>
  }
  const isUp = change.direction === 'up'
  const isNeutral = change.direction === 'neutral'
  const Icon = isUp ? TrendingUp : TrendingDown
  const favourable = isNeutral || (isUp ? favourableWhenUp : !favourableWhenUp)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-[10px] font-bold',
        isNeutral ? 'text-subtle' : favourable ? 'text-positive' : 'text-negative',
      )}
    >
      {!isNeutral ? <Icon size={11} strokeWidth={2.2} aria-hidden="true" /> : null}
      {change.label}
    </span>
  )
}

export function MonthlySnapshotCard({ currentMonth }) {
  const { money } = usePreferences()
  const {
    income,
    expenses,
    savings,
    savingsRate,
    spendingShare,
    expenseChangePct,
    incomeChangePct,
    savingsChangePct,
    comparisonLabel,
    label,
  } = currentMonth

  const hasIncome = income > 0
  const share = hasIncome ? Math.max(0, spendingShare ?? 0) : 0
  const barWidth = Math.min(100, share)
  const overspent = expenses > income

  return (
    <Card className="flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">This month</p>
          <h2 className="mt-1.5 text-[17px] font-bold tracking-[-0.025em] text-ink">
            Monthly snapshot
          </h2>
        </div>
        <Badge variant="outline">{label}</Badge>
      </div>
      <p className="mt-1.5 text-[11px] text-subtle">Compared with {comparisonLabel}</p>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-positive-soft text-positive">
              <ArrowDownLeft size={13} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="text-[11px] font-semibold text-muted">Income</span>
          </div>
          <p className="numeric mt-2 truncate text-[18px] font-bold tracking-[-0.03em] text-ink sm:text-[19px] xl:text-[21px]">
            +{money(income)}
          </p>
          <div className="mt-1.5">
            <Delta value={incomeChangePct} favourableWhenUp />
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-surface-3 text-ink-2">
              <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="text-[11px] font-semibold text-muted">Expenses</span>
          </div>
          <p className="numeric mt-2 truncate text-[18px] font-bold tracking-[-0.03em] text-ink sm:text-[19px] xl:text-[21px]">
            −{money(expenses)}
          </p>
          <div className="mt-1.5">
            <Delta value={expenseChangePct} favourableWhenUp={false} />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between gap-3 text-[11px]">
          <span className="font-semibold text-ink-2">Spent of income</span>
          <span className="numeric font-bold text-ink">
            {hasIncome ? `${Math.round(spendingShare)}%` : '—'}
          </span>
        </div>
        <div
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-3"
          role="progressbar"
          aria-label="Share of income spent this month"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(barWidth)}
        >
          <div
            className={cn(
              'h-full rounded-full transition-[width] duration-700 ease-out',
              overspent ? 'bg-negative' : 'bg-brand',
            )}
            style={{ width: `${barWidth}%` }}
          />
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-subtle">
          {!hasIncome
            ? 'Add income this month to compare spending against what you earned.'
            : overspent
              ? 'Spending is above income for the month so far.'
              : `${money(Math.max(0, income - expenses))} of your income is still unspent.`}
        </p>
      </div>

      <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-medium text-muted">Net saved</p>
            {savingsChangePct != null ? (
              <span className="hidden sm:inline-flex xl:hidden 2xl:inline-flex">
                <Delta value={savingsChangePct} favourableWhenUp />
              </span>
            ) : null}
          </div>
          <p
            className={cn(
              'numeric mt-1 text-[23px] leading-none font-bold tracking-[-0.035em]',
              savings < 0 ? 'text-negative' : 'text-positive',
            )}
          >
            {savings < 0 ? `−${money(Math.abs(savings))}` : money(savings)}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[9px] font-bold tracking-[0.13em] text-subtle uppercase">
            Savings rate
          </p>
          <p
            className={cn(
              'numeric mt-1 text-[23px] leading-none font-bold tracking-[-0.03em]',
              savingsRate != null && savingsRate < 0 ? 'text-negative' : 'text-ink',
            )}
          >
            {savingsRate == null ? '—' : `${Math.round(savingsRate)}%`}
          </p>
        </div>
      </div>
    </Card>
  )
}
