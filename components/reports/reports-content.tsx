"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChartIcon,
  Download,
  CalendarIcon,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Target,
  X,
} from "lucide-react"
import { useState, useEffect } from "react"
import { format, subDays, subMonths } from "date-fns"
import { formatCurrency } from "@/lib/currency"
import { getFinancialData } from "@/lib/storage"
import { motion } from "framer-motion"
import { DateRange } from "react-day-picker"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 250, damping: 25 } }
}

interface MetricCardProps {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative"
  icon: React.ReactNode
}

function MetricCard({ title, value, change, changeType, icon }: MetricCardProps) {
  return (
    <Card className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardContent className="p-4 sm:p-6 flex flex-col justify-between h-full">
        <div className="flex items-start justify-between space-y-0 pb-2">
          <p className="tracking-tight text-xs sm:text-sm font-medium text-muted-foreground">{title}</p>
          <div className="p-1.5 sm:p-2 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/10">
              {icon}
          </div>
        </div>
        <div className="text-lg sm:text-2xl font-bold text-foreground truncate mt-1 sm:mt-2">{value}</div>
        <div className="flex items-center mt-1 sm:mt-2">
          <div
            className={`flex items-center space-x-1 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-medium ${
              changeType === "positive"
                ? "bg-chart-4/10 text-chart-4 border border-chart-4/20"
                : "bg-chart-5/10 text-chart-5 border border-chart-5/20"
            }`}
          >
            {changeType === "positive" ? (
              <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
            ) : (
              <ArrowDownRight className="h-3 w-3 sm:h-4 sm:w-4" />
            )}
            <span>{change}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function IncomeExpenseChart({ data }: { data: any[] }) {
  return (
    <Card className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden min-w-0">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/10">
              <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg sm:text-xl font-bold text-foreground font-sans">
                Income vs Expenses
              </CardTitle>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Monthly comparison over time</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <ChartContainer
          config={{
            income: { label: "Income", color: "var(--color-chart-4)" },
            expenses: { label: "Expenses", color: "var(--color-chart-5)" },
          }}
          className="h-64 sm:h-80"
        >
            <BarChart data={data} margin={{ top: 20, right: 45, left: 35, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                axisLine={{ stroke: "var(--color-border)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                axisLine={{ stroke: "var(--color-border)" }}
                tickFormatter={(value) => formatCurrency(value / 1000) + "k"}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value: number) => [formatCurrency(value), ""]}
              />
              <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

function ExpenseCategoriesChart({ data }: { data: any[] }) {
  return (
    <Card className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden min-w-0">
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/10">
            <PieChartIcon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg sm:text-xl font-bold text-foreground font-sans">Expense Categories</CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">Spending breakdown by category</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="w-full lg:w-1/2">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={100} paddingAngle={2} dataKey="value">
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [formatCurrency(value), "Amount"]} 
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--color-foreground)' }}
                  labelStyle={{ color: 'var(--color-muted-foreground)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full lg:w-1/2 space-y-3">
            {data.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full" style={{ backgroundColor: category.color }} />
                  <span className="text-xs sm:text-sm font-medium text-foreground">{category.name}</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-foreground">
                  {formatCurrency(category.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function TopMerchantsTable({ data }: { data: any[] }) {
  return (
    <Card className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg sm:text-xl font-bold text-foreground font-sans">Top Merchants</CardTitle>
        <p className="text-xs sm:text-sm text-muted-foreground">Your most frequent spending destinations</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {data.map((merchant, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center border border-primary/10">
                  <span className="text-xs sm:text-sm font-semibold text-primary">{index + 1}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{merchant.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {merchant.transactions} transactions • {merchant.category}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{formatCurrency(merchant.amount)}</p>
                <p className="text-xs text-muted-foreground">this month</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function ReportsContent({ user, profile }: { user: any; profile: any }) {
  const [selectedPeriod, setSelectedPeriod] = useState("12m")
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [accountFilter, setAccountFilter] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)

  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [categoryData, setCategoryData] = useState<any[]>([])
  const [weeklySpendingData, setWeeklySpendingData] = useState<any[]>([])
  const [topMerchantsData, setTopMerchantsData] = useState<any[]>([])
  const [accounts, setAccounts] = useState<any[]>([])

  useEffect(() => {
    const data = getFinancialData()
    setAccounts(data.accounts)

    let filteredTransactions = data.transactions

    if (accountFilter !== "all") {
      filteredTransactions = filteredTransactions.filter((t: any) => t.accountId === accountFilter)
    }

    if (categoryFilter !== "all") {
      filteredTransactions = filteredTransactions.filter((t: any) => t.category === categoryFilter)
    }

    if (dateRange?.from) {
      filteredTransactions = filteredTransactions.filter((t: any) => {
        const txDate = new Date(t.date)
        const fromDate = new Date(dateRange.from!)
        fromDate.setHours(0,0,0,0)
        
        let toDate = new Date()
        if (dateRange.to) {
          toDate = new Date(dateRange.to)
        }
        toDate.setHours(23,59,59,999)
        
        return txDate >= fromDate && txDate <= toDate
      })
    } else {
      let startDate = new Date()
      switch (selectedPeriod) {
        case "12m":
          startDate = subMonths(new Date(), 12)
          break
        case "3m":
          startDate = subMonths(new Date(), 3)
          break
        case "30d":
          startDate = subDays(new Date(), 30)
          break
        case "7d":
          startDate = subDays(new Date(), 7)
          break
      }
      filteredTransactions = filteredTransactions.filter((t: any) => new Date(t.date) >= startDate)
    }

    const monthlyStats = generateMonthlyData(filteredTransactions, selectedPeriod, dateRange)
    setMonthlyData(monthlyStats)

    const categoryStats = generateCategoryData(filteredTransactions, data.budgetCategories)
    setCategoryData(categoryStats)

    const weeklyStats = generateWeeklyData(filteredTransactions, selectedPeriod, dateRange)
    setWeeklySpendingData(weeklyStats)

    const merchantStats = generateMerchantData(filteredTransactions)
    setTopMerchantsData(merchantStats)
  }, [selectedPeriod, categoryFilter, accountFilter, dateRange])

  const generateMonthlyData = (transactions: any[], period: string, dateRange: any) => {
    let isDaily = period === "7d" || period === "30d"
    if (dateRange?.from && dateRange?.to) {
      const diffTime = Math.abs(dateRange.to.getTime() - dateRange.from.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      isDaily = diffDays <= 31
    } else if (dateRange?.from) {
      isDaily = true
    }

    const buckets: { [key: string]: { income: number; expenses: number } } = {}
    
    const sortedTx = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    sortedTx.forEach(t => {
      const d = new Date(t.date)
      const label = isDaily ? format(d, "MMM dd") : format(d, "MMM yyyy")
      
      if (!buckets[label]) {
        buckets[label] = { income: 0, expenses: 0 }
      }
      if (t.type === "income" || t.type === "credit") buckets[label].income += t.amount
      if (t.type === "expense" || t.type === "debit") buckets[label].expenses += Math.abs(t.amount)
    })

    return Object.entries(buckets).map(([label, data]) => ({
      label,
      income: data.income,
      expenses: data.expenses,
      savings: data.income - data.expenses,
      investments: data.income * 0.15,
    }))
  }

  const generateCategoryData = (transactions: any[], budgets: any[]) => {
    const categoryTotals: { [key: string]: number } = {}
    const colors = [
      "var(--color-chart-1)",
      "var(--color-chart-2)",
      "var(--color-chart-3)",
      "var(--color-chart-4)",
      "var(--color-chart-5)",
      "var(--color-secondary)",
      "var(--color-muted-foreground)",
    ]

    transactions
      .filter((t) => t.type === "expense" || t.type === "debit")
      .forEach((t) => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount)
      })

    return Object.entries(categoryTotals).map(([name, value], index) => ({
      name,
      value,
      color: colors[index % colors.length],
    }))
  }

  const generateWeeklyData = (transactions: any[], period: string, dateRange: any) => {
    let isDaily = period === "7d" || period === "30d"
    if (dateRange?.from && dateRange?.to) {
      const diffTime = Math.abs(dateRange.to.getTime() - dateRange.from.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      isDaily = diffDays <= 31
    } else if (dateRange?.from) {
      isDaily = true
    }

    const buckets: { [key: string]: number } = {}
    const sortedTx = [...transactions]
      .filter(t => t.type === "expense" || t.type === "debit")
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    sortedTx.forEach(t => {
      const d = new Date(t.date)
      const label = isDaily ? format(d, "MMM dd") : format(d, "MMM yyyy")
      buckets[label] = (buckets[label] || 0) + Math.abs(t.amount)
    })

    return Object.entries(buckets).map(([label, amount]) => ({
      label,
      amount
    }))
  }

  const generateMerchantData = (transactions: any[]) => {
    const merchantTotals: { [key: string]: { amount: number; transactions: number; category: string } } = {}

    transactions
      .filter((t) => t.type === "expense" || t.type === "debit")
      .forEach((t) => {
        const merchant = t.description || "Unknown Merchant"
        if (!merchantTotals[merchant]) {
          merchantTotals[merchant] = { amount: 0, transactions: 0, category: t.category }
        }
        merchantTotals[merchant].amount += Math.abs(t.amount)
        merchantTotals[merchant].transactions += 1
      })

    return Object.entries(merchantTotals)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5)
  }

  const periods = [
    { label: "7 Days", value: "7d" },
    { label: "30 Days", value: "30d" },
    { label: "3 Months", value: "3m" },
    { label: "12 Months", value: "12m" },
  ]

  const categories = ["all", "Food", "Transportation", "Shopping", "Entertainment", "Healthcare", "Other"]

  const exportData = () => {
    const data = {
      monthlyData,
      categoryData,
      weeklySpendingData,
      topMerchantsData,
      filters: { period: selectedPeriod, category: categoryFilter, account: accountFilter, dateRange },
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `financial-report-${format(new Date(), "yyyy-MM-dd")}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const avgIncome = monthlyData.reduce((sum, m) => sum + m.income, 0) / Math.max(monthlyData.length, 1)
  const avgExpenses = monthlyData.reduce((sum, m) => sum + m.expenses, 0) / Math.max(monthlyData.length, 1)
  const savingsRate = avgIncome > 0 ? ((avgIncome - avgExpenses) / avgIncome) * 100 : 0
  const netWorthGrowth = monthlyData.reduce((sum, m) => sum + m.savings, 0)

  return (
    <motion.div className="space-y-8 sm:space-y-12" variants={containerVariants} initial="hidden" animate="visible">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {periods.map((period) => (
            <Button
              key={period.value}
              variant={selectedPeriod === period.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod(period.value)}
              className={
                selectedPeriod === period.value
                  ? "bg-primary text-primary-foreground text-xs sm:text-sm"
                  : "border-border hover:bg-muted bg-transparent text-xs sm:text-sm"
              }
            >
              {period.label}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="border-border hover:bg-muted bg-transparent text-xs sm:text-sm"
              >
                <CalendarIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Custom Range
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar mode="range" selected={dateRange} onSelect={setDateRange} numberOfMonths={1} />
            </PopoverContent>
          </Popover>

          <Dialog open={showFilters} onOpenChange={setShowFilters}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="border-border hover:bg-muted bg-transparent text-xs sm:text-sm"
              >
                <Filter className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Filters
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Filter Reports</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category === "all" ? "All Categories" : category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="account">Account</Label>
                  <Select value={accountFilter} onValueChange={setAccountFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select account" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Accounts</SelectItem>
                      {accounts.map((account) => (
                        <SelectItem key={account.id} value={account.id}>
                          {account.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCategoryFilter("all")
                      setAccountFilter("all")
                      setDateRange(undefined)
                    }}
                  >
                    Clear All
                  </Button>
                  <Button onClick={() => setShowFilters(false)}>Apply</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            onClick={exportData}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm"
          >
            <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Export
          </Button>
        </div>
      </div>

      {(categoryFilter !== "all" || accountFilter !== "all" || dateRange?.from) && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {categoryFilter !== "all" && (
            <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
              <span>Category: {categoryFilter}</span>
              <button onClick={() => setCategoryFilter("all")}>
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          {accountFilter !== "all" && (
            <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
              <span>Account: {accounts.find((a) => a.id === accountFilter)?.name || accountFilter}</span>
              <button onClick={() => setAccountFilter("all")}>
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          {dateRange?.from && (
            <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
              <span>
                {format(dateRange.from, "MMM dd")} - {dateRange.to ? format(dateRange.to, "MMM dd") : "Present"}
              </span>
              <button onClick={() => setDateRange(undefined)}>
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      )}

      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        <MetricCard
          title="Average Monthly Income"
          value={formatCurrency(avgIncome)}
          change="+5.2%"
          changeType="positive"
          icon={<TrendingUp className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />}
        />
        <MetricCard
          title="Average Monthly Expenses"
          value={formatCurrency(avgExpenses)}
          change="+2.1%"
          changeType="negative"
          icon={<TrendingDown className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />}
        />
        <MetricCard
          title="Monthly Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          change="+3.4%"
          changeType="positive"
          icon={<Target className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />}
        />
        <MetricCard
          title="Net Worth Growth"
          value={formatCurrency(netWorthGrowth)}
          change="+8.7%"
          changeType="positive"
          icon={<DollarSign className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />}
        />
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 overflow-hidden min-w-0">
        <IncomeExpenseChart data={monthlyData} />
        <ExpenseCategoriesChart data={categoryData} />
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 overflow-hidden min-w-0">
        <TopMerchantsTable data={topMerchantsData} />
        <Card className="border-0 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden min-w-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-foreground font-sans">
              Spending Trend
            </CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground">Spending pattern over time</p>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklySpendingData} margin={{ top: 20, right: 45, left: 35, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={{ stroke: "var(--color-border)" }}
                />
                <YAxis
                  width={70}
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={{ stroke: "var(--color-border)" }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip 
                  formatter={(value: number) => [formatCurrency(value), "Amount"]} 
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--color-foreground)' }}
                  labelStyle={{ color: 'var(--color-muted-foreground)' }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="var(--color-primary)"
                  strokeWidth={3}
                  dot={{ fill: "var(--color-primary)", strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, stroke: "var(--color-primary)", strokeWidth: 2, fill: "var(--color-background)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
