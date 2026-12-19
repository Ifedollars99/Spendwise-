import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ChartPie } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { getCategoryShareData } from '../../utils/finance'
import { formatCurrency } from '../../utils/currency'
import { ChartTooltipCard } from './ChartTooltipCard'

function DonutTooltip({ active, payload, preferences }) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  return (
    <ChartTooltipCard
      title={item.name}
      rows={[
        {
          label: 'Spent',
          value: formatCurrency(item.amount, preferences),
          color: item.color,
        },
        { label: 'Share', value: `${item.percentage.toFixed(1)}%` },
      ]}
    />
  )
}

export function SpendingDonut({ categoryBreakdown }) {
  const { preferences, money } = usePreferences()
  const shareData = getCategoryShareData(categoryBreakdown, 5)
  const total = shareData.reduce((sum, item) => sum + item.amount, 0)

  if (!shareData.length || total <= 0) {
    return (
      <div className="flex h-[330px] flex-col items-center justify-center text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-3 text-muted">
          <ChartPie size={19} aria-hidden="true" />
        </span>
        <p className="mt-3 text-xs font-semibold text-ink">No spending to break down yet</p>
        <p className="mt-1 max-w-[210px] text-[11px] leading-relaxed text-muted">
          Once you add an expense this month, its category will appear here.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="relative mx-auto h-[204px] w-full max-w-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={shareData}
              dataKey="amount"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={shareData.length > 1 ? 2.5 : 0}
              cornerRadius={5}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {shareData.map((item) => (
                <Cell key={item.id} fill={item.color} />
              ))}
            </Pie>
            <Tooltip
              content={<DonutTooltip preferences={preferences} />}
              isAnimationActive={false}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[9px] font-bold tracking-[0.14em] text-subtle uppercase">
            Total spent
          </span>
          <span className="numeric mt-1 text-[21px] font-bold tracking-[-0.03em] text-ink">
            {money(total, { compact: true })}
          </span>
        </div>
      </div>

      <ul className="mt-2 space-y-2.5" aria-label="Spending by category">
        {shareData.map((item) => (
          <li key={item.id} className="flex items-center gap-2 text-[11px]">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 truncate font-medium text-ink-2">{item.name}</span>
            <span className="numeric w-10 text-right text-[10px] text-subtle">
              {item.percentage >= 10 ? Math.round(item.percentage) : item.percentage.toFixed(1)}%
            </span>
            <span className="numeric w-[82px] shrink-0 text-right font-semibold text-ink">
              {money(item.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
