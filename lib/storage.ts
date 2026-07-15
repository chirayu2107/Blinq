export interface UserFinancialData {
  totalBalance: number
  monthlyIncome: number
  monthlyExpenses: number
  savings: number
  investments: number
  debt: number
  savingsGoals: SavingsGoal[]
  expenseCategories: ExpenseCategory[]
  monthlyData: MonthlyData[]
  spendingData: SpendingData[]
  accounts: Account[]
  transactions: Transaction[]
  budgetCategories: BudgetCategory[]
  budgetGoals: BudgetGoal[]
}

export interface SavingsGoal {
  id: string
  name: string
  currentAmount: number
  targetAmount: number
  icon: string
  color: string
}

export interface ExpenseCategory {
  name: string
  value: number
  color: string
}

export interface MonthlyData {
  month: string
  budget: number
  actual: number
  difference: number
}

export interface SpendingData {
  month: string
  income: number
  expenses: number
  savings: number
}

export interface Account {
  id: string
  name: string
  type: "checking" | "savings" | "credit" | "investment"
  balance: number
  accountNumber: string
  bank: string
  status: "active" | "inactive"
  lastTransaction?: {
    amount: number
    description: string
    date: string
    type: "credit" | "debit"
  }
}

export interface Transaction {
  id: string
  accountId: string
  amount: number
  description: string
  date: string
  type: "credit" | "debit"
  category: string
}

export interface BudgetCategory {
  id: string
  name: string
  icon: string
  budgetAmount: number
  spentAmount: number
  color: string
  period: "monthly" | "weekly" | "yearly"
  status: "on-track" | "warning" | "over-budget"
}

export interface BudgetGoal {
  id: string
  title: string
  targetAmount: number
  currentAmount: number
  deadline: string
  category: string
}

const STORAGE_KEY = "blinq_financial_data"

export function getFinancialData(): UserFinancialData {
  if (typeof window === "undefined") {
    return getDefaultData()
  }

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      // If the user's local storage is essentially empty (from previous default state), force the new rich defaults
      if (parsed.accounts && parsed.accounts.length === 0 && parsed.budgetCategories && parsed.budgetCategories.length === 0) {
        const defaults = getDefaultData()
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults))
        return defaults
      }
      return parsed
    } catch (error) {
      console.error("Error parsing stored financial data:", error)
    }
  }

  return getDefaultData()
}

export function saveFinancialData(data: UserFinancialData): void {
  if (typeof window === "undefined") return

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function getDefaultData(): UserFinancialData {
  return {
    totalBalance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    savings: 0,
    investments: 0,
    debt: 0,
    savingsGoals: [],
    expenseCategories: [],
    monthlyData: [],
    spendingData: [],
    accounts: [],
    transactions: [],
    budgetCategories: [
      { id: "cat_1", name: "Housing", icon: "Home", budgetAmount: 2000, spentAmount: 1800, color: "chart-1", period: "monthly", status: "warning" },
      { id: "cat_2", name: "Food & Dining", icon: "Coffee", budgetAmount: 400, spentAmount: 250, color: "chart-2", period: "monthly", status: "on-track" },
      { id: "cat_3", name: "Transportation", icon: "Car", budgetAmount: 400, spentAmount: 450, color: "chart-5", period: "monthly", status: "over-budget" },
      { id: "cat_4", name: "Entertainment", icon: "Gamepad2", budgetAmount: 300, spentAmount: 150, color: "chart-4", period: "monthly", status: "on-track" },
      { id: "cat_5", name: "Shopping", icon: "ShoppingCart", budgetAmount: 500, spentAmount: 200, color: "chart-3", period: "monthly", status: "on-track" },
      { id: "cat_6", name: "Groceries", icon: "ShoppingCart", budgetAmount: 600, spentAmount: 450, color: "primary", period: "monthly", status: "on-track" },
      { id: "cat_7", name: "Income", icon: "Target", budgetAmount: 0, spentAmount: 0, color: "secondary", period: "monthly", status: "on-track" },
      { id: "cat_8", name: "Other", icon: "Book", budgetAmount: 200, spentAmount: 50, color: "secondary", period: "monthly", status: "on-track" }
    ],
    budgetGoals: [],
  }
}
