import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import { Button } from "@/components/ui/button"

export default function CareersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Join the Team</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Help us build the future of personal finance. We are a remote-first team of builders and designers.
        </p>
        
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold mb-6">Open Positions</h2>
          
          <div className="p-6 rounded-2xl border border-white/10 bg-card/50 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Senior Frontend Engineer</h3>
              <p className="text-muted-foreground">Engineering • Remote (US/Canada)</p>
            </div>
            <Button className="mt-4 sm:mt-0 rounded-full">Apply Now</Button>
          </div>
          
          <div className="p-6 rounded-2xl border border-white/10 bg-card/50 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Product Designer</h3>
              <p className="text-muted-foreground">Design • Remote (Global)</p>
            </div>
            <Button className="mt-4 sm:mt-0 rounded-full">Apply Now</Button>
          </div>
          
          <div className="p-6 rounded-2xl border border-white/10 bg-card/50 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Customer Success Manager</h3>
              <p className="text-muted-foreground">Support • Remote (Europe)</p>
            </div>
            <Button className="mt-4 sm:mt-0 rounded-full">Apply Now</Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
