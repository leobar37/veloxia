"use client"

import { motion } from "motion/react"
import { cn } from "~/lib/utils"

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
  animate?: boolean
}

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-12 w-12",
  lg: "h-16 w-16",
  xl: "h-24 w-24",
}

export function AnimatedLogo({ 
  size = "md", 
  className,
  animate = true 
}: AnimatedLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      {/* "V" con path animation */}
      <motion.path
        d="M22 25 L50 85 L66 53"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration: 0.8, ease: "easeInOut" },
          opacity: { duration: 0.2 }
        }}
      />
      
      {/* Dot con scale + pulse infinito */}
      <motion.circle
        cx="80"
        cy="25"
        r="7"
        fill="currentColor"
        initial={animate ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
        }}
        transition={{
          scale: { delay: 0.6, duration: 0.3, type: "spring", stiffness: 200 },
          opacity: { delay: 0.6, duration: 0.2 }
        }}
      />
      
      {/* Pulse ring (infinito) */}
      {animate && (
        <motion.circle
          cx="80"
          cy="25"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ 
            scale: [1, 1.8, 1],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 1.2,
            ease: "easeOut"
          }}
        />
      )}
    </svg>
  )
}
