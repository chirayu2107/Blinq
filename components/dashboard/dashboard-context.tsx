"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { DateRange } from "react-day-picker"
import { fetchTransactions, Transaction } from "@/lib/api/transactions"

export type FilterType = "12m" | "30d" | "7d" | "24h"

interface DashboardContextType {
  activeFilter: FilterType
  setActiveFilter: (filter: FilterType) => void
  dateRange: DateRange | undefined
  setDateRange: (range: DateRange | undefined) => void
  transactions: Transaction[]
  isLoading: boolean
  refreshData: () => Promise<void>
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("30d")
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const refreshData = useCallback(async () => {
    setIsLoading(true)
    try {
      const data = await fetchTransactions(activeFilter, dateRange?.from, dateRange?.to)
      setTransactions(data)
    } catch (error) {
      console.error("Failed to fetch transactions:", error)
    } finally {
      setIsLoading(false)
    }
  }, [activeFilter, dateRange])

  useEffect(() => {
    refreshData()
  }, [refreshData])

  return (
    <DashboardContext.Provider
      value={{
        activeFilter,
        setActiveFilter,
        dateRange,
        setDateRange,
        transactions,
        isLoading,
        refreshData
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error("useDashboard must be used within a DashboardProvider")
  }
  return context
}
