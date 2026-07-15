import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function GuidesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Financial Guides</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Comprehensive guides to help you master your money and build long-term wealth.
        </p>
        
        <div className="space-y-8">
          <article className="p-6 rounded-2xl border border-white/10 bg-card/50 hover:bg-card transition-colors cursor-pointer">
            <h3 className="text-2xl font-bold mb-3">The Ultimate Guide to Budgeting</h3>
            <p className="text-muted-foreground mb-4">
              Everything you need to know about creating a budget that actually works, sticking to it, and achieving your financial goals.
            </p>
            <div className="text-sm text-primary font-medium">Read Guide →</div>
          </article>
          
          <article className="p-6 rounded-2xl border border-white/10 bg-card/50 hover:bg-card transition-colors cursor-pointer">
            <h3 className="text-2xl font-bold mb-3">Debt Payoff Strategies</h3>
            <p className="text-muted-foreground mb-4">
              Avalanche vs. Snowball method: which one is right for you? Learn the math and psychology behind getting out of debt.
            </p>
            <div className="text-sm text-primary font-medium">Read Guide →</div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  )
}
