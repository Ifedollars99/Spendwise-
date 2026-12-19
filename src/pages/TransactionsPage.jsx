import { useEffect, useMemo, useState } from 'react'
import { Plus, ReceiptText, RotateCcw, SearchX } from 'lucide-react'
import { TransactionDetailsDrawer } from '../components/transactions/TransactionDetailsDrawer'
import { TransactionFormModal } from '../components/transactions/TransactionFormModal'
import { TransactionsSkeleton } from '../components/transactions/TransactionsSkeleton'
import { TransactionsToolbar } from '../components/transactions/TransactionsToolbar'
import { TransactionTable } from '../components/transactions/TransactionTable'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { PageHeader } from '../components/ui/PageHeader'
import { Pagination } from '../components/ui/Pagination'
import { getCategoriesForType } from '../data/categories'
import { useAsyncData } from '../hooks/useAsyncData'
import { usePageTitle } from '../hooks/usePageTitle'
import { fetchTransactions } from '../services/financeService'
import {
  addDays,
  getDaysInMonth,
  toDateKey,
} from '../utils/dates'
import { filterTransactions } from '../utils/finance'

const PAGE_SIZE = 8

const createDefaultFilters = () => ({
  search: '',
  type: 'all',
  category: 'all',
  period: 'all',
  customStart: '',
  customEnd: '',
})

const getPeriodRange = (filters, now) => {
  const todayKey = toDateKey(now)
  switch (filters.period) {
    case 'this-month':
      return {
        startDate: toDateKey(new Date(now.getFullYear(), now.getMonth(), 1)),
        endDate: todayKey,
      }
    case 'last-month': {
      const previous = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      const lastDay = getDaysInMonth(previous.getFullYear(), previous.getMonth())
      return {
        startDate: toDateKey(previous),
        endDate: toDateKey(new Date(previous.getFullYear(), previous.getMonth(), lastDay)),
      }
    }
    case 'last-30':
      return { startDate: toDateKey(addDays(now, -29)), endDate: todayKey }
    case 'last-90':
      return { startDate: toDateKey(addDays(now, -89)), endDate: todayKey }
    case 'custom':
      return { startDate: filters.customStart, endDate: filters.customEnd }
    default:
      return { startDate: '', endDate: '' }
  }
}

export function TransactionsPage() {
  usePageTitle('Transactions')
  const { data: transactions, error, loading, refetch } = useAsyncData(
    () => fetchTransactions(),
    [],
  )
  const [filters, setFilters] = useState(createDefaultFilters)
  const [page, setPage] = useState(1)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)

  const now = new Date()
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.period !== 'all'
  const rangeError =
    filters.period === 'custom' &&
    Boolean(filters.customStart) &&
    Boolean(filters.customEnd) &&
    filters.customStart > filters.customEnd

  const range = useMemo(
    () => getPeriodRange(filters, now),
    // The range depends only on the date controls.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters.period, filters.customStart, filters.customEnd, now.getDate()],
  )

  const filtered = useMemo(
    () =>
      filterTransactions(transactions ?? [], {
        search: filters.search,
        type: filters.type,
        category: filters.category,
        startDate: range.startDate,
        endDate: range.endDate,
      }),
    [transactions, filters.search, filters.type, filters.category, range.startDate, range.endDate],
  )

  useEffect(() => {
    setPage(1)
  }, [filters])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleFilterChange = (key, value) => {
    setFilters((current) => {
      const next = { ...current, [key]: value }
      if (key === 'type' && next.type !== 'all' && next.category !== 'all') {
        const valid = getCategoriesForType(next.type).some(
          (category) => category.id === next.category,
        )
        if (!valid) next.category = 'all'
      }
      if (key === 'period' && value === 'custom') {
        if (!next.customStart || !next.customEnd) {
          next.customStart = toDateKey(addDays(now, -29))
          next.customEnd = toDateKey(now)
        }
      }
      return next
    })
  }

  const handleReset = () => {
    setFilters(createDefaultFilters())
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        className="animate-rise"
        eyebrow="Activity"
        title="Transactions"
        description="Every naira accounted for. Search, filter and open any transaction for the full picture."
        actions={
          <Button onClick={() => setIsAddOpen(true)}>
            <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            Add transaction
          </Button>
        }
      />

      {loading ? (
        <TransactionsSkeleton />
      ) : error ? (
        <Card className="animate-rise">
          <ErrorState
            title="We couldn't load your transactions"
            description="Your transaction history is unavailable right now. Check your browser storage settings and try again."
            onRetry={refetch}
          />
        </Card>
      ) : (
        <div className="animate-rise space-y-3" style={{ animationDelay: '60ms' }}>
          <TransactionsToolbar
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleReset}
            hasActiveFilters={hasActiveFilters}
            rangeError={rangeError}
          />

          <div className="flex items-center justify-between gap-3 px-1 pt-1">
            <p className="text-[11px] text-muted" aria-live="polite">
              <span className="font-bold text-ink">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'transaction' : 'transactions'}{' '}
              {hasActiveFilters ? 'match your filters' : 'across the last six months'}
            </p>
            <p className="hidden text-[10px] text-subtle sm:block">Sorted by newest first</p>
          </div>

          <Card className="overflow-hidden">
            {filtered.length === 0 ? (
              hasActiveFilters ? (
                <EmptyState
                  icon={SearchX}
                  title="No transactions match these filters"
                  description={
                    rangeError
                      ? 'Your custom date range starts after it ends. Adjust the dates or clear the filters.'
                      : 'Try a different search term, category or date range to find what you are looking for.'
                  }
                  action={
                    <Button variant="secondary" size="sm" onClick={handleReset}>
                      <RotateCcw size={13} aria-hidden="true" />
                      Clear filters
                    </Button>
                  }
                />
              ) : (
                <EmptyState
                  icon={ReceiptText}
                  title="No transactions yet"
                  description="Add your first transaction to start building your financial picture."
                  action={
                    <Button size="sm" onClick={() => setIsAddOpen(true)}>
                      <Plus size={14} aria-hidden="true" />
                      Add transaction
                    </Button>
                  }
                />
              )
            ) : (
              <>
                <TransactionTable transactions={paginated} onSelect={setSelectedTransaction} />
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  totalItems={filtered.length}
                  pageSize={PAGE_SIZE}
                  onPageChange={setPage}
                />
              </>
            )}
          </Card>
        </div>
      )}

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
