import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usePreferences } from '../../hooks/usePreferences'
import { formatCompactCurrency, formatCurrency } from '../../utils/currency'
import { getChartColors } from './chartTheme'
import { ChartTooltipCard } from './ChartTooltipCard'

function CashFlowTooltip({ active, payload, preferences, colors }) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload
  return (
    <ChartTooltipCard
      title={point.fullLabel}
      subtitle={point.isCurrent ? `Month to date · ${point.periodLabel}` : 'Full month'}
      rows={[
        { label: 'Income', value: formatCurrency(point.income, preferences), color: colors.income },
        {
          label: 'Spending',
          value: formatCurrency(point.expenses, preferences),
          color: colors.expense,
        },
      ]}
    />
  )
}

export function CashFlowChart({ data }) {
  const { preferences } = usePreferences()
  const colors = getChartColors(preferences.theme)

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] text-subtle">
          <span className="font-semibold text-muted">*</span> Current month is month-to-date
        </p>
        <div className="flex items-center gap-4" aria-hidden="true">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-muted">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.income }} />
            Income
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-muted">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.expense }} />
            Spending
          </span>
        </div>
      </div>

      <div className="h-[286px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 4, bottom: 0, left: -8 }}
            barGap={5}
            barCategoryGap="27%"
          >
            <CartesianGrid
              vertical={false}
              stroke={colors.grid}
              strokeDasharray="3 6"
            />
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
              cursor={{ fill: colors.cursor, radius: 8 }}
              content={<CashFlowTooltip preferences={preferences} colors={colors} />}
              isAnimationActive={false}
            />
            <Bar dataKey="income" name="Income" radius={[5, 5, 2, 2]} barSize={11} maxBarSize={14}>
              {data.map((entry) => (
                <Cell
                  key={`income-${entry.key}`}
                  fill={colors.income}
                  fillOpacity={entry.isCurrent ? 0.72 : 1}
                />
              ))}
            </Bar>
            <Bar dataKey="expenses" name="Spending" radius={[5, 5, 2, 2]} barSize={11} maxBarSize={14}>
              {data.map((entry) => (
                <Cell
                  key={`expense-${entry.key}`}
                  fill={colors.expense}
                  fillOpacity={entry.isCurrent ? 0.72 : 1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
