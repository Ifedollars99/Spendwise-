import { cn } from '../../utils/cn'

export function PageHeader({ eyebrow, title, description, actions, className }) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 max-w-2xl">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="mt-2 text-[29px] leading-[1.08] font-semibold tracking-[-0.04em] text-ink sm:text-[34px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2.5 text-[13px] leading-relaxed text-muted sm:text-sm">{description}</p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  )
}
