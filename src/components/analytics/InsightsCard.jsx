import {
  ArrowDownRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  ChartPie,
  Info,
  Sparkles,
} from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

const toneStyles = {
  warning: 'bg-warning-soft text-warning',
  positive: 'bg-positive-soft text-positive',
  neutral: 'bg-brand-soft text-brand',
}

const iconMap = {
  increase: ArrowUpRight,
  decrease: ArrowDownRight,
  top: ChartPie,
  overall: ChartNoAxesCombined,
  steady: Sparkles,
}

const formatInsightPct = (value) => {
  const absolute = Math.abs(value)
  if (absolute >= 10) return `${Math.round(absolute)}%`
  return `${absolute.toFixed(1)}%`
}

const describeInsight = (insight, { money, currentLabel, previousLabel }) => {
  const { kind, category, changePct, changeAmount, percentage } = insight

  if (kind === 'increase') {
    return {
      title: `${category.name} is up ${formatInsightPct(changePct)}`,
      description: `You spent ${money(Math.abs(changeAmount), { showDecimals: false })} more than at the same point last month (${previousLabel}).`,
      tone: 'warning',
      Icon: ArrowUpRight,
    }
  }

  if (kind === 'decrease') {
    return {
      title: `${category.name} is down ${formatInsightPct(changePct)}`,
      description: `You spent ${money(Math.abs(changeAmount), { showDecimals: false })} less than at the same point last month (${previousLabel}).`,
      tone: 'positive',
      Icon: ArrowDownRight,
    }
  }

  if (kind === 'top') {
    return {
      title: `${category.name} leads your spending`,
      description: `${Math.round(percentage)}% of this month's spending went to ${category.name}, totalling ${money(category.amount, { showDecimals: false })}.`,
      tone: 'neutral',
      Icon: ChartPie,
    }
  }

  if (kind === 'overall') {
    if (Math.abs(changePct) < 0.05) {
      return {
        title: 'Overall spending is unchanged',
        description: `Your spending so far in ${currentLabel} is in line with the same point last month.`,
        tone: 'neutral',
        Icon: ChartNoAxesCombined,
      }
    }
    const isUp = changePct > 0
    return {
      title: `Overall spending is ${isUp ? 'up' : 'down'} ${formatInsightPct(changePct)}`,
      description: `You've spent ${money(Math.abs(changeAmount), { showDecimals: false })} ${isUp ? 'more' : 'less'} than at the same point last month (${previousLabel}).`,
      tone: isUp ? 'warning' : 'positive',
      Icon: ChartNoAxesCombined,
    }
  }

  return {
    title: 'Spending is holding steady',
    description:
      'No single category moved enough to flag compared with the same point last month. Keep reviewing your transactions for anything unexpected.',
    tone: 'neutral',
    Icon: Sparkles,
  }
}

export function InsightsCard({ insights, currentLabel, previousLabel }) {
  const { money } = usePreferences()

  return (
    <Card className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-bold tracking-[-0.025em] text-ink">What changed</h2>
          <p className="mt-1 text-[11px] text-muted">Signals calculated from your transactions.</p>
        </div>
        <Badge variant="brand" className="gap-1">
          <Sparkles size={11} aria-hidden="true" />
          Rule-based
        </Badge>
      </div>

      <div className="mt-4 flex-1">
        {insights.map((insight) => {
          const content = describeInsight(insight, { money, currentLabel, previousLabel })
          const Icon = content.Icon ?? iconMap[insight.kind] ?? Sparkles
          const tone = content.tone ?? insight.tone ?? 'neutral'
          return (
            <div
              key={insight.id}
              className="flex gap-3 border-b border-line py-3.5 last:border-b-0 last:pb-0"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  toneStyles[tone] ?? toneStyles.neutral
                }`}
              >
                <Icon size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold leading-snug text-ink">{content.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  {content.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-start gap-2 border-t border-line pt-4">
        <Info size={12} className="mt-0.5 shrink-0 text-subtle" aria-hidden="true" />
        <p className="text-[10px] leading-relaxed text-subtle">
          Insights compare {currentLabel} with {previousLabel} and recalculate whenever your
          transactions change.
        </p>
      </div>
    </Card>
  )
}
