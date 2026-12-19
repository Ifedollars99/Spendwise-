import { cn } from '../../utils/cn'

export function Switch({ checked, onChange, label, disabled = false, className }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 disabled:opacity-50',
        checked
          ? 'border-[#15372b] bg-[#15372b] dark:border-[#a7e3c6] dark:bg-[#a7e3c6]'
          : 'border-line-strong bg-surface-3',
        className,
      )}
    >
      <span
        className={cn(
          'inline-block h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-200 dark:bg-[#0c1d16]',
          checked ? 'translate-x-[21px]' : 'translate-x-[3px]',
        )}
        aria-hidden="true"
      />
    </button>
  )
}
