"use client"

import type React from "react"
import { Eye, EyeOff } from "lucide-react"

import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function SignUpPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { signup, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Signup form submitted with:", { fullName, email, password: "***" })
    setIsLoading(true)
    setError(null)

    if (password.length < 8) {
      console.log("[v0] Password too short")
      setError("Password must be at least 8 characters long")
      setIsLoading(false)
      return
    }

    try {
      const result = await signup(fullName, email, password)
      console.log("[v0] Signup result:", result)
      if (result.success) {
        console.log("[v0] Redirecting to dashboard")
        router.push("/dashboard")
      } else {
        console.log("[v0] Signup failed:", result.error)
        setError(result.error || "Signup failed")
      }
    } catch (error: unknown) {
      console.log("[v0] Signup exception:", error)
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Left side - Banner */}
      <div className="hidden lg:flex flex-1 relative flex-col justify-end overflow-hidden p-16">
        
        {/* Background Image & Overlays */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://www.shutterstock.com/image-photo/man-writing-monthly-budget-plan-260nw-1154608681.jpg")' }}
        />
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-0"></div>
        
        <div className="relative z-10 w-full max-w-xl">
          <h2 className="text-[40px] leading-[1.1] font-bold text-white mb-6 tracking-tight">
            Start turning your finances into wealth.
          </h2>
          <p className="text-[17px] text-white/80 max-w-md leading-relaxed">
            Create a free account and get full access to intelligent insights, automated tracking, and personalized financial goals.
          </p>
        </div>
      </div>

      {/* Right side - Sign Up Form */}
      <div className="flex-1 lg:flex-none lg:w-[520px] xl:w-[600px] flex flex-col bg-[#f8f9fa] dark:bg-black items-center justify-center p-4 sm:p-8 relative border-l border-border/50 dark:border-white/10 z-10 overflow-y-auto">
        
        {/* Top Logo */}
        <div className="w-full max-w-[420px] flex items-center mb-6 lg:absolute lg:top-8 lg:left-8 shrink-0">
          <Link href="/" className="font-bold text-2xl tracking-tighter text-zinc-900 dark:text-white hover:opacity-80 transition-opacity">
            Blinq.
          </Link>
        </div>

        <div className="w-full max-w-[420px] bg-white dark:bg-zinc-950 rounded-[32px] p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none dark:border dark:border-white/10 my-auto shrink-0">
          <div className="mb-8">
            <h1 className="text-[32px] font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">Sign up</h1>
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Create your financial dashboard account.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-6">
            <div className="space-y-2.5">
              <Label htmlFor="name" className="text-xs font-semibold text-zinc-500 uppercase tracking-widest dark:text-zinc-400">
                Name
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="h-12 bg-[#f8f9fa] dark:bg-zinc-900 border-0 focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-xl px-4 text-[15px]"
              />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="email" className="text-xs font-semibold text-zinc-500 uppercase tracking-widest dark:text-zinc-400">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-[#f8f9fa] dark:bg-zinc-900 border-0 focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-xl px-4 text-[15px]"
              />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="password" className="text-xs font-semibold text-zinc-500 uppercase tracking-widest dark:text-zinc-400">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 bg-[#f8f9fa] dark:bg-zinc-900 border-0 focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white rounded-xl px-4 text-[15px] pr-12"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-[13px] text-zinc-500 dark:text-zinc-400">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                <span>Must be at least 8 characters.</span>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-500 bg-red-50 dark:bg-red-950/50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <div className="space-y-3 pt-2">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-black dark:hover:bg-zinc-200 rounded-xl text-[15px] font-semibold transition-all shadow-none"
              >
                {isLoading ? "Creating account..." : "Get started"}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 bg-[#f8f9fa] hover:bg-[#f1f3f5] border-0 text-zinc-900 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-white rounded-xl text-[15px] font-medium transition-all shadow-none"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign up with Google
              </Button>
            </div>
          </form>

          <p className="mt-8 text-center text-[15px] text-zinc-500 dark:text-zinc-400">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-zinc-900 dark:text-white font-semibold hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
