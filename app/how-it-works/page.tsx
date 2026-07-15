import Navbar from "@/components/landing/navbar"
import HowItWorks from "@/components/landing/how-it-works"
import Footer from "@/components/landing/footer"
import CallToAction from "@/components/landing/cta"

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pt-24">
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
