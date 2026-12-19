export function ChartTooltipCard({ title, subtitle, rows = [] }) {
  return (
    <div className="min-w-[168px] rounded-xl border border-line bg-surface/95 p-3 shadow-card backdrop-blur-sm">
      <p className="text-[11px] font-bold tracking-[-0.01em] text-ink">{title}</p>
      {subtitle ? <p className="mt-0.5 text-[10px] text-subtle">{subtitle}</p> : null}
      <div className="mt-2.5 space-y-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="flex items-center gap-2 text-muted">
              {row.color ? (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: row.color }}
                  aria-hidden="true"
                />
              ) : null}
              {row.label}
            </span>
            <span className="numeric font-bold text-ink">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
