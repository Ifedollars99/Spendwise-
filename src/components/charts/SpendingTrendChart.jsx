import { useId } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usePreferences } from '../../hooks/usePreferences'
import { formatCompactCurrency, formatCurrency } from '../../utils/currency'
import { getChartColors } from './chartTheme'
import { ChartTooltipCard } from './ChartTooltipCard'

function SpendingTrendTooltip({ active, payload, preferences, colors }) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload
  return (
    <ChartTooltipCard
      title={point.fullLabel}
      subtitle={point.isCurrent ? `Month to date · ${point.periodLabel}` : 'Full month'}
      rows={[
        {
          label: 'Spending',
          value: formatCurrency(point.expenses, preferences),
          color: colors.line,
        },
        {
          label: 'Income',
          value: formatCurrency(point.income, preferences),
          color: colors.income,
        },
      ]}
    />
  )
}

export function SpendingTrendChart({ data, average }) {
  const { preferences } = usePreferences()
  const colors = getChartColors(preferences.theme)
  const gradientId = `spendingFill-${useId().replace(/:/g, '')}`
  const hasSpending = data.some((month) => month.expenses > 0)

  if (!hasSpending) {
    return (
      <div className="flex h-[286px] items-center justify-center text-center">
        <p className="max-w-[230px] text-xs leading-relaxed text-muted">
          No spending has been recorded yet. Your monthly trend will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="h-[286px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 62, bottom: 0, left: -8 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.line} stopOpacity={0.22} />
              <stop offset="100%" stopColor={colors.line} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={colors.grid} strokeDasharray="3 6" />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            tick={{ fontSize: 10, fill: colors.axis, fontWeight: 600 }}
            tickFormatter={(value, index) => (data[index]?.isCurrent ? `${value}*` : value)}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={54}
            tickMargin={2}
            tick={{ fontSize: 10, fill: colors.axis, fontWeight: 600 }}
            tickFormatter={(value) => formatCompactCurrency(value, preferences)}
          />
          <Tooltip
            cursor={{ stroke: colors.grid, strokeWidth: 1, strokeDasharray: '3 4' }}
            content={<SpendingTrendTooltip preferences={preferences} colors={colors} />}
            isAnimationActive={false}
          />
          {average > 0 ? (
            <ReferenceLine
              y={average}
              stroke={colors.axis}
              strokeDasharray="4 5"
              strokeOpacity={0.75}
              label={{
                value: `Avg ${formatCompactCurrency(average, preferences)}`,
                position: 'right',
                fill: colors.axis,
                fontSize: 10,
                fontWeight: 600,
              }}
            />
          ) : null}
          <Area
            type="monotone"
            dataKey="expenses"
            name="Spending"
            stroke={colors.line}
            strokeWidth={2.5}
            fill={`url(#${gradientId})`}
            dot={{ r: 2.8, fill: colors.line, stroke: colors.surface, strokeWidth: 1.6 }}
            activeDot={{ r: 5, fill: colors.line, stroke: colors.surface, strokeWidth: 2.2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
