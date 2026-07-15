import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function SecurityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Security at Blinq</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Your financial data is your most sensitive information. We protect it with bank-grade security protocols.
        </p>
        
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">Bank-Grade Encryption</h2>
            <p className="text-muted-foreground leading-relaxed">
              All data transmitted between your device and our servers is protected using 256-bit AES encryption. Your sensitive information is encrypted at rest using industry-standard cryptographic algorithms.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">Read-Only Access</h2>
            <p className="text-muted-foreground leading-relaxed">
              Blinq uses read-only access to connect to your financial institutions. We cannot move your money, and we never store your banking credentials on our servers. We partner with secure aggregators like Plaid.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary">SOC 2 Type II Compliant</h2>
            <p className="text-muted-foreground leading-relaxed">
              We undergo regular security audits by independent third parties to ensure our systems and processes meet the rigorous standards of SOC 2 compliance.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
