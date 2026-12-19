import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'

export function Drawer({ open, onClose, title, subtitle, children, footer }) {
  const titleId = useId()
  const panelRef = useRef(null)

  useLockBodyScroll(open)
  useEscapeKey(onClose, open)
  useFocusTrap(panelRef, open)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[75] bg-[#06100c]/50 backdrop-blur-[2px] animate-fade-in">
      <div
        className="absolute inset-0"
        onMouseDown={onClose}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-line bg-surface shadow-2xl animate-slide-in-right"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
          <div className="min-w-0">
            <h2 id={titleId} className="text-[16px] font-bold tracking-[-0.02em] text-ink">
              {title}
            </h2>
            {subtitle ? <p className="mt-1 text-xs text-muted">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-surface-3 hover:text-ink"
            aria-label="Close panel"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="scrollbar-subtle flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
        {footer ? (
          <div className="border-t border-line px-5 py-4 sm:px-6">{footer}</div>
        ) : null}
      </aside>
    </div>,
    document.body,
  )
}
