"use client"

import { useMemo } from "react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { getSpendingCategories } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { useCurrency } from "@/lib/currency"

export default function SpendingCategories() {
  const { activeFilter, dateRange, transactions } = useDashboard()
  const { symbol } = useCurrency()
  const data = useMemo(() => getSpendingCategories(activeFilter, transactions, dateRange), [activeFilter, dateRange, transactions])

  const periodLabel = activeFilter === "12m" ? "12 months" : activeFilter === "30d" ? "30 days" : activeFilter === "7d" ? "7 days" : "24 hours"
  const dateStr = dateRange?.from ? "the selected dates" : `the last ${periodLabel}`

  return (
    <Card className="col-span-1 md:col-span-1 lg:col-span-1 xl:col-span-3 order-2 border-0 bg-card/50 backdrop-blur-md flex flex-col">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>Your top expenses for {dateStr}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-center">
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} stroke="var(--card)" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                itemStyle={{ color: 'var(--color-foreground)' }}
                labelStyle={{ color: 'var(--color-muted-foreground)' }}
                formatter={(value: number) => [`${symbol}${Number.isInteger(value) ? value : value.toFixed(2)}`, undefined]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {data.slice(0, 4).map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.fill }} />
              <div className="flex flex-col">
                <span className="text-sm font-medium block">{entry.name}</span>
                <span className="text-xs text-muted-foreground">{symbol}{Number.isInteger(entry.value) ? entry.value : entry.value.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
