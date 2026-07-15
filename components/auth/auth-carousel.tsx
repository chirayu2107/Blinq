"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, ShoppingCart, Clapperboard, Zap, Plane, Shield, Car } from "lucide-react"
import { cn } from "@/lib/utils"

const slides = [
  {
    title: "Your financial hub",
    description: "Get a clear, beautifully simple overview of your money in one place.",
    content: (
      <div className="relative">
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[24px] p-6 shadow-2xl w-[400px]">
          <div className="mb-8 border-b border-white/10 pb-4 flex justify-between items-center">
            <span className="text-white/90 font-medium">Total Balance</span>
            <span className="text-white font-bold text-xl">₹42,500</span>
          </div>
          <div className="relative h-24 w-full flex items-end">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0,80 Q25,75 50,70 T100,50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <path d="M0,90 Q25,85 50,80 T100,65" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <path d="M0,70 Q25,60 50,55 T100,35" fill="none" className="stroke-white" strokeWidth="3" />
            </svg>
          </div>
          <div className="flex justify-between mt-4 text-xs text-white/50 font-mono">
            <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span>
          </div>
        </div>
        
        <div className="absolute -right-8 -bottom-8 bg-zinc-800 border border-white/20 backdrop-blur-2xl rounded-[24px] p-6 shadow-2xl w-[180px] text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path className="stroke-white/10" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="stroke-white" strokeWidth="3" strokeDasharray="65, 100" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
              65%
            </div>
          </div>
          <p className="text-white/90 text-sm font-medium">Budget Used</p>
        </div>
      </div>
    )
  },
  {
    title: "Track every expense",
    description: "Automatically categorize and monitor your daily spending to stay on track.",
    content: (
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[24px] p-6 shadow-2xl w-[420px]">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <span className="text-white/90 font-medium block">Monthly Spending</span>
            <span className="text-white/50 text-sm">April 2024</span>
          </div>
          <span className="text-white font-bold text-xl">₹18,240</span>
        </div>
        
        <div className="space-y-3">
           <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                 <ShoppingCart className="w-5 h-5" />
               </div>
               <div>
                 <p className="text-white text-sm font-medium">Groceries</p>
                 <p className="text-white/50 text-xs">Supermart</p>
               </div>
             </div>
             <span className="text-white font-medium">-₹1,240</span>
           </div>
           
           <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                 <Clapperboard className="w-5 h-5" />
               </div>
               <div>
                 <p className="text-white text-sm font-medium">Entertainment</p>
                 <p className="text-white/50 text-xs">Netflix Subscription</p>
               </div>
             </div>
             <span className="text-white font-medium">-₹199</span>
           </div>

           <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                 <Zap className="w-5 h-5" />
               </div>
               <div>
                 <p className="text-white text-sm font-medium">Utilities</p>
                 <p className="text-white/50 text-xs">Electricity Bill</p>
               </div>
             </div>
             <span className="text-white font-medium">-₹850</span>
           </div>
        </div>
      </div>
    )
  },
  {
    title: "Reach your goals",
    description: "Set custom savings targets and watch your progress grow over time.",
    content: (
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[24px] p-6 shadow-2xl w-[420px]">
        <div className="mb-8">
          <span className="text-white/90 font-medium block">Savings Goals</span>
          <span className="text-white/50 text-sm">Keep it up! You're doing great.</span>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm text-white/80 mb-2">
              <span className="flex items-center gap-2"><Plane className="w-4 h-4 text-emerald-400" /> Vacation Fund</span>
              <span>₹45k / 100k</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white w-[45%] rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm text-white/80 mb-2">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-blue-400" /> Emergency Fund</span>
              <span>₹80k / 100k</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white/70 w-[80%] rounded-full"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm text-white/80 mb-2">
              <span className="flex items-center gap-2"><Car className="w-4 h-4 text-amber-400" /> New Car</span>
              <span>₹1.2L / 5L</span>
            </div>
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white/40 w-[24%] rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
           </div>
           <div>
             <span className="text-white font-medium block">Total Saved: ₹2.45L</span>
             <span className="text-white/50 text-xs">Across 3 active goals</span>
           </div>
        </div>
      </div>
    )
  }
]

export function AuthCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full py-12">
      
      {/* Slides Container */}
      <div className="flex-1 w-full flex items-center justify-center min-h-[400px]">
        {slides.map((slide, idx) => {
          let positionClass = "opacity-0 z-0 pointer-events-none"
          
          if (idx === current) {
            positionClass = "opacity-100 translate-x-0 z-10"
          } else if (idx < current) {
            positionClass = "opacity-0 -translate-x-16 z-0 pointer-events-none"
          } else {
            positionClass = "opacity-0 translate-x-16 z-0 pointer-events-none"
          }
          
          // Handle wrap-around cases for seamless left-right looping
          if (current === 0 && idx === slides.length - 1) {
             positionClass = "opacity-0 -translate-x-16 z-0 pointer-events-none"
          } else if (current === slides.length - 1 && idx === 0) {
             positionClass = "opacity-0 translate-x-16 z-0 pointer-events-none"
          }

          return (
            <div
              key={idx}
              className={cn(
                "absolute transition-all duration-700 ease-in-out flex flex-col items-center w-full",
                positionClass
              )}
            >
              <div className="flex justify-center w-full mb-16">
                {slide.content}
              </div>
              <div className="text-center max-w-md mt-4">
                <h2 className="text-[28px] font-bold text-white mb-4 tracking-tight leading-snug">
                  {slide.title}
                </h2>
                <p className="text-white/60 text-[15px] leading-relaxed">
                  {slide.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation Controls */}
      <div className="relative z-10 flex items-center gap-4 mt-auto pt-12">
        <button 
          onClick={prev}
          className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <div className="flex gap-2 mx-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                idx === current ? "w-8 bg-white" : "w-2 bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
        
        <button 
          onClick={next}
          className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

    </div>
  )
}
