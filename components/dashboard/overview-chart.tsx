"use client"

import { useMemo } from "react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { getChartData } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { useCurrency } from "@/lib/currency"

export default function OverviewChart() {
  const { activeFilter, dateRange, transactions } = useDashboard()
  const { symbol } = useCurrency()

  // Memoize data so it doesn't flicker on re-renders, updates when filter changes
  const data = useMemo(() => {
    return getChartData(activeFilter, transactions, dateRange)
  }, [activeFilter, dateRange, transactions])

  const periodLabel = activeFilter === "12m" ? "12 months" : activeFilter === "30d" ? "30 days" : activeFilter === "7d" ? "7 days" : "24 hours"
  const dateStr = dateRange?.from ? "the selected dates" : `the last ${periodLabel}`

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-4 order-1 border-0 bg-card/50 backdrop-blur-md">
      <CardHeader>
        <CardTitle>Cash Flow Overview</CardTitle>
        <CardDescription>Your income vs expenses over {dateStr}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                stroke="#888888" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                minTickGap={30}
              />
              <YAxis 
                stroke="#888888" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `${symbol}${value}`} 
              />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" opacity={0.2} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                itemStyle={{ color: 'var(--color-foreground)' }}
                labelStyle={{ color: 'var(--color-muted-foreground)' }}
                formatter={(value: number) => [`${symbol}${Number.isInteger(value) ? value : value.toFixed(2)}`, undefined]}
              />
              <Area 
                type="monotone" 
                dataKey="income" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorIncome)" 
                strokeWidth={3}
              />
              <Area 
                type="monotone" 
                dataKey="expenses" 
                stroke="#ef4444" 
                fillOpacity={1} 
                fill="url(#colorExpense)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
