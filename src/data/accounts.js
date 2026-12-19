export const ACCOUNTS = [
  {
    id: 'everyday',
    name: 'Everyday account',
    shortName: 'Everyday',
    number: '•••• 4821',
    type: 'Current account',
    balance: 684520.75,
  },
  {
    id: 'savings',
    name: 'High-yield savings',
    shortName: 'Savings',
    number: '•••• 9017',
    type: 'Savings account',
    balance: 1250000,
  },
]

const roundToKobo = (value) => Math.round(value * 100) / 100

// Sample balances already reflect the seeded activity, so only transactions the
// user adds or removes themselves move the Everyday account balance.
export const getAccounts = (userTransactions = []) => {
  const net = userTransactions.reduce((total, transaction) => {
    const amount = Number(transaction.amount) || 0
    if (transaction.type === 'income') return total + amount
    if (transaction.type === 'expense') return total - amount
    return total
  }, 0)

  if (!net) return ACCOUNTS

  return ACCOUNTS.map((account, index) =>
    index === 0 ? { ...account, balance: roundToKobo(account.balance + net) } : account,
  )
}

export const getTotalBalance = (accounts = ACCOUNTS) =>
  accounts.reduce((total, account) => total + account.balance, 0)
