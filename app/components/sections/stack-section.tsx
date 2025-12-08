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
  const isAITool = aiTools.some(ai => ai.name === item.name);

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className={cn(
        "relative group/tech flex items-center gap-3 px-4 py-2 rounded-lg overflow-hidden",
        "bg-secondary/20 border border-cyan-500/20",
        "hover:bg-cyan-500/10 hover:border-cyan-400/40",
        "transition-all duration-300"
      )}
    >
      {/* Cyber grid overlay */}
      <div className="absolute inset-0 opacity-0 group-hover/tech:opacity-10 pointer-events-none transition-opacity duration-300"
           style={{
             backgroundImage: `
               linear-gradient(90deg, cyan 1px, transparent 1px),
               linear-gradient(0deg, cyan 1px, transparent 1px)
             `,
             backgroundSize: '10px 10px'
           }}
      />

      {/* Corner indicators */}
      <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-cyan-400/0 group-hover/tech:border-cyan-400/60 transition-all duration-300"></div>
      <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-cyan-400/0 group-hover/tech:border-cyan-400/60 transition-all duration-300"></div>
      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-cyan-400/0 group-hover/tech:border-cyan-400/60 transition-all duration-300"></div>
      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-cyan-400/0 group-hover/tech:border-cyan-400/60 transition-all duration-300"></div>

      <item.icon className={cn(
        "w-5 h-5 transition-all duration-300",
        isAITool ? item.color : "text-cyan-400",
        isAITool ? "group-hover/tech:text-gradient-neon" : "group-hover/tech:neon-glow-cyan"
      )} />
      <span className={cn(
        "text-sm font-medium transition-colors duration-300",
        isAITool ? "text-foreground group-hover/tech:text-cyan-300" : "text-foreground"
      )}>
        {item.name}
      </span>
    </motion.div>
  )
}

export function StackSection() {
  return (
    <section 
      id="stack"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Futuristic background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        {/* Subtle floating elements */}
        <div className="absolute top-1/3 left-1/5 w-80 h-80 bg-cyan-500/2 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-neon-blue/1.5 rounded-full blur-[140px] animate-float-delayed" />

        {/* Cyber grid lines */}
        <div className="absolute inset-0 opacity-3">
          <div className="absolute inset-0"
               style={{
                 backgroundImage: `
                   linear-gradient(90deg, cyan 1px, transparent 1px),
                   linear-gradient(0deg, cyan 1px, transparent 1px)
                 `,
                 backgroundSize: '80px 80px'
               }}
          />
        </div>

        {/* Horizontal scan lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/8 to-transparent opacity-40"
               style={{
                 top: '25%',
                 animation: 'scan 10s linear infinite'
               }}
          />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/5 to-transparent opacity-30"
               style={{
                 top: '75%',
                 animation: 'scan 15s linear infinite'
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
              Stack & Tecnologías
            </motion.span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Herramientas{" "}
              <span className="relative text-cyan-400">
                Modernas
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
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
            <h3 className="text-xl font-semibold text-cyber-blue mb-6 text-center">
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
            <h3 className="text-xl font-semibold text-tech-accent mb-6 text-center">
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