import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { BalanceCard } from '../components/dashboard/BalanceCard'
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton'
import { MonthlySnapshotCard } from '../components/dashboard/MonthlySnapshotCard'
import { RecentTransactionsCard } from '../components/dashboard/RecentTransactionsCard'
import { UpcomingBillsCard } from '../components/dashboard/UpcomingBillsCard'
import { CashFlowChart } from '../components/charts/CashFlowChart'
import { SpendingDonut } from '../components/charts/SpendingDonut'
import { TransactionDetailsDrawer } from '../components/transactions/TransactionDetailsDrawer'
import { TransactionFormModal } from '../components/transactions/TransactionFormModal'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ErrorState } from '../components/ui/ErrorState'
import { PageHeader } from '../components/ui/PageHeader'
import { useAsyncData } from '../hooks/useAsyncData'
import { usePageTitle } from '../hooks/usePageTitle'
import { usePreferences } from '../hooks/usePreferences'
import { fetchDashboard } from '../services/financeService'
import { getGreeting, getTodayLabel } from '../utils/dates'

export function DashboardPage() {
  usePageTitle('Overview')
  const { preferences } = usePreferences()
  const { data, error, loading, refetch } = useAsyncData(() => fetchDashboard(), [])
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)

  const now = new Date()
  const firstName = preferences.displayName.trim().split(/\s+/)[0] || preferences.displayName

  return (
    <div className="space-y-6 sm:space-y-7">
      <PageHeader
        className="animate-rise"
        eyebrow={`${getTodayLabel(now)} · Overview`}
        title={
          <>
            {getGreeting(now)},{' '}
            <span className="font-display text-[1.1em] font-normal tracking-[-0.01em] text-brand italic">
              {firstName}.
            </span>
          </>
        }
        description="Here's how your money is moving this month."
        actions={
          <Button onClick={() => setIsAddOpen(true)}>
            <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            Add transaction
          </Button>
        }
      />

      {loading ? (
        <DashboardSkeleton />
      ) : error ? (
        <Card>
          <ErrorState
            title="We couldn't load your overview"
            description="Your dashboard data is unavailable right now. Check your browser storage settings and try again."
            onRetry={refetch}
          />
        </Card>
      ) : data ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
          <div
            className="animate-rise lg:col-span-1 xl:col-span-7"
            style={{ animationDelay: '40ms' }}
          >
            <BalanceCard
              totalBalance={data.totalBalance}
              accounts={data.accounts}
              currentMonth={data.currentMonth}
            />
          </div>

          <div
            className="animate-rise lg:col-span-1 xl:col-span-5"
            style={{ animationDelay: '90ms' }}
          >
            <MonthlySnapshotCard currentMonth={data.currentMonth} />
          </div>

          <div
            className="animate-rise lg:col-span-1 xl:col-span-7"
            style={{ animationDelay: '140ms' }}
          >
            <Card className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
                    Income vs spending
                  </h2>
                  <p className="mt-1 text-[11px] text-muted">
                    Your cash flow over the last six months.
                  </p>
                </div>
                <Badge variant="outline" className="hidden sm:inline-flex">
                  Last 6 months
                </Badge>
              </div>
              <div className="mt-4 flex-1">
                <CashFlowChart data={data.monthlySeries} />
              </div>
            </Card>
          </div>

          <div
            className="animate-rise lg:col-span-1 xl:col-span-5"
            style={{ animationDelay: '190ms' }}
          >
            <Card className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
                    Spending breakdown
                  </h2>
                  <p className="mt-1 text-[11px] text-muted">
                    Where your money went this month.
                  </p>
                </div>
                <Link
                  to="/analytics"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold text-brand transition-colors hover:text-brand-strong"
                >
                  Details
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-3 flex-1">
                <SpendingDonut categoryBreakdown={data.categoryBreakdown} />
              </div>
            </Card>
          </div>

          <div
            className="animate-rise lg:col-span-1 xl:col-span-7"
            style={{ animationDelay: '240ms' }}
          >
            <RecentTransactionsCard
              transactions={data.recentTransactions}
              onSelect={setSelectedTransaction}
            />
          </div>

          <div
            className="animate-rise lg:col-span-1 xl:col-span-5"
            style={{ animationDelay: '290ms' }}
          >
            <UpcomingBillsCard
              bills={data.upcomingBills}
              recurringSummary={data.recurringSummary}
            />
          </div>
        </div>
      ) : null}

      <TransactionFormModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSaved={refetch}
      />
      <TransactionDetailsDrawer
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        onDeleted={refetch}
      />
    </div>
  )
}
