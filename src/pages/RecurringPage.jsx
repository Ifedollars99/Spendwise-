import { useMemo, useState } from 'react'
import { CalendarClock, Info, Plus } from 'lucide-react'
import { RecurringFormModal } from '../components/recurring/RecurringFormModal'
import { RecurringList } from '../components/recurring/RecurringList'
import { RecurringSkeleton } from '../components/recurring/RecurringSkeleton'
import { RecurringSummaryCards } from '../components/recurring/RecurringSummaryCards'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { PageHeader } from '../components/ui/PageHeader'
import { getFrequency, getMonthlyEquivalent } from '../data/recurring'
import { useAsyncData } from '../hooks/useAsyncData'
import { usePageTitle } from '../hooks/usePageTitle'
import { usePreferences } from '../hooks/usePreferences'
import { useToast } from '../hooks/useToast'
import { deleteRecurring, fetchRecurring } from '../services/recurringService'
import { getRecurringSummary } from '../utils/finance'

export function RecurringPage() {
  usePageTitle('Recurring expenses')
  const { money } = usePreferences()
  const { addToast } = useToast()
  const { data: recurring, error, loading, refetch } = useAsyncData(
    () => fetchRecurring(),
    [],
  )
  const [formOpen, setFormOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const now = new Date()

  const items = useMemo(
    () =>
      (recurring ?? []).map((item) => ({
        ...item,
        monthlyEquivalent: getMonthlyEquivalent(item.amount, item.frequency),
      })),
    [recurring],
  )

  const summary = useMemo(() => getRecurringSummary(recurring ?? [], new Date()), [recurring])
  const dueSoonAmount = useMemo(
    () =>
      summary.upcoming
        .filter((item) => item.daysUntil >= 0 && item.daysUntil <= 30)
        .reduce((total, item) => total + item.amount, 0),
    [summary],
  )

  const handleAdd = () => {
    setEditingItem(null)
    setFormOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormOpen(true)
  }

  const handleCloseForm = () => {
    setFormOpen(false)
    setEditingItem(null)
  }

  const handleSaved = () => {
    refetch()
  }

  const handleDelete = async () => {
    if (!deleteTarget || deleting) return
    setDeleting(true)
    try {
      await deleteRecurring(deleteTarget.id)
      addToast({
        title: 'Recurring payment removed',
        description: `${deleteTarget.name} is no longer being tracked.`,
        variant: 'success',
      })
      setDeleteTarget(null)
      refetch()
    } catch (deleteError) {
      addToast({
        title: 'Could not remove payment',
        description: deleteError?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        className="animate-rise"
        eyebrow="Bills & subscriptions"
        title="Recurring expenses"
        description="Stay ahead of the bills and subscriptions that repeat, with a clear view of what they cost each month."
        actions={
          <Button onClick={handleAdd}>
            <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            Add recurring
          </Button>
        }
      />

      {loading ? (
        <RecurringSkeleton />
      ) : error ? (
        <Card className="animate-rise">
          <ErrorState
            title="We couldn't load your recurring expenses"
            description="Your recurring payments are unavailable right now. Check your browser storage settings and try again."
            onRetry={refetch}
          />
        </Card>
      ) : (
        <div className="animate-rise space-y-5" style={{ animationDelay: '60ms' }}>
          <RecurringSummaryCards summary={summary} dueSoonAmount={dueSoonAmount} />

          <Card className="overflow-hidden">
            <div className="flex flex-col gap-2.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">
                  Your recurring payments
                </h2>
                <p className="mt-1 text-[11px] text-muted">
                  Detected from sample activity, plus anything you add yourself.
                </p>
              </div>
              {items.length > 0 ? (
                <Badge variant="outline" className="w-fit">
                  {items.length} active
                </Badge>
              ) : null}
            </div>

            {items.length === 0 ? (
              <EmptyState
                icon={CalendarClock}
                title="No recurring expenses yet"
                description="Add a bill or subscription to see its monthly cost and never miss a due date."
                className="border-t border-line"
                action={
                  <Button size="sm" onClick={handleAdd}>
                    <Plus size={14} aria-hidden="true" />
                    Add recurring payment
                  </Button>
                }
              />
            ) : (
              <>
                <div className="border-t border-line">
                  <RecurringList
                    items={items}
                    onEdit={handleEdit}
                    onDelete={setDeleteTarget}
                    now={now}
                  />
                </div>
                <div className="flex items-start gap-2 border-t border-line bg-surface-2/50 px-5 py-3.5">
                  <Info size={12} className="mt-0.5 shrink-0 text-subtle" aria-hidden="true" />
                  <p className="text-[10px] leading-relaxed text-subtle">
                    Monthly estimates normalise each payment:{' '}
                    <span className="font-semibold text-muted">weekly × 52 ÷ 12</span>,{' '}
                    <span className="font-semibold text-muted">quarterly ÷ 3</span>,{' '}
                    <span className="font-semibold text-muted">yearly ÷ 12</span>. Monthly payments
                    stay as billed.
                  </p>
                </div>
              </>
            )}
          </Card>
        </div>
      )}

      <RecurringFormModal
        open={formOpen}
        onClose={handleCloseForm}
        onSaved={handleSaved}
        recurring={editingItem}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => {
          if (!deleting) setDeleteTarget(null)
        }}
        onConfirm={handleDelete}
        loading={deleting}
        title="Remove recurring payment?"
        description={
          deleteTarget
            ? `${deleteTarget.name} (${money(deleteTarget.amount)} ${getFrequency(
                deleteTarget.frequency,
              ).label.toLowerCase()}) will no longer be tracked or counted in your recurring totals.`
            : ''
        }
        confirmLabel={deleting ? 'Removing…' : 'Remove payment'}
      />
    </div>
  )
}
