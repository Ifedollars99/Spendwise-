import { cn } from '../../utils/cn'

export function Card({ children, className, as: Component = 'section', ...props }) {
  return (
    <Component
      className={cn(
        'rounded-[22px] border border-line bg-surface shadow-card',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
