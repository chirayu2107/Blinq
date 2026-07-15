"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Filter, X, ArrowUpRight, ArrowDownRight, ShoppingBag, Coffee, Car, Film, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { DateRange } from "react-day-picker"
import { formatCurrency } from "@/lib/currency"
import { getFinancialData, type Transaction } from "@/lib/storage"
import { deleteTransaction } from "@/lib/api/transactions"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { EditTransactionDialog } from "@/components/transactions/edit-transaction-dialog"

function TransactionRow({ transaction, onUpdate }: { transaction: Transaction, onUpdate: () => void }) {
  const [showEdit, setShowEdit] = useState(false)

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      await deleteTransaction(transaction.id)
      onUpdate()
    }
  }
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
    <div className="flex items-center justify-between py-4 border-b border-border/30 last:border-0 hover:bg-white/5 transition-colors px-2 rounded-lg">
      <div className="flex items-center space-x-4 min-w-0 flex-1">
        <div className="p-2 bg-secondary/30 rounded-full border border-border/50 flex-shrink-0">
          {getIcon(transaction.category || "")}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground text-sm sm:text-base truncate">{transaction.description}</p>
          <p className="text-xs sm:text-sm text-muted-foreground truncate">{transaction.category}</p>
        </div>
      </div>
      <div className="text-right flex-shrink-0 mr-2 sm:mr-4">
        <p className={`font-semibold text-sm sm:text-base ${transaction.amount < 0 ? '' : 'text-chart-4'}`}>
          {transaction.amount < 0 ? '-' : '+'}{formatCurrency(Math.abs(transaction.amount))}
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground">{new Date(transaction.date).toLocaleDateString()}</p>
      </div>
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setShowEdit(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <EditTransactionDialog 
        transaction={transaction}
        open={showEdit}
        onOpenChange={setShowEdit}
        onTransactionUpdated={onUpdate}
      />
    </div>
  )
}

export default function TransactionsContent() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [categories, setCategories] = useState<string[]>([])
  const [showDatePicker, setShowDatePicker] = useState(false)

  const loadData = () => {
    const data = getFinancialData()
    // Sort transactions by date descending
    const sorted = [...data.transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    setTransactions(sorted)
    
    // Extract unique categories
    const uniqueCategories = Array.from(new Set(data.transactions.map(t => t.category)))
    setCategories(uniqueCategories.filter(Boolean).sort())
  }

  useEffect(() => {
    loadData()
  }, [])


  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      // Category match
      if (categoryFilter !== "all" && t.category !== categoryFilter) return false

      // Date match
      if (dateRange?.from) {
        const txDate = new Date(t.date)
        const fromDate = new Date(dateRange.from!)
        fromDate.setHours(0,0,0,0)
        
        let toDate = new Date()
        if (dateRange.to) {
          toDate = new Date(dateRange.to)
        }
        toDate.setHours(23,59,59,999)
        
        if (txDate < fromDate || txDate > toDate) return false
      }

      return true
    })
  }, [transactions, categoryFilter, dateRange])

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <Card className="border-0 bg-card/50 backdrop-blur-sm">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`border-border hover:bg-muted bg-transparent ${dateRange?.from ? 'bg-primary/10 border-primary/30 text-primary' : ''}`}
                  >
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "LLL dd")} - {format(dateRange.to, "LLL dd")}
                        </>
                      ) : (
                        format(dateRange.from, "LLL dd")
                      )
                    ) : (
                      <span>Custom Range</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="range" selected={dateRange} onSelect={setDateRange} numberOfMonths={1} />
                </PopoverContent>
              </Popover>

              {(categoryFilter !== "all" || dateRange?.from) && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => {
                    setCategoryFilter("all")
                    setDateRange(undefined)
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4 mr-1" />
                  Clear Filters
                </Button>
              )}
            </div>
            
            <div className="text-sm text-muted-foreground">
              Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction List */}
      <Card className="border-0 bg-card/50 backdrop-blur-sm">
        <CardContent className="p-4 sm:p-6">
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No transactions found matching your filters.
            </div>
          ) : (
            <div className="space-y-0">
              {filteredTransactions.map((tx) => (
                <TransactionRow key={tx.id} transaction={tx} onUpdate={loadData} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
