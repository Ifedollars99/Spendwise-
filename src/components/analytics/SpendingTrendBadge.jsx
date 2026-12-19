import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { Badge } from '../ui/Badge'

const formatDelta = (value) => {
  const absolute = Math.abs(value)
  if (absolute < 0.05) return '0%'
  const rounded = absolute >= 10 ? Math.round(absolute) : absolute.toFixed(1)
  return `${value > 0 ? '+' : '−'}${rounded}%`
}

export function SpendingTrendBadge({ changePct, previousAmount = 0, currentAmount = 0 }) {
  if (changePct == null) {
    if (previousAmount === 0 && currentAmount > 0) {
      return (
        <Badge variant="neutral" className="px-2 py-0.5 text-[9.5px]">
          New
        </Badge>
      )
    }
    if (previousAmount > 0 && currentAmount === 0) {
      return (
        <Badge variant="positive" className="px-2 py-0.5 text-[9.5px]">
          <TrendingDown size={10} aria-hidden="true" />
          100%
        </Badge>
      )
    }
    return null
  }

  const isNeutral = Math.abs(changePct) < 0.05
  const variant = isNeutral ? 'neutral' : changePct > 0 ? 'negative' : 'positive'
  const Icon = isNeutral ? Minus : changePct > 0 ? TrendingUp : TrendingDown

  return (
    <Badge variant={variant} className="px-2 py-0.5 text-[9.5px]">
      <Icon size={10} strokeWidth={2.2} aria-hidden="true" />
      {formatDelta(changePct)}
    </Badge>
  )
}
