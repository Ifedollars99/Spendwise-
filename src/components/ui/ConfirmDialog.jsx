import { AlertTriangle, Trash2 } from 'lucide-react'
import { Button } from './Button'
import { Modal } from './Modal'

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  tone = 'danger',
}) {
  return (
    <Modal
      open={open}
      onClose={() => {
        if (!loading) onClose()
      }}
      title={title}
      description={description}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>
            {!loading && tone === 'danger' ? <Trash2 size={14} aria-hidden="true" /> : null}
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-negative-soft text-negative">
          <AlertTriangle size={17} aria-hidden="true" />
        </span>
        <p className="pt-1 text-xs leading-relaxed text-muted">
          This action takes effect immediately and is stored on this device.
        </p>
      </div>
    </Modal>
  )
}
