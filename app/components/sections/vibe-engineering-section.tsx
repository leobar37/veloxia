"use client"

import { motion } from "motion/react"
import { cn } from "~/lib/utils"
import { BlurFade } from "~/components/ui/blur-fade"
import { ComparisonTable } from "./comparison-table"
import { CycleDiagram } from "./cycle-diagram"

export function VibeEngineeringSection() {
  return (
    <section 
      id="metodologia"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <BlurFade delay={0.1} inView>
          <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-block text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4"
            >
              Nuestra metodología
            </motion.span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              ¿Qué es{" "}
              <span className="relative">
                Vibe Engineering
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/50 to-transparent" />
              </span>
              ?
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              No es solo usar IA para escribir código. Es integrar inteligencia artificial 
              en <span className="text-foreground font-medium">cada fase del desarrollo</span> — 
              desde los requerimientos hasta el análisis de métricas.
            </p>
          </div>
        </BlurFade>
        
        {/* Comparison table */}
        <BlurFade delay={0.2} inView>
          <div className="mb-20 sm:mb-24">
            <ComparisonTable />
          </div>
        </BlurFade>
        
        {/* Cycle diagram */}
        <BlurFade delay={0.3} inView>
          <CycleDiagram />
        </BlurFade>
        
        {/* Mantra */}
        <BlurFade delay={0.4} inView>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-20 sm:mt-24"
          >
            <blockquote className={cn(
              "relative mx-auto max-w-2xl text-center",
              "px-6 py-8 sm:px-10 sm:py-10",
              "rounded-2xl border border-border/50",
              "bg-gradient-to-b from-secondary/30 to-transparent"
            )}>
              {/* Quote marks */}
              <span className="absolute top-4 left-6 text-4xl text-foreground/10 font-serif">
                "
              </span>
              <span className="absolute bottom-4 right-6 text-4xl text-foreground/10 font-serif">
                "
              </span>
              
              <p className="text-xl sm:text-2xl font-medium text-foreground leading-relaxed">
                Para aprovechar más la IA, hay que ser un{" "}
                <span className="text-foreground underline decoration-foreground/30 underline-offset-4">
                  buen ingeniero
                </span>
              </p>
              
              <footer className="mt-4 text-sm text-muted-foreground">
                — Filosofía Veloxia
              </footer>
            </blockquote>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  )
}
