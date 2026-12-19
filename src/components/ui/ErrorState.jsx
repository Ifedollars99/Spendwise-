import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from './Button'
import { cn } from '../../utils/cn'

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this information. Please try again.',
  onRetry,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center px-6 py-14 text-center',
        className,
      )}
      role="alert"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-negative-soft text-negative">
        <AlertTriangle size={21} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-sm font-bold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">{description}</p>
      {onRetry ? (
        <Button variant="secondary" size="sm" className="mt-5" onClick={onRetry}>
          <RotateCcw size={14} aria-hidden="true" />
          Try again
        </Button>
      ) : null}
    </div>
  )
}
