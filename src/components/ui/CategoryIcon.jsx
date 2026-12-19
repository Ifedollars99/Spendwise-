import {
  BriefcaseBusiness,
  CarFront,
  CircleDollarSign,
  Clapperboard,
  Coins,
  HeartPulse,
  Home,
  Laptop,
  Repeat2,
  ShoppingBag,
  UtensilsCrossed,
  Zap,
} from 'lucide-react'
import { getCategory } from '../../data/categories'
import { cn } from '../../utils/cn'

const icons = {
  housing: Home,
  food: UtensilsCrossed,
  transportation: CarFront,
  utilities: Zap,
  shopping: ShoppingBag,
  entertainment: Clapperboard,
  health: HeartPulse,
  subscriptions: Repeat2,
  salary: BriefcaseBusiness,
  freelance: Laptop,
  'other-income': Coins,
}

const sizes = {
  sm: { wrapper: 'h-8 w-8 rounded-lg', icon: 14 },
  md: { wrapper: 'h-10 w-10 rounded-xl', icon: 17 },
  lg: { wrapper: 'h-12 w-12 rounded-[14px]', icon: 20 },
  xl: { wrapper: 'h-14 w-14 rounded-2xl', icon: 23 },
}

export function CategoryIcon({ categoryId, size = 'md', className }) {
  const category = getCategory(categoryId)
  const Icon = icons[categoryId] ?? CircleDollarSign
  const dimension = sizes[size] ?? sizes.md

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        dimension.wrapper,
        className,
      )}
      style={{ backgroundColor: `${category.color}16`, color: category.color }}
      aria-hidden="true"
    >
      <Icon size={dimension.icon} strokeWidth={1.8} />
    </span>
  )
}
