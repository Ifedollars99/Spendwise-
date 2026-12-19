import { EXPENSE_CATEGORIES, getCategory } from '../data/categories'
import { getMonthlyEquivalent } from '../data/recurring'
import {
  formatMonthYear,
  formatPeriod,
  getComparisonPeriod,
  getDaysUntil,
  getMonthKey,
  getMonthKeyFromKey,
  getMonthLabel,
  getRecentMonthKeys,
  parseDateKey,
  toDateKey,
} from './dates'

export const getTransactionDateKey = (transaction) => transaction.date.slice(0, 10)

export const isInRange = (transaction, startKey, endKey) => {
  const dateKey = getTransactionDateKey(transaction)
  return dateKey >= startKey && dateKey <= endKey
}

export const getTransactionsInRange = (transactions, startKey, endKey) =>
  transactions.filter((transaction) => isInRange(transaction, startKey, endKey))

export const getTotals = (transactions) =>
  transactions.reduce(
    (totals, transaction) => {
      if (transaction.type === 'income') totals.income += Number(transaction.amount) || 0
      if (transaction.type === 'expense') totals.expenses += Number(transaction.amount) || 0
      return totals
    },
    { income: 0, expenses: 0 },
  )

export const getMonthRange = (monthKey) => {
  const [year, month] = monthKey.split('-').map(Number)
  const lastDay = new Date(year, month, 0).getDate()
  return {
    startKey: `${monthKey}-01`,
    endKey: `${monthKey}-${String(lastDay).padStart(2, '0')}`,
  }
}

export const getPercentChange = (current, previous) => {
  if (!Number.isFinite(previous) || previous === 0) return null
  return ((current - previous) / previous) * 100
}

export const getSavingsRate = (income, expenses) => {
  if (!income) return null
  return ((income - expenses) / income) * 100
}

export const getExpenseCategoryBreakdown = (
  currentTransactions,
  previousTransactions,
  { includeEmpty = false } = {},
) => {
  const currentTotals = new Map()
  const previousTotals = new Map()
  const currentCounts = new Map()

  currentTransactions.forEach((transaction) => {
    if (transaction.type !== 'expense') return
    currentTotals.set(
      transaction.category,
      (currentTotals.get(transaction.category) || 0) + transaction.amount,
    )
    currentCounts.set(transaction.category, (currentCounts.get(transaction.category) || 0) + 1)
  })

  previousTransactions.forEach((transaction) => {
    if (transaction.type !== 'expense') return
    previousTotals.set(
      transaction.category,
      (previousTotals.get(transaction.category) || 0) + transaction.amount,
    )
  })

  const currentTotal = [...currentTotals.values()].reduce((total, amount) => total + amount, 0)

  const categories = EXPENSE_CATEGORIES.filter(
    (category) => includeEmpty || (currentTotals.get(category.id) || 0) > 0,
  ).map((category) => {
    const amount = currentTotals.get(category.id) || 0
    const previousAmount = previousTotals.get(category.id) || 0
    const changeAmount = amount - previousAmount
    return {
      ...category,
      amount,
      previousAmount,
      changeAmount,
      changePct: getPercentChange(amount, previousAmount),
      percentage: currentTotal > 0 ? (amount / currentTotal) * 100 : 0,
      transactionCount: currentCounts.get(category.id) || 0,
    }
  })

  return categories.sort((a, b) => b.amount - a.amount)
}

const buildMonthlySeries = (transactions, now) => {
  const monthKeys = getRecentMonthKeys(6, now)
  const currentMonthKey = getMonthKey(now)

  return monthKeys.map((monthKey) => {
    const isCurrent = monthKey === currentMonthKey
    const { startKey, endKey } = getMonthRange(monthKey)
    const rangeEnd = isCurrent ? toDateKey(now) : endKey
    const monthTransactions = getTransactionsInRange(transactions, startKey, rangeEnd)
    const totals = getTotals(monthTransactions)
    return {
      key: monthKey,
      label: getMonthLabel(monthKey, { short: true }),
      fullLabel: formatMonthYear(parseDateKey(startKey)),
      income: totals.income,
      expenses: totals.expenses,
      savings: totals.income - totals.expenses,
      isCurrent,
      periodLabel: formatPeriod(startKey, rangeEnd),
    }
  })
}

