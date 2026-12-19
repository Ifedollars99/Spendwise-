import { useEffect, useRef, useState } from 'react'
import {
  Check,
  DatabaseBackup,
  Info,
  Palette,
  ReceiptText,
  Repeat2,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { Field, Input, Select } from '../components/ui/Field'
import { PageHeader } from '../components/ui/PageHeader'
import { Switch } from '../components/ui/Switch'
import { ThemeOption } from '../components/settings/ThemeOption'
import { usePageTitle } from '../hooks/usePageTitle'
import { usePreferences } from '../hooks/usePreferences'
import { useToast } from '../hooks/useToast'
import { resetDemoData } from '../services/preferencesService'
import {
  CURRENCY_OPTIONS,
  formatExchangeSummary,
  getCurrency,
} from '../utils/currency'
import { validateDisplayName } from '../utils/validation'

const STORED_ITEMS = [
  {
    icon: SlidersHorizontal,
    title: 'Preferences',
    description: 'Display name, currency, decimals and theme.',
  },
  {
    icon: ReceiptText,
    title: 'Your transactions',
    description: 'Only the transactions you add yourself.',
  },
  {
    icon: Repeat2,
    title: 'Recurring payments',
    description: 'Edits, additions and removals you make.',
  },
]

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <div className="min-w-0 pt-0.5">
        <h2 className="text-[15px] font-bold tracking-[-0.02em] text-ink">{title}</h2>
        <p className="mt-0.5 text-[11px] leading-relaxed text-muted">{description}</p>
      </div>
    </div>
  )
}

