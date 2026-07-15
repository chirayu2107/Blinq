"use client"

import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    title: "Connect Your Accounts",
    description: "Securely link your bank accounts, credit cards, and investments in seconds using our bank-grade encryption.",
    number: "01"
  },
  {
    title: "Analyze & Categorize",
    description: "Our AI automatically categorizes your transactions and identifies spending patterns you might have missed.",
    number: "02"
  },
  {
    title: "Grow Your Wealth",
    description: "Set custom budgets, track your net worth, and receive proactive alerts to keep your financial goals on track.",
    number: "03"
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">How Blinq Works</h2>
          <p className="text-muted-foreground text-lg">
            Get up and running in less than 5 minutes. No complex setup, just instant financial clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-8 rounded-2xl border border-white/10 bg-card/50 hover:bg-card transition-colors duration-300">
              <div className="text-5xl font-black text-primary/20 mb-6 font-mono">{step.number}</div>
              <h3 className="text-xl font-bold mb-3 flex items-center">
                <CheckCircle2 className="w-5 h-5 text-primary mr-2" />
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