const buildInsights = ({ categoryBreakdown, previousExpenses, currentExpenses }) => {
  const insights = []
  const eligibleChanges = categoryBreakdown.filter(
    (category) =>
      category.previousAmount >= 5000 &&
      category.amount > 0 &&
      category.changePct != null &&
      Math.abs(category.changePct) >= 8 &&
      Math.abs(category.changeAmount) >= 2000,
  )

  const increases = eligibleChanges
    .filter((category) => category.changeAmount > 0)
    .sort((a, b) => b.changeAmount - a.changeAmount)
    .slice(0, 2)
  const decreases = eligibleChanges
    .filter((category) => category.changeAmount < 0)
    .sort((a, b) => a.changeAmount - b.changeAmount)
    .slice(0, 1)

  increases.forEach((category) => {
    insights.push({
      id: `increase-${category.id}`,
      kind: 'increase',
      category,
      changePct: category.changePct,
      changeAmount: category.changeAmount,
      tone: 'warning',
    })
  })

  decreases.forEach((category) => {
    insights.push({
      id: `decrease-${category.id}`,
      kind: 'decrease',
      category,
      changePct: category.changePct,
      changeAmount: category.changeAmount,
      tone: 'positive',
    })
  })

  const topCategory = categoryBreakdown.find((category) => category.amount > 0)
  if (topCategory) {
    insights.push({
      id: `top-${topCategory.id}`,
      kind: 'top',
      category: topCategory,
      percentage: topCategory.percentage,
      tone: 'neutral',
    })
  }

  const overallChange = getPercentChange(currentExpenses, previousExpenses)
  if (overallChange != null) {
    insights.push({
      id: 'overall-change',
      kind: 'overall',
      changePct: overallChange,
      changeAmount: currentExpenses - previousExpenses,
      tone: overallChange > 0 ? 'warning' : 'positive',
    })
  }

  if (!insights.length) {
    insights.push({
      id: 'steady',
      kind: 'steady',
      tone: 'neutral',
    })
  }

  return insights.slice(0, 4)
}

export const buildAnalytics = (transactions, now = new Date()) => {
  const comparison = getComparisonPeriod(now)
  const currentMonthKey = getMonthKey(now)
  const currentTransactions = getTransactionsInRange(
    transactions,
    comparison.currentStartKey,
    comparison.currentEndKey,
  )
  const previousTransactions = getTransactionsInRange(
    transactions,
    comparison.previousStartKey,
    comparison.previousEndKey,
  )
  const currentTotals = getTotals(currentTransactions)
  const previousTotals = getTotals(previousTransactions)
  const categoryBreakdown = getExpenseCategoryBreakdown(
    currentTransactions,
    previousTransactions,
    { includeEmpty: true },
  )
  const activeCategories = categoryBreakdown.filter((category) => category.amount > 0)
  const topCategories = activeCategories.slice(0, 4)
  const monthlySeries = buildMonthlySeries(transactions, now)
  const completedMonths = monthlySeries.filter((month) => !month.isCurrent)
  const monthlyAverage =
    completedMonths.length > 0
      ? completedMonths.reduce((total, month) => total + month.expenses, 0) / completedMonths.length
      : 0
  const daysElapsed = Math.max(1, now.getDate())
  const previousLabel = formatPeriod(comparison.previousStartKey, comparison.previousEndKey)
  const currentLabel = formatPeriod(comparison.currentStartKey, comparison.currentEndKey)

  return {
    currentMonthKey,
    currentMonthLabel: formatMonthYear(now),
    currentLabel,
    previousLabel,
    previousMonthLabel: formatMonthYear(parseDateKey(`${comparison.previousMonthKey}-01`)),
    current: {
      income: currentTotals.income,
      expenses: currentTotals.expenses,
      savings: currentTotals.income - currentTotals.expenses,
      savingsRate: getSavingsRate(currentTotals.income, currentTotals.expenses),
      transactionCount: currentTransactions.length,
    },
    previous: {
      income: previousTotals.income,
      expenses: previousTotals.expenses,
      savings: previousTotals.income - previousTotals.expenses,
      transactionCount: previousTransactions.length,
    },
    expensesChangePct: getPercentChange(currentTotals.expenses, previousTotals.expenses),
    expensesChangeAmount: currentTotals.expenses - previousTotals.expenses,
    incomeChangePct: getPercentChange(currentTotals.income, previousTotals.income),
    savingsChangePct: getPercentChange(
      currentTotals.income - currentTotals.expenses,
      previousTotals.income - previousTotals.expenses,
    ),
    categoryBreakdown: activeCategories,
    topCategories,
    highestCategory: topCategories[0] ?? null,
    monthlySeries,
    monthlyAverage,
    dailyAverage: currentTotals.expenses / daysElapsed,
    daysElapsed,
    insights: buildInsights({
      categoryBreakdown,
      previousExpenses: previousTotals.expenses,
      currentExpenses: currentTotals.expenses,
    }),
  }
}

