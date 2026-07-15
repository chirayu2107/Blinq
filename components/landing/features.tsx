"use client"

import React, { useRef, useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion, Variants } from "framer-motion"

// A special card component that tracks the mouse for a premium glowing spotlight effect
function GlowCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const divRef = useRef<HTMLDivElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return
    const div = divRef.current
    const rect = div.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleFocus = () => {
    setIsFocused(true)
    setOpacity(1)
  }

  const handleBlur = () => {
    setIsFocused(false)
    setOpacity(0)
  }

  const handleMouseEnter = () => {
    setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 z-20"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.06), transparent 40%)`,
        }}
      />
      {children}
    </div>
  )
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 20 }
  }
}

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">Everything you need to succeed.</h2>
          <p className="text-muted-foreground text-lg tracking-tight">
            We've stripped away the complexity of traditional finance apps to bring you a clean, intuitive, and powerful toolkit.
          </p>
        </motion.div>

        {/* Bento Box Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          
          {/* Bento Item 1: Large Span */}
          <motion.div variants={itemVariants} className="md:col-span-2 md:row-span-2">
            <GlowCard className="h-full bg-card/30 backdrop-blur-md border-white/5 hover:border-primary/30 transition-all duration-300 shadow-xl group rounded-2xl border">
              <CardContent className="p-8 h-full flex flex-col relative z-10">
                <div className="flex-1 relative w-full rounded-xl overflow-hidden mb-8 border border-white/5 bg-background/50">
                  {/* Mini Bar Chart Viz */}
                  <div className="absolute inset-0 flex items-end justify-between px-8 pt-12 pb-4">
                    {[40, 70, 45, 90, 65, 85, 110].map((h, i) => (
                      <div key={i} className="w-8 md:w-12 rounded-t-sm bg-gradient-to-t from-primary/10 to-primary/40 group-hover:from-primary/30 group-hover:to-primary/80 transition-all duration-500 shadow-sm" style={{ height: `${h}%` }}>
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 tracking-tight">Visual Budgeting</h3>
                <p className="text-muted-foreground leading-relaxed max-w-md tracking-tight">
                  Understand where your money goes with beautiful, interactive charts and categorizations. Stop guessing and start knowing.
                </p>
              </CardContent>
            </GlowCard>
          </motion.div>

          {/* Bento Item 2: Small Square */}
          <motion.div variants={itemVariants} className="h-full">
            <GlowCard className="h-full bg-card/30 backdrop-blur-md border-white/5 hover:border-secondary/30 transition-all duration-300 shadow-xl group rounded-2xl border">
              <CardContent className="p-8 h-full flex flex-col relative z-10">
                <div className="flex-1 w-full rounded-xl bg-background/50 border border-white/5 mb-6 flex items-center justify-center relative overflow-hidden">
                  {/* Mini Goal Tracker Viz */}
                  <div className="w-3/4 h-4 bg-muted rounded-full overflow-hidden">
                    <div className="w-[75%] h-full bg-secondary group-hover:w-[90%] transition-all duration-1000 ease-out" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -z-10 group-hover:bg-secondary/40 transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-2 tracking-tight">Goal Tracking</h3>
                <p className="text-sm text-muted-foreground leading-relaxed tracking-tight">
                  Set savings goals and watch your progress grow in real-time.
                </p>
              </CardContent>
            </GlowCard>
          </motion.div>

          {/* Bento Item 3: Small Square */}
          <motion.div variants={itemVariants} className="h-full">
            <GlowCard className="h-full bg-card/30 backdrop-blur-md border-white/5 hover:border-green-500/30 transition-all duration-300 shadow-xl group rounded-2xl border">
              <CardContent className="p-8 h-full flex flex-col relative z-10">
                <div className="flex-1 w-full rounded-xl bg-background/50 border border-white/5 mb-6 flex items-center justify-center relative">
                  {/* Shield / Security Viz */}
                  <div className="relative">
                    <div className="w-16 h-20 border-2 border-green-500/50 rounded-xl flex items-center justify-center relative z-10 bg-background group-hover:border-green-500 transition-colors">
                      <div className="w-4 h-4 rounded-full bg-green-500/50 group-hover:bg-green-500 transition-colors"></div>
                    </div>
                    <div className="absolute inset-0 border-2 border-green-500/20 rounded-xl scale-110 group-hover:scale-125 transition-transform duration-500 opacity-0 group-hover:opacity-100"></div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-green-500/10 rounded-full blur-xl -z-10" />
                </div>
                <h3 className="text-xl font-semibold mb-2 tracking-tight">Bank-level Security</h3>
                <p className="text-sm text-muted-foreground leading-relaxed tracking-tight">
                  Your financial data is encrypted and stored securely.
                </p>
              </CardContent>
            </GlowCard>
          </motion.div>

          {/* Bento Item 4: Wide Span */}
          <motion.div variants={itemVariants} className="md:col-span-3 h-full">
            <GlowCard className="h-full bg-card/30 backdrop-blur-md border-white/5 hover:border-primary/30 transition-all duration-300 shadow-xl group rounded-2xl border">
              <CardContent className="p-0 h-full flex flex-col md:flex-row items-center relative z-10">
                <div className="p-8 md:w-1/2">
                  <h3 className="text-2xl font-semibold mb-3 tracking-tight">Anywhere Access</h3>
                  <p className="text-muted-foreground leading-relaxed tracking-tight">
                    Access your dashboard seamlessly across desktop, tablet, and mobile devices. Your finances, wherever you go.
                  </p>
                </div>
                <div className="md:w-1/2 h-[200px] md:h-full relative overflow-hidden bg-background/50 border-t md:border-t-0 md:border-l border-white/5 flex items-center justify-center">
                  {/* Devices Viz */}
                  <div className="flex items-end space-x-4 translate-y-8 group-hover:translate-y-4 transition-transform duration-700">
                    <div className="w-32 h-40 border-2 border-primary/30 rounded-t-xl bg-card relative">
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-primary/20 rounded-full"></div>
                    </div>
                    <div className="w-16 h-24 border-2 border-secondary/30 rounded-t-xl bg-card relative">
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-1 bg-secondary/20 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </GlowCard>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
