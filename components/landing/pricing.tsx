"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Basic",
    price: "Free",
    description: "Perfect for individuals just getting started with budgeting.",
    features: [
      "Connect up to 2 bank accounts",
      "Basic automated categorization",
      "Monthly overview reports",
      "Email support"
    ],
    buttonText: "Get Started",
    popular: false
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "Advanced tools for serious financial management.",
    features: [
      "Unlimited bank connections",
      "Custom categories & rules",
      "Predictive AI insights",
      "Export to CSV/PDF",
      "Priority 24/7 support"
    ],
    buttonText: "Start Free Trial",
    popular: true
  }
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background relative border-t border-white/5">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, transparent pricing</h2>
          <p className="text-muted-foreground text-lg">
            No hidden fees. No surprise charges. Choose the plan that fits your financial journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-primary shadow-2xl shadow-primary/20 bg-card/80' : 'border-white/10 bg-card/40'} flex flex-col`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground min-h-[48px]">{plan.description}</p>
              </div>
              
              <div className="mb-8 flex items-baseline">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground ml-2">{plan.period}</span>}
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-sm">
                    <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.popular ? 'default' : 'outline'} 
                className="w-full h-12 rounded-xl text-base font-semibold"
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
