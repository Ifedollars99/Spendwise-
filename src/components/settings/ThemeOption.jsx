import { Check, Moon, Sun } from 'lucide-react'
import { cn } from '../../utils/cn'

const previews = {
  light: {
    frame: 'border-[#e3dfd5] bg-[#f4f2ed]',
    sidebar: 'bg-[#e9e6de]',
    card: 'border-[#e7e4dc] bg-white',
    line: 'bg-[#d9d5ca]',
    strong: 'bg-[#16352a]',
    accent: 'bg-[#5ba888]',
    soft: 'bg-[#dcebe3]',
  },
  dark: {
    frame: 'border-[#26342d] bg-[#0a100e]',
    sidebar: 'bg-[#141d19]',
    card: 'border-[#26342d] bg-[#111815]',
    line: 'bg-[#2d3b34]',
    strong: 'bg-[#a7e3c6]',
    accent: 'bg-[#6fcaa3]',
    soft: 'bg-[#1c3027]',
  },
}

function ThemePreview({ theme }) {
  const styles = previews[theme]
  return (
    <div
      className={cn('h-[94px] overflow-hidden rounded-[14px] border p-2', styles.frame)}
      aria-hidden="true"
    >
      <div className="flex h-full gap-1.5">
        <div className={cn('flex w-[23%] flex-col gap-1.5 rounded-lg p-1.5', styles.sidebar)}>
          <div className={cn('h-1.5 w-3.5 rounded-full', styles.strong)} />
          <div className={cn('mt-1 h-1 w-full rounded-full', styles.soft)} />
          <div className={cn('h-1 w-3/4 rounded-full', styles.line)} />
          <div className={cn('h-1 w-4/5 rounded-full', styles.line)} />
          <div className={cn('mt-auto h-1 w-2/3 rounded-full', styles.line)} />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className={cn('h-1.5 w-9 rounded-full', styles.line)} />
            <div className={cn('h-2.5 w-2.5 rounded-full', styles.accent)} />
          </div>
          <div className={cn('rounded-lg border p-1.5', styles.card)}>
            <div className={cn('h-1.5 w-8 rounded-full', styles.strong)} />
            <div className={cn('mt-1.5 h-1 w-12 rounded-full', styles.line)} />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            <div className={cn('rounded-lg border p-1.5', styles.card)}>
              <div className={cn('h-1 w-5 rounded-full', styles.accent)} />
              <div className={cn('mt-1.5 h-1 w-7 rounded-full', styles.line)} />
            </div>
            <div className={cn('rounded-lg border p-1.5', styles.card)}>
              <div className={cn('h-1 w-4 rounded-full', styles.line)} />
              <div className={cn('mt-1.5 h-1 w-6 rounded-full', styles.line)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ThemeOption({ theme, label, selected, onSelect }) {
  const Icon = theme === 'dark' ? Moon : Sun

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(theme)}
      className={cn(
        'rounded-2xl border p-2.5 text-left transition-all duration-200',
        selected
          ? 'border-brand bg-brand-soft/50 ring-2 ring-brand/20'
          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-2',
      )}
    >
      <ThemePreview theme={theme} />
      <span className="mt-3 flex items-center gap-2 px-1 pb-0.5">
        <Icon
          size={14}
          strokeWidth={1.9}
          className={selected ? 'text-brand' : 'text-muted'}
          aria-hidden="true"
        />
        <span className="flex-1 text-[12px] font-bold text-ink">{label}</span>
        {selected ? (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white dark:text-[#0c1d16]">
            <Check size={11} strokeWidth={3} aria-hidden="true" />
          </span>
        ) : (
          <span
            className="h-5 w-5 rounded-full border border-line-strong"
            aria-hidden="true"
          />
        )}
      </span>
    </button>
  )
}
