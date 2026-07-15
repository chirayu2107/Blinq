import { FilterType } from "@/components/dashboard/dashboard-context"
import { subDays, subMonths, subHours } from "date-fns"
import { getFinancialData, saveFinancialData, Transaction as StorageTransaction } from "@/lib/storage"

export type Transaction = StorageTransaction

export async function addTransaction({
  amount,
  description,
  date,
  type,
  category
}: {
  amount: number
  description?: string
  date: string
  type: 'credit' | 'debit'
  category?: string
}): Promise<Transaction> {
  const data = getFinancialData()
  
  // Find a default account if needed, or just use the first one
  const accountId = data.accounts.length > 0 ? data.accounts[0].id : "acc_1"
  
  const newTx: Transaction = {
    id: `tx_${Date.now()}`,
    accountId,
    amount: type === 'debit' ? -Math.abs(amount) : Math.abs(amount),
    description: description || "Manual Transaction",
    date,
    type,
    category: category || "General"
  }
  
  data.transactions.unshift(newTx) // Add to beginning
  saveFinancialData(data)
  
  return newTx
}

export async function fetchTransactions(filter: FilterType, customStartDate?: Date, customEndDate?: Date): Promise<Transaction[]> {
  const data = getFinancialData()
  let filtered = data.transactions

  if (customStartDate && customEndDate) {
    filtered = filtered.filter(tx => {
      const txDate = new Date(tx.date)
      return txDate >= customStartDate && txDate <= customEndDate
    })
  } else {
    let startDate = new Date()
    switch (filter) {
      case "12m":
        startDate = subMonths(new Date(), 12)
        break;
      case "30d":
        startDate = subDays(new Date(), 30)
        break;
      case "7d":
        startDate = subDays(new Date(), 7)
        break;
      case "24h":
        startDate = subHours(new Date(), 24)
        break;
    }
    filtered = filtered.filter(tx => new Date(tx.date) >= startDate)
  }

  // Sort by date descending
  return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function deleteTransaction(id: string): Promise<void> {
  const data = getFinancialData()
  data.transactions = data.transactions.filter(tx => tx.id !== id)
  saveFinancialData(data)
}

export async function updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction> {
  const data = getFinancialData()
  const index = data.transactions.findIndex(tx => tx.id === id)
  
  if (index === -1) {
    throw new Error("Transaction not found")
  }
  
  const updatedTx = { ...data.transactions[index], ...updates }
  
  // Ensure amount is negative for debit and positive for credit if type or amount changed
  if (updates.amount !== undefined || updates.type !== undefined) {
    const isDebit = updatedTx.type === 'debit'
    updatedTx.amount = isDebit ? -Math.abs(updatedTx.amount) : Math.abs(updatedTx.amount)
  }
  
  data.transactions[index] = updatedTx
  saveFinancialData(data)
  
  return updatedTx
}
