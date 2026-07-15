"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { CustomVideoPlayer } from "@/components/ui/custom-video-player"
import Link from "next/link"
import { PlayCircle } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { useAuth } from "@/components/auth/auth-provider"

// Staggered variants for text
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
}

// Float variants for cards
const floatingAnimation = (delay: number) => ({
  y: [0, -15, 0],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay: delay,
  }
})

const EMVChip = ({ className = "" }: { className?: string }) => (
  <svg className={`drop-shadow-sm ${className}`} viewBox="0 0 50 38" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="silver-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#e5e7eb" />
        <stop offset="30%" stopColor="#d1d5db" />
        <stop offset="70%" stopColor="#9ca3af" />
        <stop offset="100%" stopColor="#6b7280" />
      </linearGradient>
    </defs>
    {/* Base metallic block */}
    <rect width="50" height="38" rx="6" fill="url(#silver-grad)" className="dark:opacity-90" />
    
    {/* Inner contact pad cuts */}
    <g stroke="rgba(0,0,0,0.4)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      {/* Outer rounded rim cut */}
      <rect x="3" y="3" width="44" height="32" rx="4" fill="none" />
      {/* Center contact pad */}
      <rect x="18" y="10" width="14" height="18" rx="3" fill="none" />
      {/* Horizontal cutlines */}
      <path d="M3 14H18" />
      <path d="M32 14H47" />
      <path d="M3 24H18" />
      <path d="M32 24H47" />
      {/* Vertical cutlines */}
      <path d="M25 3V10" />
      <path d="M25 28V35" />
    </g>
  </svg>
)

