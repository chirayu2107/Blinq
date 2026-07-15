"use client"

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-white/5 bg-muted/20">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
          Trusted by innovative teams worldwide
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Mock Logos using text */}
          <div className="text-xl font-bold font-serif">ACME Corp</div>
          <div className="text-xl font-bold tracking-tighter">GlobalBank</div>
          <div className="text-xl font-bold uppercase tracking-widest">Stratos</div>
          <div className="text-xl font-black italic">Vanguard</div>
          <div className="text-xl font-semibold">Nexus</div>
        </div>
      </div>
    </section>
  )
}
