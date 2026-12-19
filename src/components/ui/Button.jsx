import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-[#15372b] text-[#f9f7f1] shadow-sm hover:bg-[#0f2c22] active:scale-[0.99] dark:bg-[#a7e3c6] dark:text-[#0c1d16] dark:hover:bg-[#bdeed5]',
  secondary:
    'border border-line bg-surface text-ink shadow-sm hover:border-line-strong hover:bg-surface-2 active:scale-[0.99]',
  soft: 'bg-brand-soft text-brand hover:bg-brand-soft-2 dark:text-brand',
  ghost: 'text-muted hover:bg-surface-2 hover:text-ink',
  danger:
    'bg-negative text-white shadow-sm hover:brightness-95 active:scale-[0.99] dark:text-[#2b100c]',
  dangerSoft: 'bg-negative-soft text-negative hover:brightness-[0.98]',
}

const sizes = {
  sm: 'h-9 rounded-[10px] px-3 text-xs',
  md: 'h-10 rounded-xl px-4 text-[13px]',
  lg: 'h-11 rounded-xl px-5 text-sm',
  icon: 'h-9 w-9 rounded-[10px] p-0',
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  )
}
