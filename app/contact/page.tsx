import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Contact Us</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Have a question? We're here to help. Reach out to the right team below.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl border border-white/10 bg-card/50">
            <h3 className="text-2xl font-bold mb-3">Customer Support</h3>
            <p className="text-muted-foreground mb-6">
              Need help with your account, billing, or technical issues?
            </p>
            <a href="mailto:support@blinq.com" className="text-primary hover:underline">support@blinq.com</a>
          </div>
          
          <div className="p-6 rounded-2xl border border-white/10 bg-card/50">
            <h3 className="text-2xl font-bold mb-3">Press & Media</h3>
            <p className="text-muted-foreground mb-6">
              For press inquiries, media kits, and PR requests.
            </p>
            <a href="mailto:press@blinq.com" className="text-primary hover:underline">press@blinq.com</a>
          </div>
          
          <div className="p-6 rounded-2xl border border-white/10 bg-card/50">
            <h3 className="text-2xl font-bold mb-3">Partnerships</h3>
            <p className="text-muted-foreground mb-6">
              Interested in partnering with Blinq? Let's talk.
            </p>
            <a href="mailto:partners@blinq.com" className="text-primary hover:underline">partners@blinq.com</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
