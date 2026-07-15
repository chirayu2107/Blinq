"use client"

import OverviewChart from "./overview-chart"
import SpendingCategories from "./spending-categories"
import RecentTransactions from "./recent-transactions"
import SavingsGoals from "./savings-goals"
import { getKpiStats } from "@/lib/dummy-data"
import { formatCurrency } from "@/lib/currency"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 250, damping: 25 } }
}

export default function DashboardContent() {
  const { activeFilter, transactions, dateRange } = useDashboard()
  const stats = getKpiStats(activeFilter, transactions, dateRange)

  return (
    <motion.div className="flex-1 space-y-8" variants={containerVariants} initial="hidden" animate="visible">
      {/* KPI Stats Row */}
      <motion.div variants={itemVariants} className="grid gap-6 grid-cols-2 xl:grid-cols-4 mb-8">
        <div className="rounded-[24px] border-0 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-apple-soft transition-transform hover:scale-[1.02] duration-300">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Total Balance</h3>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div className="text-lg sm:text-2xl font-bold truncate" title={formatCurrency(stats.totalBalance)}>
            {formatCurrency(stats.totalBalance)}
          </div>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 truncate">+20.1% from last period</p>
        </div>
        <div className="rounded-[24px] border-0 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-apple-soft transition-transform hover:scale-[1.02] duration-300">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Income</h3>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-green-500 truncate" title={formatCurrency(stats.monthlyIncome)}>
            {formatCurrency(stats.monthlyIncome)}
          </div>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 truncate">+4% from last period</p>
        </div>
        <div className="rounded-[24px] border-0 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-apple-soft transition-transform hover:scale-[1.02] duration-300">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">Expenses</h3>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>
          </div>
          <div className="text-lg sm:text-2xl font-bold text-destructive truncate" title={formatCurrency(stats.monthlyExpenses)}>
            {formatCurrency(stats.monthlyExpenses)}
          </div>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 truncate">-2% from last period</p>
        </div>
        <div className="rounded-[24px] border-0 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-apple-soft overflow-hidden transition-transform hover:scale-[1.02] duration-300">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground truncate">Savings Rate</h3>
            <svg className="h-4 w-4 text-muted-foreground shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          </div>
          <div className="text-lg sm:text-2xl font-bold truncate">{stats.savingsRate.toFixed(1)}%</div>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 truncate">+1.2% from last period</p>
        </div>
      </motion.div>

      {/* Main Charts & Widgets */}
      <motion.div variants={itemVariants} className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-7">
        <OverviewChart />
        <SpendingCategories />
        <SavingsGoals />
        <RecentTransactions />
      </motion.div>
    </motion.div>
  )
}
