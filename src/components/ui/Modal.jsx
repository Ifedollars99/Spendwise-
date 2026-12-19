import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../utils/cn'

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  className,
}) {
  const titleId = useId()
  const descriptionId = useId()
  const panelRef = useRef(null)

  useLockBodyScroll(open)
  useEscapeKey(onClose, open)
  useFocusTrap(panelRef, open)

  if (!open) return null

  const sizes = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-lg',
    lg: 'sm:max-w-2xl',
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#06100c]/55 backdrop-blur-[2px] animate-fade-in"
      onMouseDown={(event) => {
        if (!panelRef.current?.contains(event.target)) onClose()
      }}
    >
      <div className="flex min-h-full items-end justify-center p-0 sm:items-center sm:p-6">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          className={cn(
            'relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[24px] border border-line bg-surface p-5 shadow-2xl animate-scale-in scrollbar-subtle sm:rounded-[24px] sm:p-6',
            sizes[size] ?? sizes.md,
            className,
          )}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id={titleId} className="text-[17px] font-bold tracking-[-0.025em] text-ink">
                {title}
              </h2>
              {description ? (
                <p id={descriptionId} className="mt-1 text-xs leading-relaxed text-muted">
                  {description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-surface-3 hover:text-ink"
              aria-label="Close dialog"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
          <div className="mt-5">{children}</div>
          {footer ? (
            <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-5 sm:flex-row sm:justify-end">
              {footer}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  )
}
