import { CalendarClock, CalendarRange, Repeat2 } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { Card } from '../ui/Card'

export function RecurringSummaryCards({ summary, dueSoonAmount }) {
  const { money } = usePreferences()
  const count = summary.count
  const dueSoonCount = summary.dueSoonCount
  const overdueCount = summary.overdueCount

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
            Estimated monthly cost
          </p>
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.07] text-[#a7e3c6]">
            <Repeat2 size={15} strokeWidth={1.9} aria-hidden="true" />
          </span>
        </div>
        <p className="numeric relative mt-4 text-[25px] leading-none font-bold tracking-[-0.04em] sm:text-[27px]">
          {money(summary.monthlyTotal)}
        </p>
        <p className="relative mt-4 text-[10px] leading-relaxed text-[var(--hero-muted)]">
          Normalised across {count} active {count === 1 ? 'payment' : 'payments'}.
        </p>
      </section>

      <Card className="flex h-full flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[10px] font-bold tracking-[0.13em] text-subtle uppercase">
            Annual outlook
          </p>
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-surface-3 text-ink-2">
            <CalendarRange size={15} strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>
        <p className="numeric mt-4 text-[25px] leading-none font-bold tracking-[-0.04em] text-ink sm:text-[27px]">
          {money(summary.annualTotal)}
        </p>
        <p className="mt-4 text-[10px] leading-relaxed text-muted">
          Projected over 12 months at today&apos;s payment amounts.
        </p>
      </Card>

      <Card className="flex h-full flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[10px] font-bold tracking-[0.13em] text-subtle uppercase">
            Due in next 30 days
          </p>
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-brand-soft text-brand">
            <CalendarClock size={15} strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>
        <p className="numeric mt-4 text-[25px] leading-none font-bold tracking-[-0.04em] text-ink sm:text-[27px]">
          {money(dueSoonAmount)}
        </p>
        <p className="mt-4 text-[10px] leading-relaxed text-muted">
          {dueSoonCount} {dueSoonCount === 1 ? 'payment' : 'payments'} coming up
          {overdueCount > 0 ? (
            <span className="font-semibold text-negative">
              {' '}
              · {overdueCount} {overdueCount === 1 ? 'is' : 'are'} overdue
            </span>
          ) : (
            '.'
          )}
        </p>
      </Card>
    </div>
  )
}
