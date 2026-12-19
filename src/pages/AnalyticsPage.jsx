import { AnalyticsSkeleton } from '../components/analytics/AnalyticsSkeleton'
import { AnalyticsStatCards } from '../components/analytics/AnalyticsStatCards'
import { CategoryBreakdownCard } from '../components/analytics/CategoryBreakdownCard'
import { InsightsCard } from '../components/analytics/InsightsCard'
import { TopCategoriesCard } from '../components/analytics/TopCategoriesCard'
import { SpendingTrendChart } from '../components/charts/SpendingTrendChart'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { ErrorState } from '../components/ui/ErrorState'
import { PageHeader } from '../components/ui/PageHeader'
import { useAsyncData } from '../hooks/useAsyncData'
import { usePageTitle } from '../hooks/usePageTitle'
import { fetchAnalytics } from '../services/financeService'
import { formatMonthYear } from '../utils/dates'

export function AnalyticsPage() {
  usePageTitle('Spending analytics')
  const { data: analytics, error, loading, refetch } = useAsyncData(
    () => fetchAnalytics(),
    [],
  )
  const now = new Date()

  return (
    <div className="space-y-6">
      <PageHeader
        className="animate-rise"
        eyebrow={`Insights · ${formatMonthYear(now)}`}
        title="Spending analytics"
        description="See where your money goes, what changed, and where to look closer."
      />

      {loading ? (
        <AnalyticsSkeleton />
      ) : error ? (
        <Card className="animate-rise">
          <ErrorState
            title="We couldn't load your spending analytics"
            description="Your category insights are unavailable right now. Check your browser storage settings and try again."
            onRetry={refetch}
          />
        </Card>
      ) : analytics ? (
        <div className="animate-rise space-y-5" style={{ animationDelay: '60ms' }}>
          <AnalyticsStatCards analytics={analytics} />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
            <div className="animate-rise lg:col-span-1 xl:col-span-8">
              <Card className="flex h-full flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
                      Monthly spending trend
                    </h2>
                    <p className="mt-1 text-[11px] text-muted">
                      Total expenses over the last six months.
                    </p>
                  </div>
                  <Badge variant="outline" className="hidden sm:inline-flex">
                    Last 6 months
                  </Badge>
                </div>
                <div className="mt-4 flex-1">
                  <SpendingTrendChart
                    data={analytics.monthlySeries}
                    average={analytics.monthlyAverage}
                  />
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-subtle">
                  <span className="font-bold text-muted">*</span> {analytics.currentMonthLabel} is
                  month-to-date ({analytics.currentLabel}). The dashed line is the average of the
                  five completed months.
                </p>
              </Card>
            </div>

            <div className="animate-rise lg:col-span-1 xl:col-span-4">
              <TopCategoriesCard categories={analytics.topCategories} />
            </div>

            <div className="animate-rise lg:col-span-1 xl:col-span-7">
              <CategoryBreakdownCard
                categories={analytics.categoryBreakdown}
                previousLabel={analytics.previousLabel}
              />
            </div>

            <div className="animate-rise lg:col-span-1 xl:col-span-5">
              <InsightsCard
                insights={analytics.insights}
                currentLabel={analytics.currentLabel}
                previousLabel={analytics.previousLabel}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
