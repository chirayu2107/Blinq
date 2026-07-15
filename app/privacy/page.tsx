import Navbar from "@/components/landing/navbar"
import Footer from "@/components/landing/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 container mx-auto px-4 max-w-4xl text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Privacy Policy</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Last updated: July 13, 2026
        </p>
        
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <p>
            At Blinq, we take your privacy seriously. This Privacy Policy describes how we collect, use, and protect your personal information when you use our services.
          </p>
          
          <h2 className="text-2xl font-semibold text-foreground">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as your name, email address, and financial institution login credentials (which are securely transmitted and never stored by us). We also collect data about your transactions to provide you with insights and categorization.
          </p>
          
          <h2 className="text-2xl font-semibold text-foreground">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services. This includes syncing your transaction data, generating financial reports, and sending you account alerts. We do not sell your personal data to third parties.
          </p>
          
          <h2 className="text-2xl font-semibold text-foreground">3. Data Security</h2>
          <p>
            We implement bank-grade security measures, including 256-bit AES encryption, to protect your data. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
