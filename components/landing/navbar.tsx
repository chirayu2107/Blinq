"use client"

import Link from "next/link"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

export default function Navbar() {
  const { isAuthenticated } = useAuth()

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/50 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center transition-transform hover:scale-105">
          <span className="font-bold text-2xl tracking-tighter">Blinq.</span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex space-x-8 text-sm font-medium text-muted-foreground">
            <Link href="/features" className="hover:text-foreground transition-colors truncate max-w-[200px]">Features</Link>
            <Link href="/how-it-works" className="hover:text-foreground transition-colors truncate max-w-[150px]">How it works</Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors truncate max-w-[200px]">Pricing</Link>
          </div>

          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button variant="default" className="rounded-full px-6 shadow-lg shadow-primary/25">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/auth/login" className="hidden sm:block">
                <Button variant="ghost" className="rounded-full">Log in</Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button variant="default" className="rounded-full px-6 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
