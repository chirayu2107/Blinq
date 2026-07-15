import Navbar from "@/components/landing/navbar"
import Hero from "@/components/landing/hero"
import SocialProof from "@/components/landing/social-proof"
import HowItWorks from "@/components/landing/how-it-works"
import Features from "@/components/landing/features"
import Pricing from "@/components/landing/pricing"
import CallToAction from "@/components/landing/cta"
import Footer from "@/components/landing/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Features />
        <Pricing />
        <CallToAction />
      </main>

      <Footer />
    </div>
  )
}
