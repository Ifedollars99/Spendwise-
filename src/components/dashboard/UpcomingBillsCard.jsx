import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarClock } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { getRelativeDueLabel } from '../../utils/dates'
import { Card } from '../ui/Card'
import { CategoryIcon } from '../ui/CategoryIcon'
import { EmptyState } from '../ui/EmptyState'

export function UpcomingBillsCard({ bills, recurringSummary }) {
  const { money } = usePreferences()

  return (
    <Card className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">Upcoming bills</h2>
          <p className="mt-1 text-[11px] text-muted">Recurring payments coming up next.</p>
        </div>
        <Link
          to="/recurring"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold text-brand transition-colors hover:text-brand-strong"
        >
          Manage
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>

      {bills.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="Nothing due soon"
          description="You have no upcoming recurring payments in the next 30 days."
          className="flex-1"
        />
      ) : (
        <ul className="-mx-2 mt-3 flex-1" aria-label="Upcoming recurring payments">
          {bills.map((bill) => {
            const due = getRelativeDueLabel(bill.nextPaymentDate)
            return (
              <li
                key={bill.id}
                className="flex items-center gap-3 border-b border-line px-2 py-3 last:border-b-0"
              >
                <CategoryIcon categoryId={bill.category} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{bill.name}</p>
                  <p
                    className={`mt-0.5 text-[10.5px] ${
                      due.tone === 'warning'
                        ? 'font-semibold text-warning'
                        : due.tone === 'negative'
                          ? 'font-semibold text-negative'
                          : 'text-subtle'
                    }`}
                  >
                    {due.label}
                  </p>
                </div>
                <p className="numeric shrink-0 text-[12.5px] font-bold text-ink">
                  {money(bill.amount)}
                </p>
              </li>
            )
          })}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-[11px] text-muted">
          Recurring monthly
          <span className="ml-1 text-subtle">
            · {recurringSummary.count} {recurringSummary.count === 1 ? 'payment' : 'payments'}
          </span>
        </p>
        <p className="numeric text-[13px] font-bold text-ink">
          {money(recurringSummary.monthlyTotal)}
          <span className="text-[10px] font-medium text-subtle">/mo</span>
        </p>
      </div>
    </Card>
  )
}