export default function Hero() {
  const { isAuthenticated } = useAuth()

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-40 overflow-hidden bg-background select-none">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:24px_24px] opacity-30 dark:opacity-20 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Massive Glows */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 dark:bg-primary/10 rounded-full blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/20 dark:bg-secondary/10 rounded-full blur-[150px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none" 
      />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-left max-w-2xl sm:col-span-6 lg:col-span-5 relative z-20"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-6 leading-[1.1] text-foreground"
            >
              Manage all your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">personal wealth</span> in just one place.
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed tracking-tight"
            >
              The ultimate tool for individuals to seamlessly track expenses, monitor income, and watch investments grow without the hidden complexity.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-10"
            >
              {isAuthenticated ? (
                <Link href="/dashboard" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto rounded-full px-8 h-14 text-base shadow-[0_0_40px_-10px_rgba(8,145,178,0.5)] hover:shadow-[0_0_60px_-15px_rgba(8,145,178,0.7)] transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 border-none hover:scale-105 active:scale-95">
                    Go to Dashboard
                  </Button>
                </Link>
              ) : (
                <Link href="/auth/sign-up" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto rounded-full px-8 h-14 text-base shadow-[0_0_40px_-10px_rgba(8,145,178,0.5)] hover:shadow-[0_0_60px_-15px_rgba(8,145,178,0.7)] transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 border-none hover:scale-105 active:scale-95">
                    Start for free
                  </Button>
                </Link>
              )}
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 h-14 text-base bg-background/50 dark:bg-white/5 backdrop-blur-md border-border dark:border-white/10 hover:bg-muted dark:hover:bg-white/10 text-foreground hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer">
                    <PlayCircle className="mr-2 w-5 h-5 text-primary" />
                    Watch Demo
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-5xl p-0 bg-black/40 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-2xl overflow-hidden [&>button]:hidden">
                  <DialogTitle className="sr-only">Blinq Demo Video</DialogTitle>
                  <div className="relative w-full rounded-2xl overflow-hidden bg-black flex items-center justify-center shadow-inner">
                    <CustomVideoPlayer 
                      src="/Blinq_Dashboard_User_Guide.mp4" 
                      className="w-full h-full"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          </motion.div>

          {/* Right Column: Floating Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="sm:col-span-6 lg:col-span-7 relative h-[350px] sm:h-[450px] lg:h-[600px] w-full perspective-[2000px]"
          >
            {/* Background Glow specifically for cards */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-[80px] -z-10 pointer-events-none" />
            
            {/* Card 1 (Bottom/Back) */}
            <motion.div animate={floatingAnimation(0)} className="absolute top-[15%] right-[15%] w-[320px] sm:w-[380px] h-[200px] sm:h-[240px]">
              <div className="w-full h-full rounded-2xl border border-black/10 dark:border-white/10 bg-white/10 dark:bg-white/5 backdrop-blur-md shadow-2xl transform rotate-x-[30deg] rotate-y-[-20deg] rotate-z-[15deg] translate-z-[-100px] p-6 flex flex-col justify-between hover:translate-z-[-80px] hover:rotate-x-[25deg] transition-transform duration-500">
                <div className="flex justify-between items-start">
                  <span className="text-muted-foreground font-mono tracking-widest uppercase text-xs">Aarav Sharma</span>
                  <span className="text-muted-foreground font-semibold italic text-sm">Blinq.</span>
                </div>
                <div className="space-y-4">
                  <EMVChip className="w-10 h-8" />
                  <div className="font-mono text-xl sm:text-2xl text-muted-foreground tracking-widest">
                    4213 8901 2345 6789
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 (Middle) */}
            <motion.div animate={floatingAnimation(1)} className="absolute top-[30%] right-[10%] w-[320px] sm:w-[380px] h-[200px] sm:h-[240px]">
              <div className="w-full h-full rounded-2xl border border-black/10 dark:border-white/10 bg-white/20 dark:bg-white/5 backdrop-blur-lg shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] transform rotate-x-[30deg] rotate-y-[-20deg] rotate-z-[15deg] translate-z-[0px] p-6 flex flex-col justify-between hover:translate-z-[20px] hover:rotate-x-[25deg] transition-transform duration-500">
                <div className="flex justify-between items-start">
                  <span className="text-muted-foreground font-mono tracking-widest uppercase text-xs">Priya Patel</span>
                  <span className="text-muted-foreground font-semibold italic text-sm">Blinq.</span>
                </div>
                <div className="space-y-4">
                  <EMVChip className="w-10 h-8" />
                  <div className="font-mono text-xl sm:text-2xl text-muted-foreground tracking-widest">
                    5421 9087 1234 5678
                  </div>
                  <div className="text-xs text-muted-foreground/70 font-mono flex space-x-4">
                    <span>VALID THRU <span className="text-muted-foreground">06/28</span></span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3 (Top/Front) */}
            <motion.div animate={floatingAnimation(2)} className="absolute top-[45%] right-[5%] w-[320px] sm:w-[380px] h-[200px] sm:h-[240px]">
              <div className="w-full h-full rounded-2xl border border-black/10 dark:border-white/20 bg-white/30 dark:bg-white/10 backdrop-blur-xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] dark:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] transform rotate-x-[30deg] rotate-y-[-20deg] rotate-z-[15deg] translate-z-[100px] p-6 flex flex-col justify-between hover:translate-z-[120px] hover:rotate-x-[25deg] transition-transform duration-500 hover:border-primary/30">
                <div className="flex justify-between items-start">
                  <span className="text-foreground font-mono tracking-widest font-medium uppercase text-xs">Rohan Gupta</span>
                  <span className="text-foreground font-bold text-lg italic drop-shadow-sm">Blinq.</span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <EMVChip className="w-12 h-9" />
                    {/* Contactless Icon */}
                    <svg className="w-6 h-6 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8.5 14c-.3-1.6-.3-3.2 0-4.8M11.5 15.5c-.8-2.6-.8-5.4 0-8M14.5 17c-1.3-3.6-1.3-7.4 0-11M17.5 18.5c-1.8-4.6-1.8-9.4 0-14"/>
                    </svg>
                  </div>
                  <div className="font-mono text-xl sm:text-2xl text-foreground tracking-widest font-medium">
                    4890 1234 5678 9012
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="text-xs text-muted-foreground font-mono">
                      <span>VALID THRU <span className="text-foreground">06/28</span></span>
                    </div>
                    {/* Fake Mastercard Logo */}
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-primary/40 mix-blend-multiply dark:mix-blend-screen backdrop-blur-sm"></div>
                      <div className="w-8 h-8 rounded-full bg-secondary/40 mix-blend-multiply dark:mix-blend-screen backdrop-blur-md"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </motion.div>

        </div>
      </div>
    </section>
  )
}