export function SettingsPage() {
  usePageTitle('Settings')
  const { preferences, updatePreferences, money } = usePreferences()
  const { addToast } = useToast()

  const [name, setName] = useState(preferences.displayName)
  const [nameError, setNameError] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingCurrency, setSavingCurrency] = useState(false)
  const [savingDecimals, setSavingDecimals] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [resetting, setResetting] = useState(false)
  const reloadTimerRef = useRef(null)

  useEffect(() => {
    setName(preferences.displayName)
    setNameError('')
  }, [preferences.displayName])

  useEffect(
    () => () => {
      if (reloadTimerRef.current) window.clearTimeout(reloadTimerRef.current)
    },
    [],
  )

  const trimmedName = name.trim()
  const isNameDirty = trimmedName !== preferences.displayName
  const activeCurrency = getCurrency(preferences.currency)
  const sampleAmountNgn = 1234567.89

  const handleNameChange = (event) => {
    setName(event.target.value)
    if (nameError) setNameError('')
  }

  const handleNameBlur = () => {
    if (!isNameDirty) {
      setNameError('')
      return
    }
    const result = validateDisplayName(name)
    setNameError(result.valid ? '' : result.error)
  }

  const handleDiscardName = () => {
    setName(preferences.displayName)
    setNameError('')
  }

  const handleSaveProfile = async (event) => {
    event.preventDefault()
    if (savingProfile || !isNameDirty) return

    const result = validateDisplayName(name)
    if (!result.valid) {
      setNameError(result.error)
      return
    }

    setSavingProfile(true)
    setNameError('')
    try {
      await updatePreferences({ displayName: result.name })
      setName(result.name)
      addToast({
        title: 'Profile updated',
        description: `Your display name is now ${result.name}.`,
        variant: 'success',
      })
    } catch (error) {
      addToast({
        title: 'Could not update your profile',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setSavingProfile(false)
    }
  }

  const handleCurrencyChange = async (event) => {
    const nextCurrency = event.target.value
    if (savingCurrency || nextCurrency === preferences.currency) return

    setSavingCurrency(true)
    try {
      await updatePreferences({ currency: nextCurrency })
      const currency = getCurrency(nextCurrency)
      addToast({
        title: 'Display currency updated',
        description: `Amounts are now shown in ${currency.name} (${currency.code}).`,
        variant: 'success',
      })
    } catch (error) {
      addToast({
        title: 'Could not update currency',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setSavingCurrency(false)
    }
  }

  const handleDecimalsChange = async (nextValue) => {
    if (savingDecimals) return

    setSavingDecimals(true)
    try {
      await updatePreferences({ showDecimals: nextValue })
      addToast({
        title: nextValue ? 'Decimals are now shown' : 'Decimals are now hidden',
        description: nextValue
          ? 'Amounts now include kobo and cents.'
          : 'Amounts are rounded to whole currency units.',
        variant: 'success',
      })
    } catch (error) {
      addToast({
        title: 'Could not update formatting',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    } finally {
      setSavingDecimals(false)
    }
  }

  const handleThemeSelect = async (theme) => {
    if (theme === preferences.theme) return

    try {
      await updatePreferences({ theme })
      addToast({
        title: theme === 'dark' ? 'Dark mode on' : 'Light mode on',
        description: 'Your theme preference has been saved.',
        variant: 'success',
      })
    } catch (error) {
      addToast({
        title: 'Could not change theme',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    }
  }

  const handleReset = async () => {
    if (resetting) return

    setResetting(true)
    try {
      await resetDemoData()
      addToast({
        title: 'Demo data restored',
        description: 'Reloading SpendWise with fresh sample data…',
        variant: 'success',
      })
      reloadTimerRef.current = window.setTimeout(() => {
        window.location.reload()
      }, 750)
    } catch (error) {
      setResetting(false)
      setResetOpen(false)
      addToast({
        title: 'Could not reset demo data',
        description: error?.message || 'Please try again.',
        variant: 'error',
      })
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        className="animate-rise"
        eyebrow="Preferences"
        title="Settings"
        description="Tune how SpendWise looks, formats amounts and greets you. Everything here is saved to this browser."
        actions={
          <Badge variant="outline" className="px-3 py-1.5">
            <ShieldCheck size={13} className="text-brand" aria-hidden="true" />
            Stored on this device
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card
          className="animate-rise order-1 p-5 sm:p-6 xl:col-span-7"
          style={{ animationDelay: '40ms' }}
        >
          <SectionHeader
            icon={UserRound}
            title="Profile"
            description="The name shown in your dashboard greeting and sidebar."
          />

          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-line bg-surface-2/70 p-4">
            <Avatar
              name={trimmedName || preferences.displayName}
              size="lg"
              className="ring-4 ring-brand-soft/70"
            />
            <div className="min-w-0">
              <p className="truncate text-[15px] font-bold tracking-[-0.02em] text-ink">
                {trimmedName || preferences.displayName}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Personal account · {activeCurrency.code}
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} noValidate className="mt-5">
            <Field
              label="Display name"
              htmlFor="settings-display-name"
              error={nameError}
              hint="Between 2 and 40 characters. You can change this at any time."
            >
              <Input
                id="settings-display-name"
                name="displayName"
                value={name}
                onChange={handleNameChange}
                onBlur={handleNameBlur}
                maxLength={40}
                autoComplete="name"
                placeholder="e.g. Adaeze Okafor"
                disabled={savingProfile}
                error={nameError}
              />
            </Field>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              {isNameDirty ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDiscardName}
                  disabled={savingProfile}
                >
                  Discard
                </Button>
              ) : null}
              <Button
                type="submit"
                size="md"
                loading={savingProfile}
                disabled={!isNameDirty || savingProfile}
              >
                {!savingProfile ? <Check size={15} strokeWidth={2.2} aria-hidden="true" /> : null}
                Save changes
              </Button>
            </div>
          </form>
        </Card>

        <Card
          className="animate-rise order-3 p-5 sm:p-6 xl:order-2 xl:col-span-5"
          style={{ animationDelay: '90ms' }}
        >
          <SectionHeader
            icon={Palette}
            title="Appearance"
            description="Pick the theme that is easiest on your eyes."
          />

          <div role="radiogroup" aria-label="Color theme" className="mt-5 grid grid-cols-2 gap-3">
            <ThemeOption
              theme="light"
              label="Light"
              selected={preferences.theme === 'light'}
              onSelect={handleThemeSelect}
            />
            <ThemeOption
              theme="dark"
              label="Dark"
              selected={preferences.theme === 'dark'}
              onSelect={handleThemeSelect}
            />
          </div>

          <p className="mt-3.5 text-[10px] leading-relaxed text-subtle">
            Your theme applies immediately across every page and is remembered the next time you
            open SpendWise on this device.
          </p>
        </Card>

        <Card
          className="animate-rise order-2 self-start p-5 sm:p-6 xl:order-3 xl:col-span-7"
          style={{ animationDelay: '140ms' }}
        >
          <SectionHeader
            icon={ReceiptText}
            title="Currency & formatting"
            description="Choose how amounts are displayed across every page and form."
          />

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field
              label="Display currency"
              htmlFor="settings-currency"
              hint={
                preferences.currency === 'NGN'
                  ? 'Base currency. All records are stored in Naira.'
                  : `Converted at the demo rate ${activeCurrency.demoRate}.`
              }
            >
              <Select
                id="settings-currency"
                name="currency"
                value={preferences.currency}
                onChange={handleCurrencyChange}
                disabled={savingCurrency}
                aria-busy={savingCurrency || undefined}
              >
                {CURRENCY_OPTIONS.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.name} ({currency.code})
                  </option>
                ))}
              </Select>
            </Field>

            <div className="sm:mt-6">
              <div className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line bg-surface-2/70 px-3.5 py-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink-2">Show decimals</p>
                  <p className="mt-0.5 text-[10px] text-subtle">
                    {preferences.showDecimals ? 'Kobo and cents are shown' : 'Rounded to whole units'}
                  </p>
                </div>
                <Switch
                  checked={preferences.showDecimals}
                  onChange={handleDecimalsChange}
                  label="Show decimal places"
                  disabled={savingDecimals}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-line bg-surface-2 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">Live preview</p>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-subtle">
                <span className="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true" />
                Updates instantly
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-subtle">Sample balance</p>
                <p
                  className="numeric mt-1.5 text-[26px] leading-none font-bold tracking-[-0.04em] break-words text-ink sm:text-[30px]"
                  aria-live="polite"
                >
                  {money(sampleAmountNgn)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-medium text-subtle">Compact</p>
                <p className="numeric mt-1.5 text-[15px] leading-none font-bold text-ink-2">
                  {money(sampleAmountNgn, { compact: true })}
                </p>
              </div>
            </div>
            <p className="mt-4 flex items-start gap-2 border-t border-line pt-3.5 text-[10px] leading-relaxed text-subtle">
              <Info size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                Demo rates are fixed for display: {formatExchangeSummary()}. Records are always
                stored in Naira, and amounts you enter in another currency are converted at these
                rates.
              </span>
            </p>
          </div>
        </Card>

        <Card
          className="animate-rise order-4 self-start p-5 sm:p-6 xl:col-span-5"
          style={{ animationDelay: '190ms' }}
        >
          <SectionHeader
            icon={ShieldCheck}
            title="Data & privacy"
            description="SpendWise runs entirely in your browser."
          />

          <ul className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface-2/60">
            {STORED_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.title} className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface-3 text-muted">
                    <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-bold text-ink-2">{item.title}</p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-subtle">
                      {item.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>

          <p className="mt-4 text-[11px] leading-relaxed text-muted">
            Nothing is uploaded to a server and there is no account to sign into. Sample spending
            is generated from today&apos;s date on each visit; your own changes are saved in this
            browser&apos;s local storage.
          </p>

          <div className="mt-5 rounded-2xl border border-line bg-surface-2/70 p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning">
                <DatabaseBackup size={16} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold text-ink">Reset demo data</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  Restore the original sample data and clear your profile, currency and theme
                  changes. This cannot be undone.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-3"
                  onClick={() => setResetOpen(true)}
                  disabled={resetting}
                >
                  <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
                  Reset demo data
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => {
          if (!resetting) setResetOpen(false)
        }}
        onConfirm={handleReset}
        loading={resetting}
        title="Reset all demo data?"
        description="Your saved preferences, added transactions and recurring payment changes will be cleared, then SpendWise will reload with fresh sample data."
        confirmLabel={resetting ? 'Resetting…' : 'Reset demo data'}
        cancelLabel="Keep my data"
      />
    </div>
  )
}
