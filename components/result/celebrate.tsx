"use client"

import { useEffect } from "react"
import confetti from "canvas-confetti"

export function Celebrate() {
  useEffect(() => {
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.3 } })
  }, [])
  return null
}


