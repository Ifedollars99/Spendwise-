import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesColumn,
  Minus,
  ReceiptText,
} from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { cn } from '../../utils/cn'
import { formatPercent } from '../../utils/currency'
import { Card } from '../ui/Card'
import { CategoryIcon } from '../ui/CategoryIcon'

function TotalSpentCard({ analytics }) {
  const { money } = usePreferences()
  const { current, expensesChangePct, expensesChangeAmount, currentLabel, previousLabel } =
    analytics
  const hasComparison = expensesChangePct != null
  const isNeutral = !hasComparison || Math.abs(expensesChangePct) < 0.05
  const isUp = hasComparison && expensesChangePct > 0
  const ChangeIcon = isNeutral ? Minus : isUp ? ArrowUpRight : ArrowDownRight
  const changeLabel = !hasComparison
    ? 'No prior data'
    : `${isUp ? '+' : expensesChangePct < 0 ? '−' : ''}${Math.abs(expensesChangePct).toFixed(1)}%`

  return (
    <section className="relative overflow-hidden rounded-[22px] bg-[var(--hero)] p-5 text-[#f6f3eb] shadow-card dark:border dark:border-[#2b463a]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(120% 130% at 100% 0%, rgba(111, 202, 163, 0.2), transparent 58%)',
        }}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-3">
        <p className="text-[10px] font-bold tracking-[0.13em] text-[var(--hero-muted)] uppercase">
          Total spent
        </p>
        <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.07] text-[#a7e3c6]">
          <ReceiptText size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
      <p className="numeric relative mt-4 text-[25px] leading-none font-bold tracking-[-0.04em] sm:text-[27px]">
        {money(current.expenses)}
      </p>
      <div className="relative mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[10px]">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2 py-1 font-bold',
            isNeutral
              ? 'bg-white/10 text-[#dbe8e2]'
              : isUp
                ? 'bg-[#f3b98b]/15 text-[#f6c9a6]'
                : 'bg-[#a7e3c6]/15 text-[#a7e3c6]',
          )}
        >
          <ChangeIcon size={11} strokeWidth={2.2} aria-hidden="true" />
          {changeLabel}
        </span>
        <span className="text-[var(--hero-muted)]">
          {hasComparison
            ? `vs ${previousLabel} · ${money(Math.abs(expensesChangeAmount), { showDecimals: false })} ${
                expensesChangeAmount > 0 ? 'more' : expensesChangeAmount < 0 ? 'less' : 'difference'
              }`
            : `${currentLabel} so far`}
        </span>
      </div>
    </section>
  )
}

function LightStatCard({ label, icon, children, footnote }) {
  return (
    <Card className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-bold tracking-[0.13em] text-subtle uppercase">{label}</p>
        {icon}
      </div>
      <div className="mt-4 min-w-0">{children}</div>
      {footnote ? <p className="mt-4 text-[10px] leading-relaxed text-muted">{footnote}</p> : null}
    </Card>
  )
}

export function AnalyticsStatCards({ analytics }) {
  const { money } = usePreferences()
  const { highestCategory, dailyAverage, daysElapsed, monthlyAverage, monthlySeries } = analytics
  const completedMonths = monthlySeries.filter((month) => !month.isCurrent).length

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <TotalSpentCard analytics={analytics} />

      <LightStatCard
        label="Daily average"
        icon={
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-brand-soft text-brand">
            <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" />
          </span>
        }
        footnote={`Across ${daysElapsed} ${daysElapsed === 1 ? 'day' : 'days'} so far this month.`}
      >
        <p className="numeric truncate text-[25px] leading-none font-bold tracking-[-0.04em] text-ink sm:text-[27px]">
          {money(dailyAverage)}
        </p>
      </LightStatCard>

      <LightStatCard
        label="Biggest category"
        icon={
          highestCategory ? (
            <CategoryIcon categoryId={highestCategory.id} size="sm" />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-surface-3 text-muted">
              <Minus size={15} aria-hidden="true" />
            </span>
          )
        }
        footnote={
          highestCategory
            ? `${money(highestCategory.amount)} · ${formatPercent(highestCategory.percentage, 0)} of spending`
            : 'No expenses recorded this month yet.'
        }
      >
        <p className="truncate text-[21px] leading-none font-bold tracking-[-0.035em] text-ink sm:text-[23px]">
          {highestCategory ? highestCategory.name : '—'}
        </p>
      </LightStatCard>

      <LightStatCard
        label="Monthly average"
        icon={
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-surface-3 text-ink-2">
            <ChartNoAxesColumn size={15} strokeWidth={1.8} aria-hidden="true" />
          </span>
        }
        footnote={`Average spending over ${completedMonths} completed months.`}
      >
        <p className="numeric truncate text-[25px] leading-none font-bold tracking-[-0.04em] text-ink sm:text-[27px]">
          {money(monthlyAverage)}
        </p>
      </LightStatCard>
    </div>
  )
}