export const getUpcomingRecurring = (recurring, now = new Date(), limit = 4) =>
  [...recurring]
    .map((item) => ({
      ...item,
      monthlyEquivalent: getMonthlyEquivalent(item.amount, item.frequency),
      daysUntil: getDaysUntil(item.nextPaymentDate, now),
    }))
    .filter((item) => item.daysUntil != null && item.daysUntil >= 0)
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, limit)

export const getRecurringSummary = (recurring, now = new Date()) => {
  const monthlyTotal = recurring.reduce(
    (total, item) => total + getMonthlyEquivalent(item.amount, item.frequency),
    0,
  )
  const upcoming = recurring
    .map((item) => ({
      ...item,
      daysUntil: getDaysUntil(item.nextPaymentDate, now),
    }))
    .filter((item) => item.daysUntil != null)
    .sort((a, b) => a.daysUntil - b.daysUntil)
  const dueSoon = upcoming.filter((item) => item.daysUntil >= 0 && item.daysUntil <= 30)
  const overdue = upcoming.filter((item) => item.daysUntil < 0)

  return {
    monthlyTotal,
    annualTotal: monthlyTotal * 12,
    count: recurring.length,
    dueSoonCount: dueSoon.length,
    overdueCount: overdue.length,
    nextPayment: upcoming[0] ?? null,
    upcoming,
  }
}

export const buildDashboard = ({
  transactions,
  recurring,
  accounts,
  now = new Date(),
}) => {
  const analytics = buildAnalytics(transactions, now)
  const recurringSummary = getRecurringSummary(recurring, now)
  const totalBalance = accounts.reduce((total, account) => total + account.balance, 0)
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)
  const previousPeriodLabel = analytics.previousLabel

  return {
    totalBalance,
    accounts,
    currentMonth: {
      key: analytics.currentMonthKey,
      label: analytics.currentMonthLabel,
      periodLabel: analytics.currentLabel,
      income: analytics.current.income,
      expenses: analytics.current.expenses,
      savings: analytics.current.savings,
      savingsRate: analytics.current.savingsRate,
      spendingShare:
        analytics.current.income > 0
          ? (analytics.current.expenses / analytics.current.income) * 100
          : null,
      expenseChangePct: analytics.expensesChangePct,
      incomeChangePct: analytics.incomeChangePct,
      savingsChangePct: analytics.savingsChangePct,
      comparisonLabel: previousPeriodLabel,
    },
    monthlySeries: analytics.monthlySeries,
    categoryBreakdown: analytics.categoryBreakdown.filter((category) => category.amount > 0),
    recentTransactions,
    upcomingBills: getUpcomingRecurring(recurring, now, 4),
    recurringSummary,
    analytics,
  }
}

export const getCategoryShareData = (categoryBreakdown, limit = 5) => {
  const active = categoryBreakdown.filter((category) => category.amount > 0)
  if (active.length <= limit) return active
  const visible = active.slice(0, limit)
  const remaining = active.slice(limit)
  const otherAmount = remaining.reduce((total, category) => total + category.amount, 0)
  const total = active.reduce((sum, category) => sum + category.amount, 0)
  return [
    ...visible,
    {
      id: 'other',
      name: 'Other',
      color: '#b5bdb8',
      amount: otherAmount,
      percentage: total > 0 ? (otherAmount / total) * 100 : 0,
    },
  ]
}

export const filterTransactions = (
  transactions,
  { search = '', type = 'all', category = 'all', startDate = '', endDate = '' } = {},
) => {
  const normalizedSearch = search.trim().toLowerCase()
  return transactions.filter((transaction) => {
    if (type !== 'all' && transaction.type !== type) return false
    if (category !== 'all' && transaction.category !== category) return false
    const dateKey = getTransactionDateKey(transaction)
    if (startDate && dateKey < startDate) return false
    if (endDate && dateKey > endDate) return false
    if (normalizedSearch) {
      const categoryName = getCategory(transaction.category).name
      const haystack = [
        transaction.description,
        transaction.merchant,
        categoryName,
        transaction.reference,
        transaction.note,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(normalizedSearch)) return false
    }
    return true
  })
}

export const groupTransactionsByDate = (transactions) => {
  const groups = new Map()
  transactions.forEach((transaction) => {
    const key = getTransactionDateKey(transaction)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(transaction)
  })
  return [...groups.entries()].map(([date, items]) => ({ date, items }))
}

export const getMonthKeyForTransaction = (transaction) =>
  getMonthKeyFromKey(getTransactionDateKey(transaction))
