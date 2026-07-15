"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Download, Filter, Sparkles, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { useDashboard, FilterType } from "@/components/dashboard/dashboard-context"
import { useToast } from "@/components/ui/use-toast"
import { format } from "date-fns"
import { useState } from "react"
import { AddTransactionDialog } from "@/components/dashboard/add-transaction-dialog"

interface DashboardHeaderProps {
  user: any
  profile: any
}

const timeFilters: { label: string; value: FilterType }[] = [
  { label: "12 months", value: "12m" },
  { label: "30 days", value: "30d" },
  { label: "7 days", value: "7d" },
  { label: "24 hours", value: "24h" },
]

const exportOptions = [
  { label: "Export as PDF", value: "pdf" },
  { label: "Export as CSV", value: "csv" },
  { label: "Export as Excel", value: "excel" },
]

export default function DashboardHeader({ user, profile }: DashboardHeaderProps) {
  const { activeFilter, setActiveFilter, dateRange, setDateRange, refreshData } = useDashboard()
  const { toast } = useToast()
  
  // Mock filter states
  const [showChecking, setShowChecking] = useState(true)
  const [showSavings, setShowSavings] = useState(true)
  const [showCredit, setShowCredit] = useState(true)

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "User"

  const handleExport = (format: string) => {
    toast({
      title: "Export Successful",
      description: `Your data has been exported as ${format.toUpperCase()}.`,
    })
  }

  const handleFilterChange = (filterValue: FilterType) => {
    setActiveFilter(filterValue)
    // Clear custom date range when a quick filter is selected
    setDateRange(undefined)
  }

  return (
    <div className="mb-8 p-6 sm:p-8 rounded-[32px] backdrop-blur-xl bg-background/60 shadow-apple-soft">
      <div className="flex flex-col gap-4 sm:gap-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-4">
          <div className="min-w-0 flex items-center justify-between sm:block pr-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-sans mb-2">
                Welcome back, {displayName}
              </h1>
              <p className="text-muted-foreground text-sm sm:text-lg">
                Track your financial wellness and manage your money effectively.
              </p>
            </div>
            {/* Mobile Add Transaction button (only shows on very small screens if we wanted, but we'll put it in the main row) */}
          </div>

          <div className="flex flex-row items-center gap-2 sm:gap-3 overflow-x-auto pb-2 -mb-2 w-full sm:w-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <AddTransactionDialog onTransactionAdded={refreshData} />
            
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`shrink-0 border-border transition-colors text-xs sm:text-sm ${
                    dateRange?.from ? "bg-primary/10 border-primary" : "bg-transparent hover:bg-muted hover:border-primary/50"
                  }`}
                >
                  <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "LLL dd, y")} - {format(dateRange.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(dateRange.from, "LLL dd, y")
                      )
                    ) : (
                      "Select dates"
                    )}
                  </span>
                  <span className="sm:hidden">Dates</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <CalendarComponent
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange?.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={1}
                />
                {dateRange && (
                  <div className="p-3 border-t border-border">
                    <Button 
                      variant="ghost" 
                      className="w-full text-sm h-8" 
                      onClick={() => setDateRange(undefined)}
                    >
                      Clear dates
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0 border-border hover:bg-muted hover:border-primary/50 transition-colors bg-transparent text-xs sm:text-sm"
                >
                  <Filter className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Filters</span>
                  <span className="sm:hidden">Filter</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Account Types</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={showChecking}
                  onCheckedChange={setShowChecking}
                >
                  Checking Accounts
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={showSavings}
                  onCheckedChange={setShowSavings}
                >
                  Savings Accounts
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={showCredit}
                  onCheckedChange={setShowCredit}
                >
                  Credit Cards
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0 border-border hover:bg-muted hover:border-primary/50 transition-colors bg-transparent text-xs sm:text-sm"
                >
                  <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Export</span>
                  <span className="sm:hidden">Export</span>
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {exportOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => handleExport(option.value)}
                    className="cursor-pointer"
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </div>

        <div className="flex flex-row items-center gap-2 sm:gap-4 overflow-x-auto pb-2 -mb-2 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {timeFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={activeFilter === filter.value && !dateRange ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterChange(filter.value)}
              className={`shrink-0 transition-all duration-200 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 ${
                activeFilter === filter.value && !dateRange
                  ? "bg-primary text-primary-foreground border-primary shadow-md hover:shadow-lg"
                  : "border-border hover:bg-muted hover:border-primary/50 bg-transparent"
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
