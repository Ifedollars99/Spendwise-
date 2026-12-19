# SpendWise

SpendWise is a responsive personal-finance dashboard for tracking day-to-day spending, monthly trends, and recurring bills. It is built with React, Vite, Tailwind CSS, React Router, Lucide icons, and Recharts.

All data is generated locally and saved in the browser. There is no backend, account, or network request for your financial records.

## Getting started

```bash
npm install
npm run dev
```

Other useful scripts:

```bash
npm run build    # production bundle in dist/
npm run preview  # preview the production build
npm run lint     # Oxlint checks
```

## What is included

- **Overview** — total available balance across Everyday and Savings accounts, monthly income/expenses/savings snapshot, six-month income-vs-spending chart, spending breakdown donut, recent transactions, and upcoming bills.
- **Transactions** — searchable, filterable history with type, category, and date-range filters (including a custom range with validation), pagination, detail drawer, and add/delete for your own entries. Sample transactions are read-only.
- **Spending analytics** — monthly spending trend with a completed-month average, category breakdown, top categories, and automatically calculated insights comparing the same period month over month.
- **Recurring expenses** — normalized monthly cost, annual outlook, next-30-days total, and full add/edit/delete management with weekly, monthly, quarterly, and yearly frequencies.
- **Settings** — profile name, light/dark theme, display currency (`NGN`, `USD`, `GBP`, `EUR`), decimal-place formatting, live currency preview, and a reset-demo-data flow.
- **Not found** — styled 404 page for unknown routes.

## Data and behavior

- Sample transactions (181 across the current month-to-date and five completed months) and seven recurring payments are generated relative to today's date using deterministic seeded values. Changing the date naturally shifts the six-month window.
- Sample balances already reflect the sample activity. The Everyday balance is adjusted only by transactions you add or remove.
- Current-month comparisons use the same day range as the previous month (for example, 1–19 December vs 1–19 November), and current-month chart points are marked month-to-date (`*`).
- Amounts are always stored in Naira (NGN). Display conversion uses fixed demo rates:
  - `₦1,550 = $1`
  - `₦1,950 = £1`
  - `₦1,680 = €1`
- When another display currency is active, transaction and recurring forms accept amounts in that currency and convert them back to NGN before saving.
- Analytics hides categories with no spending in the current period and shows an empty state if there is nothing to break down.

### Browser storage

| Key | Purpose |
| --- | --- |
| `spendwise:preferences` | Display name, currency, decimal setting, and theme |
| `spendwise:user-transactions` | Transactions added in the app |
| `spendwise:recurring` | Recurring payments, including edits and additions |

If browser storage is unavailable, sample data still loads and save actions show an error toast instead of failing silently. Clearing all data in **Settings → Reset demo data** removes these keys and reloads with fresh sample data.

## Project structure

```
src/
  components/
    analytics/     analytics cards, breakdown, insights
    charts/        cash flow, spending trend, donut, chart tooltip/theme
    dashboard/     balance, snapshot, recent transactions, upcoming bills
    layout/        sidebar
    recurring/     list, form modal, summary cards, skeleton
    settings/      theme option preview
    transactions/  toolbar, table, form modal, details drawer, skeleton
    ui/            buttons, cards, fields, modal, drawer, pagination, etc.
  context/         preferences and toast providers
  data/            accounts, categories, recurring seeds, transaction generator
  hooks/           async data, escape key, focus trap, body scroll lock, titles, preferences, toast
  layouts/         AppLayout with responsive navigation
  pages/           Dashboard, Transactions, Analytics, Recurring, Settings, NotFound
  services/        simulated async API, finance, recurring, preferences, storage
  utils/           dates, currency, finance calculations, validation, class names
```

## Notes

- Fonts are bundled locally through `@fontsource-variable/manrope` and `@fontsource/instrument-serif`.
- The interface supports desktop, tablet, and mobile layouts, including a slide-over mobile navigation drawer.
- Theme preference is applied before first paint to avoid a light/dark flash.
- Demo requests use short simulated delays so loading, saving, and empty/error states are exercised without random failures.
