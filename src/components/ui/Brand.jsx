import { cn } from '../../utils/cn'

export function BrandMark({ className }) {
  return (
    <span
      className={cn(
        'relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[11px] bg-[#15372b] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:ring-1 dark:ring-white/10',
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-full w-full" fill="none">
        <path
          d="M10.5 26c3.6 0 5.4-2.5 7.1-6.7l1.5-3.6c1.7-4.2 3.6-6.6 7.2-6.6"
          stroke="#a7e3c6"
          strokeWidth="3.3"
          strokeLinecap="round"
        />
        <circle cx="28.8" cy="25.6" r="3.4" fill="#f6f3eb" />
      </svg>
    </span>
  )
}

export function Brand({ className, markClassName, wordmarkClassName, showCaption = false }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark className={markClassName} />
      <span className="min-w-0">
        <span
          className={cn(
            'block text-[19px] leading-none font-extrabold tracking-[-0.045em] text-ink',
            wordmarkClassName,
          )}
        >
          Spend<span className="text-brand">Wise</span>
        </span>
        {showCaption ? (
          <span className="mt-1.5 block text-[8px] font-bold tracking-[0.18em] text-subtle uppercase">
            Personal finance, in focus
          </span>
        ) : null}
      </span>
    </span>
  )
}
