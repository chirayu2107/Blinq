import { format, subDays, subMonths, subHours, isSameMonth, isSameDay, differenceInDays } from "date-fns"
import { FilterType } from "@/components/dashboard/dashboard-context"
import { Transaction } from "@/lib/api/transactions"
import { DateRange } from "react-day-picker"

export const getChartData = (filter: FilterType, transactions: Transaction[] = [], dateRange?: DateRange) => {
  const data = []
  let baseBalance = 0 // Removed dummy 15000 base balance
  let iterations = 30
  let isHourly = false

  if (dateRange?.from && dateRange?.to) {
    iterations = Math.max(1, differenceInDays(dateRange.to, dateRange.from))
    if (iterations > 60) iterations = 60; // Max 60 points for chart
  } else {
    switch (filter) {
      case "12m":
        iterations = 12
        break;
      case "30d":
        iterations = 30
        break;
      case "7d":
        iterations = 7
        break;
      case "24h":
        iterations = 24
        isHourly = true
        break;
    }
  }

  for (let i = iterations; i >= 0; i--) {
    let date;
    
    if (dateRange?.to) {
      date = subDays(dateRange.to, i)
    } else if (filter === "12m") {
      date = subMonths(new Date(), i)
    } else if (isHourly) {
      date = subHours(new Date(), i)
    } else {
      date = subDays(new Date(), i)
    }

    // Calculate actual income/expenses for this period from transactions
    let income = 0;
    let expenses = 0;

    transactions.forEach(t => {
      const tDate = new Date(t.date)
      let matches = false;
      
      if (filter === "12m") {
        matches = tDate.getMonth() === date.getMonth() && tDate.getFullYear() === date.getFullYear()
      } else if (isHourly) {
        matches = isSameDay(tDate, date) && tDate.getHours() === date.getHours()
      } else {
        matches = isSameDay(tDate, date)
      }

      if (matches) {
        if (t.type === 'credit') {
          income += t.amount
        } else {
          expenses += Math.abs(t.amount)
        }
      }
    })

    
    baseBalance = baseBalance + income - expenses

    data.push({
      date: isHourly ? format(date, "HH:mm") : (filter === "12m" ? format(date, "MMM yyyy") : format(date, "MMM dd")),
      income,
      expenses,
      balance: baseBalance
    })
  }
  return data
}

export const getSpendingCategories = (filter: FilterType, transactions: Transaction[] = [], dateRange?: DateRange) => {
  const expenseTransactions = transactions.filter(t => t.type === 'debit')
  
  if (expenseTransactions.length === 0) {
    let m = 1;
    if (dateRange?.from && dateRange?.to) {
      const days = differenceInDays(dateRange.to, dateRange.from) || 1;
      m = days / 30;
    } else {
      if (filter === "12m") m = 12;
      if (filter === "7d") m = 0.25;
      if (filter === "24h") m = 0.05;
    }

    return [
      { name: "Housing", value: 0, fill: "var(--color-chart-1)" },
      { name: "Food & Dining", value: 0, fill: "var(--color-chart-2)" },
      { name: "Transportation", value: 0, fill: "var(--color-chart-3)" },
      { name: "Entertainment", value: 0, fill: "var(--color-chart-4)" },
      { name: "Shopping", value: 0, fill: "var(--color-chart-5)" },
    ]
  }

  // Aggregate actual categories
  const categoriesMap: Record<string, number> = {}
  expenseTransactions.forEach(t => {
    const cat = t.category || 'Other'
    categoriesMap[cat] = (categoriesMap[cat] || 0) + Math.abs(t.amount)
  })

  const colors = [
    "var(--color-chart-1)",
    "var(--color-chart-2)",
    "var(--color-chart-3)",
    "var(--color-chart-4)",
    "var(--color-chart-5)"
  ]

  return Object.entries(categoriesMap)
    .map(([name, value], index) => ({
      name,
      value,
      fill: colors[index % colors.length]
    }))
    .sort((a, b) => b.value - a.value)
}

export const getSavingsGoals = (filter: FilterType) => {
  return []
}

export const getKpiStats = (filter: FilterType, transactions: Transaction[] = [], dateRange?: DateRange) => {
  let income = 0;
  let expenses = 0;

  if (transactions.length > 0) {
    transactions.forEach(t => {
      if (t.type === 'credit') {
        income += t.amount
      } else {
        expenses += Math.abs(t.amount)
      }
    })
    
    return {
      totalBalance: income - expenses,
      monthlyIncome: income,
      monthlyExpenses: expenses,
      savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0
    }
  }

  return {
    totalBalance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    savingsRate: 0
  }
}
