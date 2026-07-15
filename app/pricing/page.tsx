import Navbar from "@/components/landing/navbar"
import Pricing from "@/components/landing/pricing"
import Footer from "@/components/landing/footer"
import CallToAction from "@/components/landing/cta"

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pt-24">
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
