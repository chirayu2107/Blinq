"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { useAuth } from "@/components/auth/auth-provider"

export default function CallToAction() {
  const { isAuthenticated } = useAuth()

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Mega CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="relative rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-md p-12 md:p-20 text-center shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] dark:shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/[0.02] via-transparent to-black/[0.02] dark:from-primary/10 dark:via-transparent dark:to-secondary/10 pointer-events-none" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter text-foreground">Ready to master your wealth?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto tracking-tight">
            Join thousands of individuals taking control of their financial future. No hidden complexity, just beautiful precision.
          </p>
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-primary dark:text-primary-foreground shadow-lg shadow-black/10 dark:shadow-primary/25 dark:hover:shadow-primary/40 transition-all duration-300 hover:scale-105 active:scale-95">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <Link href="/auth/sign-up">
              <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-primary dark:text-primary-foreground shadow-lg shadow-black/10 dark:shadow-primary/25 dark:hover:shadow-primary/40 transition-all duration-300 hover:scale-105 active:scale-95">
                Start for free today
              </Button>
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  )
}
