"use client"

import { useRef } from "react"
import { motion } from "motion/react"
import { 
  FileText, 
  Palette, 
  Code2, 
  TestTube, 
  Rocket, 
  BarChart3 
} from "lucide-react"
import { cn } from "~/lib/utils"
import { AnimatedBeam } from "~/components/ui/animated-beam"

interface CycleStep {
  icon: React.ElementType
  label: string
  description: string
}

const cycleSteps: CycleStep[] = [
  { 
    icon: FileText, 
    label: "Requirements", 
    description: "Definición clara con IA" 
  },
  { 
    icon: Palette, 
    label: "Design", 
    description: "Prototipos rápidos" 
  },
  { 
    icon: Code2, 
    label: "Code", 
    description: "Desarrollo asistido" 
  },
  { 
    icon: TestTube, 
    label: "Testing", 
    description: "QA automatizado" 
  },
  { 
    icon: Rocket, 
    label: "Deploy", 
    description: "CI/CD optimizado" 
  },
  { 
    icon: BarChart3, 
    label: "Analytics", 
    description: "Métricas en tiempo real" 
  },
]

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" as const }
  }
}

function CycleNode({ 
  step, 
  index,
  nodeRef 
}: { 
  step: CycleStep
  index: number
  nodeRef: React.RefObject<HTMLDivElement | null>
}) {
  const Icon = step.icon
  
  return (
    <motion.div
      ref={nodeRef}
      variants={nodeVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "group relative flex flex-col items-center gap-2",
        "cursor-default"
      )}
    >
      {/* Icon container */}
      <div className={cn(
        "relative flex size-14 sm:size-16 items-center justify-center",
        "rounded-2xl border border-border bg-secondary/50",
        "transition-all duration-300",
        "group-hover:border-foreground/30 group-hover:bg-secondary"
      )}>
        {/* Glow on hover */}
        <div className={cn(
          "absolute inset-0 -z-10 rounded-2xl",
          "bg-foreground/0 blur-xl transition-all duration-300",
          "group-hover:bg-foreground/10"
        )} />
        
        <Icon className="size-6 sm:size-7 text-foreground/80 group-hover:text-foreground transition-colors" />
      </div>
      
      {/* Label */}
      <span className="text-xs sm:text-sm font-medium text-foreground">
        {step.label}
      </span>
      
      {/* Description - visible on hover */}
      <span className={cn(
        "absolute -bottom-6 text-xs text-muted-foreground",
        "opacity-0 group-hover:opacity-100 transition-opacity duration-200",
        "whitespace-nowrap"
      )}>
        {step.description}
      </span>
    </motion.div>
  )
}

export function CycleDiagram() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Create refs for each node
  const nodeRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative"
    >
      {/* Section label */}
      <div className="mb-8 text-center">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Ciclo completo de desarrollo
        </span>
      </div>
      
      {/* Diagram container */}
      <div 
        ref={containerRef}
        className="relative mx-auto max-w-3xl px-4"
      >
        {/* Nodes grid */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 sm:gap-4 pb-8">
          {cycleSteps.map((step, index) => (
            <CycleNode 
              key={step.label}
              step={step}
              index={index}
              nodeRef={nodeRefs[index]}
            />
          ))}
        </div>
        
        {/* Animated beams connecting nodes - only on larger screens */}
        <div className="hidden sm:block">
          {nodeRefs.slice(0, -1).map((fromRef, index) => (
            <AnimatedBeam
              key={index}
              containerRef={containerRef}
              fromRef={fromRef}
              toRef={nodeRefs[index + 1]}
              pathColor="rgba(255,255,255,0.1)"
              pathWidth={2}
              gradientStartColor="rgba(255,255,255,0.8)"
              gradientStopColor="rgba(255,255,255,0.2)"
              curvature={0}
              duration={3}
              delay={index * 0.5}
            />
          ))}
          
          {/* Loop back beam from Analytics to Requirements */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={nodeRefs[5]}
            toRef={nodeRefs[0]}
            pathColor="rgba(255,255,255,0.05)"
            pathWidth={2}
            gradientStartColor="rgba(255,255,255,0.6)"
            gradientStopColor="rgba(255,255,255,0.1)"
            curvature={-80}
            duration={4}
            delay={3}
            reverse
          />
        </div>
        
        {/* Mobile: Simple arrow indicators */}
        <div className="sm:hidden flex justify-center gap-2 mt-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className="w-8 h-px bg-gradient-to-r from-foreground/20 to-foreground/5"
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
