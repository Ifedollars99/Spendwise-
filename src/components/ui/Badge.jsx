import { cn } from '../../utils/cn'

const variants = {
  neutral: 'bg-surface-3 text-muted',
  positive: 'bg-positive-soft text-positive',
  negative: 'bg-negative-soft text-negative',
  warning: 'bg-warning-soft text-warning',
  brand: 'bg-brand-soft text-brand',
  outline: 'border border-line bg-transparent text-muted',
}

export function Badge({ children, variant = 'neutral', className, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none whitespace-nowrap',
        variants[variant] ?? variants.neutral,
        className,
      )}
    >
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
