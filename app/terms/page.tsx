import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Terms of Service</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Last updated: July 13, 2026
        </p>
        
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <p>
            Please read these Terms of Service carefully before using the Blinq application operated by Blinq Finance Inc.
          </p>
          
          <h2 className="text-2xl font-semibold text-foreground">1. Acceptance of Terms</h2>
          <p>
            By accessing or using our service, you agree to be bound by these terms. If you disagree with any part of the terms, you may not access the service.
          </p>
          
          <h2 className="text-2xl font-semibold text-foreground">2. Use of Service</h2>
          <p>
            Blinq provides a personal finance management tool. You agree to use the service only for lawful purposes and in accordance with these terms. You are responsible for maintaining the confidentiality of your account credentials.
          </p>
          
          <h2 className="text-2xl font-semibold text-foreground">3. Limitation of Liability</h2>
          <p>
            In no event shall Blinq, its directors, employees, or partners, be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service. Blinq is not a financial advisor, and our insights do not constitute professional financial advice.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
