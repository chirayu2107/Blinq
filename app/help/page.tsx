import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function HelpPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Help Center</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Find answers, troubleshooting steps, and tutorials for using Blinq.
        </p>
        
        <div className="space-y-8">
          <section className="p-6 rounded-2xl border border-white/10 bg-card/50">
            <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">How to connect your first bank account</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Setting up your monthly budget</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Understanding your net worth graph</li>
            </ul>
          </section>
          
          <section className="p-6 rounded-2xl border border-white/10 bg-card/50">
            <h2 className="text-2xl font-bold mb-4">Troubleshooting</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">Bank connection keeps failing or disconnecting</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Transactions are assigned to the wrong category</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Missing historical data</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
