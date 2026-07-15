"use client"

import { useMemo } from "react"
import { formatCurrency } from "@/lib/currency"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { ShoppingBag, Coffee, Car, Film, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function RecentTransactions() {
  const { transactions, activeFilter, dateRange } = useDashboard()
  // Since we already fetched the real transactions, we can just use them directly
  const data = transactions.slice(0, 5) // Show top 5 recent

  const periodLabel = activeFilter === "12m" ? "12 months" : activeFilter === "30d" ? "30 days" : activeFilter === "7d" ? "7 days" : "24 hours"
  const dateStr = dateRange?.from ? "the selected dates" : `the last ${periodLabel}`

  const getIcon = (category: string) => {
    switch (category) {
      case "Groceries":
      case "Shopping": return <ShoppingBag className="w-4 h-4 text-primary" />
      case "Food & Dining": return <Coffee className="w-4 h-4 text-amber-500" />
      case "Transportation": return <Car className="w-4 h-4 text-cyan-500" />
      case "Entertainment": return <Film className="w-4 h-4 text-purple-500" />
      case "Income": return <ArrowDownRight className="w-4 h-4 text-green-500" />
      default: return <ArrowUpRight className="w-4 h-4 text-destructive" />
    }
  }

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-4 order-4 xl:order-3 border-0 bg-card/50 backdrop-blur-md">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>You have {data.length} transactions in {dateStr}</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="border-border hover:bg-muted bg-transparent" asChild>
            <Link href="/transactions">
              View All
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-0">
          {data.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0 hover:bg-white/5 transition-colors px-2 rounded-lg">
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                <div className="p-2 bg-secondary/30 rounded-full border border-border/50 flex-shrink-0">
                  {getIcon(transaction.category || "")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground text-sm sm:text-base truncate">{transaction.description}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{transaction.category}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={`font-semibold text-sm sm:text-base ${transaction.amount < 0 ? '' : 'text-chart-4'}`}>
                  {transaction.amount < 0 ? '-' : '+'}{formatCurrency(Math.abs(transaction.amount))}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">{new Date(transaction.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
