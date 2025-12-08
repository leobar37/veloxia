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
      {/* Futuristic background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        {/* Subtle floating elements */}
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-neon-cyan/1.5 rounded-full blur-[110px] animate-pulse-slow" />
        <div className="absolute bottom-1/3 left-1/5 w-96 h-96 bg-cyan-500/2 rounded-full blur-[130px] animate-float" />

        {/* Cyber grid lines */}
        <div className="absolute inset-0 opacity-4">
          <div className="absolute inset-0"
               style={{
                 backgroundImage: `
                   linear-gradient(90deg, cyan 1px, transparent 1px),
                   linear-gradient(0deg, cyan 1px, transparent 1px)
                 `,
                 backgroundSize: '90px 90px'
               }}
          />
        </div>

        {/* Scanning lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/8 to-transparent opacity-40"
               style={{
                 top: '40%',
                 animation: 'scan 12s linear infinite'
               }}
          />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-blue/5 to-transparent opacity-25"
               style={{
                 top: '80%',
                 animation: 'scan 18s linear infinite'
               }}
          />
        </div>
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
              <span className="relative text-gradient-neon">
                Vibe Engineering
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
              </span>
              ?
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              No es solo usar IA para escribir código. Es integrar <span className="text-tech-accent">inteligencia artificial</span>
              en <span className="text-cyber-blue font-medium">cada fase del desarrollo</span> —
              desde los <span className="text-muted-foreground">requerimientos</span> hasta el <span className="text-muted-foreground">análisis de métricas</span>.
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
              "relative mx-auto max-w-2xl text-center overflow-hidden group/mantra",
              "px-6 py-8 sm:px-10 sm:py-10",
              "rounded-2xl border border-cyan-500/20",
              "bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent transition-all duration-300"
            )}>
              {/* Cyber grid background */}
              <div className="absolute inset-0 opacity-5 group-hover/mantra:opacity-10 transition-opacity duration-300"
                   style={{
                     backgroundImage: `
                       linear-gradient(90deg, cyan 1px, transparent 1px),
                       linear-gradient(0deg, cyan 1px, transparent 1px)
                     `,
                     backgroundSize: '25px 25px'
                   }}
              />

              {/* Quote marks with cyan effect */}
              <span className="absolute top-4 left-6 text-4xl text-cyan-400/20 font-serif transition-colors duration-300 group-hover/mantra:text-cyan-400/30">
                "
              </span>
              <span className="absolute bottom-4 right-6 text-4xl text-cyan-400/20 font-serif transition-colors duration-300 group-hover/mantra:text-cyan-400/30">
                "
              </span>

              {/* Corner indicators */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-cyan-400/0 group-hover/mantra:border-cyan-400/40 transition-all duration-300"></div>
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-cyan-400/0 group-hover/mantra:border-cyan-400/40 transition-all duration-300"></div>
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-cyan-400/0 group-hover/mantra:border-cyan-400/40 transition-all duration-300"></div>
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-cyan-400/0 group-hover/mantra:border-cyan-400/40 transition-all duration-300"></div>

              <p className="text-xl sm:text-2xl font-medium text-foreground leading-relaxed relative">
                Para aprovechar más la <span className="text-gradient-neon">IA</span>, hay que ser un{" "}
                <span className="text-cyan-400 underline decoration-cyan-400/30 underline-offset-4">
                  buen ingeniero
                </span>
              </p>

              <footer className="mt-4 text-sm text-muted-foreground group-hover/mantra:text-cyan-300 transition-colors duration-300">
                — <span className="text-tech-accent">Filosofía</span> Veloxia
              </footer>
            </blockquote>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  )
}
