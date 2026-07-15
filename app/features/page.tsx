import Navbar from "@/components/landing/navbar"
import Features from "@/components/landing/features"
import Footer from "@/components/landing/footer"
import CallToAction from "@/components/landing/cta"

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pt-24">
        <Features />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
