"use client"

import { useEffect, useState } from "react"
import { ShaderAnimation } from "./ui/shader-animation"

export function HeroWithShader() {
  const [showShader, setShowShader] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Check if shader has been shown before
    const hasSeenShader = sessionStorage.getItem('hasSeenShader')
    
    if (hasSeenShader) {
      setShowShader(false)
      return
    }

    // Show shader for 3 seconds, then fade out
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => {
        setShowShader(false)
        sessionStorage.setItem('hasSeenShader', 'true')
      }, 1000)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (!showShader) {
    return null
  }

  return (
    <div 
      className={`fixed inset-0 z-[100] transition-opacity duration-1000 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
    >
      <ShaderAnimation />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-wider">
          Bera Gold<span className="text-amber-400">&Diamond</span>
        </h1>
      </div>
    </div>
  )
}
