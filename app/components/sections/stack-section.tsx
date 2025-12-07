"use client"

import { motion } from "motion/react"
import { cn } from "~/lib/utils"
import { BlurFade } from "~/components/ui/blur-fade"
import { Marquee } from "~/components/ui/marquee"
import { 
  Code2, 
  Database, 
  Palette, 
  Cpu,
  Sparkles,
  Zap,
  Globe,
  Cloud,
  Terminal,
  GitBranch,
  Layers,
  Box
} from "lucide-react"

const techStack = [
  { name: "Next.js", icon: Globe, color: "text-white" },
  { name: "React", icon: Layers, color: "text-cyan-400" },
  { name: "TypeScript", icon: Code2, color: "text-blue-400" },
  { name: "Tailwind", icon: Palette, color: "text-cyan-500" },
  { name: "Supabase", icon: Database, color: "text-green-400" },
  { name: "Bun", icon: Zap, color: "text-orange-400" },
  { name: "Flutter", icon: Terminal, color: "text-blue-500" },
  { name: "Git", icon: GitBranch, color: "text-red-400" },
]

const aiTools = [
  { name: "Claude", icon: Sparkles, color: "text-orange-400" },
  { name: "Cursor", icon: Terminal, color: "text-purple-400" },
  { name: "v0.dev", icon: Box, color: "text-pink-400" },
  { name: "GitHub Copilot", icon: Cpu, color: "text-green-400" },
  { name: "Windsurf", icon: Cloud, color: "text-blue-400" },
  { name: "ChatGPT", icon: Sparkles, color: "text-emerald-400" },
]

interface TechCardProps {
  item: { name: string; icon: any; color: string }
}

function TechCard({ item }: TechCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={cn(
        "flex items-center gap-3 px-4 py-2 rounded-lg",
        "bg-secondary/20 border border-border/30",
        "hover:bg-secondary/30 hover:border-border/50",
        "transition-all duration-300"
      )}
    >
      <item.icon className={cn("w-5 h-5", item.color)} />
      <span className="text-sm font-medium text-foreground">{item.name}</span>
    </motion.div>
  )
}

export function StackSection() {
  return (
    <section 
      id="stack"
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
              Stack & Tecnologías
            </motion.span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Herramientas{" "}
              <span className="relative">
                Modernas
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/50 to-transparent" />
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Combinamos las mejores tecnologías del mercado con herramientas de IA de vanguardia 
              para construir productos excepcionales.
            </p>
          </div>
        </BlurFade>
        
        {/* Tech Stack Marquee */}
        <BlurFade delay={0.2} inView>
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              Tecnologías Principales
            </h3>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
              
              <Marquee pauseOnHover className="[--duration:30s]">
                {techStack.map((item, index) => (
                  <div key={`tech-${index}`} className="mx-2">
                    <TechCard item={item} />
                  </div>
                ))}
                {techStack.map((item, index) => (
                  <div key={`tech-duplicate-${index}`} className="mx-2">
                    <TechCard item={item} />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </BlurFade>
        
        {/* AI Tools Marquee */}
        <BlurFade delay={0.3} inView>
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
              Herramientas de IA
            </h3>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
              
              <Marquee pauseOnHover reverse className="[--duration:25s]">
                {aiTools.map((item, index) => (
                  <div key={`ai-${index}`} className="mx-2">
                    <TechCard item={item} />
                  </div>
                ))}
                {aiTools.map((item, index) => (
                  <div key={`ai-duplicate-${index}`} className="mx-2">
                    <TechCard item={item} />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </BlurFade>
        
        {/* Highlight message */}
        <BlurFade delay={0.4} inView>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 text-center"
          >
            <p className="text-lg text-muted-foreground">
              <span className="font-semibold text-foreground">Herramientas modernas</span>,{" "}
              <span className="font-semibold text-foreground">resultados excepcionales</span>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              No seguimos tendencias. Elegimos las herramientas que mejoran realmente el desarrollo.
            </p>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  )
}