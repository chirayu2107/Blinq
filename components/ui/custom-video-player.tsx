"use client"

import React, { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface CustomVideoPlayerProps {
  src: string
  className?: string
  autoPlay?: boolean
}

export function CustomVideoPlayer({ src, className, autoPlay = true }: CustomVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const [isPlaying, setIsPlaying] = useState(autoPlay)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Format time (seconds) to M:SS
  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0]
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
      if (newVolume > 0 && isMuted) {
        videoRef.current.muted = false
        setIsMuted(false)
      } else if (newVolume === 0 && !isMuted) {
        videoRef.current.muted = true
        setIsMuted(true)
      }
    }
  }

  const handleProgressChange = (value: number[]) => {
    const newProgress = value[0]
    setProgress(newProgress)
    if (videoRef.current) {
      videoRef.current.currentTime = (newProgress / 100) * duration
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
      setProgress((videoRef.current.currentTime / duration) * 100 || 0)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const cyclePlaybackRate = () => {
    if (videoRef.current) {
      const rates = [1, 1.25, 1.5, 2]
      const currentIndex = rates.indexOf(playbackRate)
      const nextRate = rates[(currentIndex + 1) % rates.length]
      videoRef.current.playbackRate = nextRate
      setPlaybackRate(nextRate)
    }
  }

  const toggleFullScreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch((err) => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`)
        })
      } else {
        document.exitFullscreen()
      }
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
      // If we exit fullscreen, ensure the video sizing remains correct
      if (!document.fullscreenElement && videoRef.current) {
        // Force a re-render or layout check if needed
      }
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  return (
    <div 
      ref={containerRef} 
      className={cn("group relative bg-black flex flex-col justify-center items-center overflow-hidden", className)}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-auto object-contain"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        playsInline
        autoPlay={autoPlay}
      />

      {/* Custom Controls Bar */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-4 bg-gradient-to-t from-black/80 to-transparent flex items-center gap-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        
        {/* Play/Pause */}
        <button onClick={togglePlay} className="hover:scale-110 transition-transform focus:outline-none">
          {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
        </button>

        {/* Volume */}
        <div className="flex items-center gap-2 group/volume">
          <button onClick={toggleMute} className="hover:scale-110 transition-transform focus:outline-none">
            {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <div className="w-0 overflow-hidden group-hover/volume:w-20 transition-all duration-300 ease-in-out flex items-center">
            <Slider
              value={[isMuted ? 0 : volume]}
              max={1}
              step={0.05}
              onValueChange={handleVolumeChange}
              className="w-16 ml-2 cursor-pointer [&_[role=slider]]:bg-white [&_[role=slider]]:border-none [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[data-slot=slider-range]]:bg-white [&_[data-slot=slider-track]]:bg-white/30"
            />
          </div>
        </div>

        {/* Current Time */}
        <span className="text-xs font-medium tabular-nums">{formatTime(currentTime)}</span>

        {/* Progress Slider */}
        <Slider
          value={[progress]}
          max={100}
          step={0.1}
          onValueChange={handleProgressChange}
          className="flex-grow cursor-pointer [&_[role=slider]]:bg-white [&_[role=slider]]:border-none [&_[role=slider]]:h-3 [&_[role=slider]]:w-3 [&_[data-slot=slider-range]]:bg-white [&_[data-slot=slider-track]]:bg-white/30"
        />

        {/* Time Remaining */}
        <span className="text-xs font-medium tabular-nums">-{formatTime(duration - currentTime)}</span>

        {/* Playback Speed */}
        <button onClick={cyclePlaybackRate} className="text-xs font-medium hover:text-white/80 transition-colors w-6 focus:outline-none">
          {playbackRate}x
        </button>

        {/* Fullscreen */}
        <button onClick={toggleFullScreen} className="hover:scale-110 transition-transform focus:outline-none ml-2">
          {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
        </button>
      </div>
    </div>
  )
}
