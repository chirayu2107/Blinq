import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">The Blinq Blog</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Insights, updates, and thoughts on mastering your personal finances.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="p-6 rounded-2xl border border-white/10 bg-card/50 hover:bg-card transition-colors cursor-pointer">
            <div className="text-sm text-primary mb-3">Product Updates</div>
            <h3 className="text-2xl font-bold mb-3">Introducing AI Spending Categorization</h3>
            <p className="text-muted-foreground mb-4 line-clamp-3">
              Today we're thrilled to announce our new machine learning model that accurately categorizes 99% of your transactions completely automatically.
            </p>
            <div className="text-sm text-muted-foreground">May 12, 2026 • 3 min read</div>
          </article>
          
          <article className="p-6 rounded-2xl border border-white/10 bg-card/50 hover:bg-card transition-colors cursor-pointer">
            <div className="text-sm text-primary mb-3">Personal Finance</div>
            <h3 className="text-2xl font-bold mb-3">The 50/30/20 Rule Explained</h3>
            <p className="text-muted-foreground mb-4 line-clamp-3">
              Budgeting doesn't have to be complicated. Learn how allocating your income into needs, wants, and savings can transform your financial life.
            </p>
            <div className="text-sm text-muted-foreground">April 28, 2026 • 5 min read</div>
          </article>
          
          <article className="p-6 rounded-2xl border border-white/10 bg-card/50 hover:bg-card transition-colors cursor-pointer">
            <div className="text-sm text-primary mb-3">Investing</div>
            <h3 className="text-2xl font-bold mb-3">Why We Love Index Funds</h3>
            <p className="text-muted-foreground mb-4 line-clamp-3">
              Stock picking is exciting, but slow and steady wins the race. Here is why the core of your portfolio should probably be low-cost index funds.
            </p>
            <div className="text-sm text-muted-foreground">April 15, 2026 • 7 min read</div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  )
}
