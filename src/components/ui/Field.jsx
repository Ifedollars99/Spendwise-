import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

const baseField =
  'w-full rounded-xl border bg-surface-2/70 text-sm text-ink placeholder:text-subtle transition-all duration-200 hover:border-line-strong focus:border-brand focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/15 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60'

export function Field({ label, htmlFor, error, hint, optional = false, className, children }) {
  return (
    <div className={cn('min-w-0', className)}>
      {label ? (
        <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-ink-2">
          {label}
          {optional ? <span className="ml-1.5 font-medium text-subtle">Optional</span> : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[11px] font-medium text-negative">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[11px] leading-relaxed text-subtle">{hint}</p>
      ) : null}
    </div>
  )
}

export function Input({ error, className, ...props }) {
  return (
    <input
      className={cn(
        baseField,
        'h-11 px-3.5',
        error ? 'border-negative/60 focus:border-negative focus:ring-negative/10' : 'border-line',
        className,
      )}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      {...props}
    />
  )
}

export function Select({ error, className, children, ...props }) {
  return (
    <div className="relative">
      <select
        className={cn(
          baseField,
          'h-11 appearance-none py-0 pr-9 pl-3.5',
          error ? 'border-negative/60 focus:border-negative focus:ring-negative/10' : 'border-line',
          className,
        )}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${props.id}-error` : undefined}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-subtle"
        aria-hidden="true"
      />
    </div>
  )
}

export function Textarea({ error, className, ...props }) {
  return (
    <textarea
      className={cn(
        baseField,
        'min-h-[92px] resize-y px-3.5 py-3',
        error ? 'border-negative/60 focus:border-negative focus:ring-negative/10' : 'border-line',
        className,
      )}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      {...props}
    />
  )
}
