import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">About Blinq</h1>
        <p className="text-xl text-muted-foreground mb-12">
          We are on a mission to bring clarity and control back to your financial life.
        </p>
        
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Blinq was born out of frustration. Our founders realized that despite having dozens of banking and investment apps, they still had no idea what their actual net worth was or where their money was going each month. We built Blinq to be the single source of truth for your finances.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">Our Values</h2>
            <ul className="list-disc pl-6 space-y-4 text-muted-foreground">
              <li><strong>Transparency:</strong> No hidden fees, no selling your data behind your back.</li>
              <li><strong>Simplicity:</strong> Personal finance is complex enough. Our tools shouldn't be.</li>
              <li><strong>Security first:</strong> We treat your data as if it were our own.</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
