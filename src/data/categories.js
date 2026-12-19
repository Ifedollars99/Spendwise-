export const EXPENSE_CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1c5d4a', soft: '#e4f1eb' },
  { id: 'food', name: 'Food & Dining', color: '#d79a4d', soft: '#fbf0e1' },
  { id: 'transportation', name: 'Transportation', color: '#587da4', soft: '#eaf0f6' },
  { id: 'utilities', name: 'Utilities', color: '#7c8f86', soft: '#edf1ef' },
  { id: 'shopping', name: 'Shopping', color: '#d27a62', soft: '#fbede9' },
  { id: 'entertainment', name: 'Entertainment', color: '#8c70a8', soft: '#f1ecf6' },
  { id: 'health', name: 'Health', color: '#3e978f', soft: '#e6f3f2' },
  { id: 'subscriptions', name: 'Subscriptions', color: '#bd7f96', soft: '#f8ecf1' },
]

export const INCOME_CATEGORIES = [
  { id: 'salary', name: 'Salary', color: '#2e8b6a', soft: '#e7f4ee' },
  { id: 'freelance', name: 'Freelance', color: '#4f9db8', soft: '#e8f3f7' },
  { id: 'other-income', name: 'Other income', color: '#b8953e', soft: '#f8f1df' },
]

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]

export const CATEGORY_MAP = Object.fromEntries(
  ALL_CATEGORIES.map((category) => [category.id, category]),
)

export const EXPENSE_CATEGORY_MAP = Object.fromEntries(
  EXPENSE_CATEGORIES.map((category) => [category.id, category]),
)

export const getCategory = (categoryId) =>
  CATEGORY_MAP[categoryId] ?? {
    id: categoryId || 'uncategorised',
    name: 'Uncategorised',
    color: '#94a39c',
    soft: '#eef1ef',
  }

export const getCategoriesForType = (type) =>
  type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
