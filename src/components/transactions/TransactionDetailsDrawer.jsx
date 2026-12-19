import { useEffect, useState } from 'react'
import { CheckCircle2, Trash2 } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { usePreferences } from '../../hooks/usePreferences'
import { useToast } from '../../hooks/useToast'
import { deleteTransaction } from '../../services/financeService'
import { formatDateTime, formatTransactionDate } from '../../utils/dates'
import { Button } from '../ui/Button'
import { CategoryIcon } from '../ui/CategoryIcon'
import { Drawer } from '../ui/Drawer'
import { Badge } from '../ui/Badge'

function DetailRow({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-5 border-b border-line py-3 last:border-b-0">
      <dt className="shrink-0 text-[11px] font-medium text-subtle">{label}</dt>
      <dd className="text-right text-[12px] font-semibold text-ink-2">{children}</dd>
    </div>
  )
}

export function TransactionDetailsDrawer({ transaction, onClose, onDeleted }) {
  const { money } = usePreferences()
  const { addToast } = useToast()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setConfirmDelete(false)
    setDeleting(false)
  }, [transaction?.id])

  if (!transaction) return null

  const category = getCategory(transaction.category)
  const isIncome = transaction.type === 'income'
  const isUserTransaction = transaction.source === 'user'

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteTransaction(transaction.id)
      addToast({
        title: 'Transaction deleted',
        description: 'The transaction has been removed from your records.',
        variant: 'success',
      })
      onDeleted?.()
      onClose()
    } catch (error) {
      addToast({
        title: 'Could not delete transaction',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setDeleting(false)
    }
  }

  const footer = confirmDelete ? (
    <div>
      <p className="mb-3 text-[11px] leading-relaxed text-muted">
        Remove this transaction permanently? This cannot be undone.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={() => setConfirmDelete(false)} disabled={deleting}>
          Cancel
        </Button>
        <Button variant="danger" onClick={handleDelete} loading={deleting}>
          Remove
        </Button>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-between gap-3">
      {isUserTransaction ? (
        <Button
          variant="dangerSoft"
          size="sm"
          onClick={() => setConfirmDelete(true)}
          aria-label="Delete this transaction"
        >
          <Trash2 size={14} aria-hidden="true" />
          Delete
        </Button>
      ) : (
        <span className="text-[10px] font-medium text-subtle">Sample transaction</span>
      )}
      <Button variant="secondary" size="sm" onClick={onClose}>
        Done
      </Button>
    </div>
  )

  return (
    <Drawer
      open={Boolean(transaction)}
      onClose={() => {
        if (!deleting) onClose()
      }}
      title="Transaction details"
      subtitle={formatTransactionDate(transaction.date)}
      footer={footer}
    >
      <div className="flex flex-col items-center text-center">
        <CategoryIcon categoryId={transaction.category} size="xl" />
        <p className="mt-3.5 max-w-[280px] text-[15px] font-semibold leading-snug tracking-[-0.015em] text-ink">
          {transaction.description}
        </p>
        <p
          className={`numeric mt-2.5 text-[32px] leading-none font-bold tracking-[-0.04em] ${
            isIncome ? 'text-positive' : 'text-ink'
          }`}
        >
          {isIncome ? '+' : '−'}
          {money(transaction.amount)}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Badge variant="positive">
            <CheckCircle2 size={11} aria-hidden="true" />
            Completed
          </Badge>
          <Badge variant="neutral">{isIncome ? 'Income' : 'Expense'}</Badge>
        </div>
      </div>

      <div className="mt-7">
        <p className="eyebrow">Transaction information</p>
        <dl className="mt-2">
          <DetailRow label="Category">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: category.color }}
                aria-hidden="true"
              />
              {category.name}
            </span>
          </DetailRow>
          <DetailRow label="Date & time">{formatDateTime(transaction.date)}</DetailRow>
          <DetailRow label="Payment method">{transaction.method || 'Card'}</DetailRow>
          <DetailRow label="Reference">
            <span className="font-mono text-[11px] tracking-tight">{transaction.reference}</span>
          </DetailRow>
          <DetailRow label="Recorded via">
            {isUserTransaction ? 'Added by you' : 'SpendWise sample data'}
          </DetailRow>
          {transaction.note ? <DetailRow label="Note">{transaction.note}</DetailRow> : null}
        </dl>
      </div>

      <div className="mt-6 rounded-xl border border-line bg-surface-2 p-3.5">
        <p className="text-[10px] leading-relaxed text-subtle">
          {isUserTransaction
            ? 'This transaction is saved in this browser. Clearing your browser data will remove it.'
            : 'This is part of the sample activity used to demonstrate SpendWise. It cannot be edited or deleted.'}
        </p>
      </div>
    </Drawer>
  )
}
