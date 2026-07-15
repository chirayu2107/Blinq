"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LayoutDashboard, CreditCard, PiggyBank, FileText, Settings, Search, Menu, X, LogOut, Zap } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Accounts", href: "/accounts", icon: CreditCard },
  { name: "Transactions", href: "/transactions", icon: Search },
  { name: "Budget", href: "/budget", icon: PiggyBank },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
]

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAuth()

  const handleSignOut = async () => {
    await logout()
    localStorage.clear()
    router.push("/auth/login")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 flex w-72 flex-col bg-background/80 backdrop-blur-3xl shadow-apple-glass border-0">
            <div className="flex h-16 items-center justify-between px-6 border-0">
              <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
                <span className="text-2xl font-bold text-sidebar-foreground tracking-tighter font-sans">Blinq.</span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
                className="hover:bg-sidebar-accent/10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                        : "text-sidebar-foreground hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
            <div className="border-0 p-4">
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4 mr-3" />
                Sign out
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-[280px] lg:flex-col lg:p-6 lg:pb-6">
        <div className="flex flex-col flex-grow bg-background/60 backdrop-blur-3xl rounded-[32px] shadow-apple-soft border-0 overflow-hidden">
          <div className="flex h-20 items-center px-8 border-0">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <span className="text-2xl font-bold text-sidebar-foreground tracking-tighter font-sans">Blinq.</span>
            </Link>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="px-6 py-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="global-search"
                  name="search"
                  autoComplete="off"
                  placeholder="Search..."
                  className="pl-10 bg-input border-border focus:ring-2 focus:ring-primary/20 focus:border-primary rounded-xl"
                />
              </div>
            </div>

            <nav className="flex-1 px-4 space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                        : "text-sidebar-foreground hover:bg-black/5 dark:hover:bg-white/10 hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="border-0 p-6">
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4 mr-3" />
                Sign out
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-[280px]">
        <div className="sticky top-0 z-40 lg:hidden">
          <div className="flex h-16 items-center gap-x-4 border-0 bg-background/80 backdrop-blur-xl px-4 shadow-sm">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)} className="hover:bg-primary/10">
              <Menu className="h-5 w-5" />
            </Button>
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <span className="font-bold text-xl tracking-tighter text-foreground font-sans">Blinq.</span>
            </Link>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="px-4 py-8 lg:px-12 lg:py-12 max-w-[1400px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  )
}
