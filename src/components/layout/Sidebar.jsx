import { Link, NavLink } from 'react-router-dom'
import {
  ArrowLeftRight,
  ChartNoAxesCombined,
  LayoutDashboard,
  LockKeyhole,
  RefreshCw,
  Settings2,
  X,
} from 'lucide-react'
import { Brand } from '../ui/Brand'
import { Avatar } from '../ui/Avatar'
import { usePreferences } from '../../hooks/usePreferences'
import { cn } from '../../utils/cn'

const navGroups = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
      { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
      { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
      { to: '/recurring', label: 'Recurring', icon: RefreshCw },
    ],
  },
  {
    label: 'Account',
    items: [{ to: '/settings', label: 'Settings', icon: Settings2 }],
  },
]

export function SidebarContent({ onNavigate, onClose }) {
  const { preferences } = usePreferences()

  return (
    <>
      <div className="flex items-center justify-between gap-3 px-1">
        <Link
          to="/dashboard"
          onClick={onNavigate}
          className="rounded-xl"
          aria-label="SpendWise overview"
        >
          <Brand showCaption />
        </Link>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-surface-3 hover:text-ink"
            aria-label="Close navigation"
          >
            <X size={18} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <nav className="mt-9 flex-1" aria-label="Primary navigation">
        {navGroups.map((group, groupIndex) => (
          <div key={group.label} className={groupIndex > 0 ? 'mt-7' : ''}>
            <p className="px-3 text-[9px] font-bold tracking-[0.16em] text-subtle uppercase">
              {group.label}
            </p>
            <div className="mt-2 space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'group flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-semibold transition-all duration-200',
                        isActive
                          ? 'bg-[var(--sidebar-active-bg)] text-[var(--sidebar-active-fg)] shadow-[0_8px_20px_-14px_rgba(0,0,0,0.65)]'
                          : 'text-muted hover:bg-surface hover:text-ink',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={17}
                          strokeWidth={isActive ? 2 : 1.8}
                          className="shrink-0"
                          aria-hidden="true"
                        />
                        <span className="flex-1">{item.label}</span>
                        <span
                          className={cn(
                            'h-1.5 w-1.5 rounded-full bg-current transition-opacity',
                            isActive ? 'opacity-80' : 'opacity-0',
                          )}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-6 space-y-3">
        <div className="rounded-2xl border border-line bg-surface/65 p-3.5">
          <div className="flex items-center gap-2 text-[11px] font-bold text-ink-2">
            <LockKeyhole size={13} className="text-brand" aria-hidden="true" />
            Private by design
          </div>
          <p className="mt-1.5 text-[10px] leading-relaxed text-subtle">
            Your data stays in this browser. Nothing is sent to a bank or third party.
          </p>
        </div>

        <NavLink
          to="/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-2xl border p-2.5 transition-all duration-200',
              isActive
                ? 'border-line-strong bg-surface'
                : 'border-transparent hover:border-line hover:bg-surface/70',
            )
          }
        >
          <Avatar name={preferences.displayName} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-bold text-ink">
              {preferences.displayName}
            </span>
            <span className="mt-0.5 block text-[10px] text-subtle">Personal account</span>
          </span>
          <Settings2 size={14} className="shrink-0 text-subtle" aria-hidden="true" />
        </NavLink>
      </div>
    </>
  )
}

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] flex-col border-r border-line bg-canvas px-4 py-6 lg:flex">
      <SidebarContent />
    </aside>
  )
}
