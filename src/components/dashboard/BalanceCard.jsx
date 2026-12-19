import { PiggyBank, TrendingDown, WalletCards } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'

export function BalanceCard({ totalBalance, accounts, currentMonth }) {
  const { money } = usePreferences()
  const savings = currentMonth.savings
  const isPositive = savings >= 0
  const SavingsIcon = isPositive ? PiggyBank : TrendingDown

  return (
    <section className="relative flex h-full flex-col overflow-hidden rounded-[26px] bg-[var(--hero)] p-6 text-[#f6f3eb] shadow-[0_24px_50px_-30px_rgba(9,31,23,0.7)] sm:p-7 dark:border dark:border-[#2b463a]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(120% 130% at 100% 0%, rgba(111, 202, 163, 0.2), transparent 56%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full border border-white/[0.07]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-10 -right-2 h-40 w-40 rounded-full border border-white/[0.06]"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[var(--hero-muted)] uppercase">
          <WalletCards size={14} strokeWidth={1.8} aria-hidden="true" />
          Total available balance
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-[#d9e9e1] sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8fd4b6]" aria-hidden="true" />
          {accounts.length} accounts
        </span>
      </div>

      <div className="relative mt-5">
        <p className="numeric text-[34px] leading-none font-bold tracking-[-0.045em] whitespace-nowrap min-[400px]:text-[38px] sm:text-[42px] xl:text-[46px] 2xl:text-[50px]">
          {money(totalBalance)}
        </p>
        <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] py-1.5 pr-3.5 pl-2 text-[11px] font-medium text-[#e3efe9]">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#a7e3c6]">
            <SavingsIcon size={12} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="truncate">
            {isPositive
              ? `${money(savings)} set aside this month`
              : `${money(Math.abs(savings))} more spent than earned`}
          </span>
        </div>
      </div>

      <div className="relative mt-auto grid grid-cols-2 gap-5 border-t border-white/10 pt-5 lg:mt-7">
        {accounts.map((account) => (
          <div key={account.id} className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.04em] text-[var(--hero-muted)]">
              <span>{account.shortName}</span>
              <span className="text-white/25" aria-hidden="true">
                •
              </span>
              <span className="font-medium tracking-normal text-white/45">{account.number}</span>
            </div>
            <p className="numeric mt-1.5 truncate text-[15px] font-semibold tracking-[-0.02em] text-[#f8f5ee] sm:text-base">
              {money(account.balance)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
