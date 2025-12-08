"use client"

import { motion } from "motion/react"
import { cn } from "~/lib/utils"
import { BlurFade } from "~/components/ui/blur-fade"
import { ArrowRight, Calendar, Code, Lightbulb, Rocket } from "lucide-react"

const phases = [
  {
    number: "01",
    name: "Discovery",
    duration: "1-2 semanas",
    icon: Lightbulb,
    description: "Entendemos tu visión y necesidades de negocio",
    activities: [
      "Entrevistas con stakeholders",
      "Análisis competitivo",
      "Definición de objetivos",
      "Identificación de riesgos"
    ]
  },
  {
    number: "02",
    name: "Scope",
    duration: "1-2 semanas",
    icon: Calendar,
    description: "Planificamos la arquitectura y el roadmap del proyecto",
    activities: [
      "Diseño técnico y arquitectura",
      "Wireframes y flujos UX",
      "Sprint planning",
      "Estimación de recursos"
    ]
  },
  {
    number: "03",
    name: "Build",
    duration: "4-12 semanas",
    icon: Code,
    description: "Construimos el producto de forma iterativa con demos semanales",
    activities: [
      "Desarrollo en sprints semanales",
      "Demos cada viernes",
      "Testing continuo",
      "Ajustes basados en feedback"
    ]
  },
  {
    number: "04",
    name: "Launch",
    duration: "1 semana",
    icon: Rocket,
    description: "Desplegamos a producción y aseguramos un lanzamiento exitoso",
    activities: [
      "Deployment a producción",
      "Monitoreo y observabilidad",
      "Documentación técnica",
      "Capacitación del equipo"
    ]
  }
]

export function ComoTrabajamosSection() {
  return (
    <section 
      id="como-trabajamos"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Futuristic background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        {/* Subtle floating elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/3 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon-blue/2 rounded-full blur-[120px] animate-float" />

        {/* Cyber grid lines */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0"
               style={{
                 backgroundImage: `
                   linear-gradient(90deg, cyan 1px, transparent 1px),
                   linear-gradient(0deg, cyan 1px, transparent 1px)
                 `,
                 backgroundSize: '100px 100px'
               }}
          />
        </div>

        {/* Scanning lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-50"
               style={{
                 top: '30%',
                 animation: 'scan 8s linear infinite'
               }}
          />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/5 to-transparent opacity-30"
               style={{
                 top: '70%',
                 animation: 'scan 12s linear infinite'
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
              Nuestro proceso
            </motion.span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Cómo{" "}
              <span className="relative text-cyan-400">
                Trabajamos
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Un proceso probado que combina agilidad, transparencia y comunicación constante 
              para entregar productos que superan expectativas.
            </p>
          </div>
        </BlurFade>
        
        {/* Phase cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {phases.map((phase, index) => (
            <BlurFade key={phase.number} delay={0.2 + index * 0.1} inView>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "relative h-full flex flex-col group/phase",
                  "p-6 rounded-xl overflow-hidden",
                  "bg-secondary/30 border border-cyan-500/20",
                  "hover:border-cyan-400/50 transition-all duration-300"
                )}
              >
                {/* Cyber grid overlay */}
                <div className="absolute inset-0 opacity-0 group/phase:opacity-10 pointer-events-none transition-opacity duration-300"
                     style={{
                       backgroundImage: `
                         linear-gradient(90deg, cyan 1px, transparent 1px),
                         linear-gradient(0deg, cyan 1px, transparent 1px)
                       `,
                       backgroundSize: '15px 15px'
                     }}
                />

                {/* Phase number */}
                <div className="absolute top-4 right-4 text-5xl font-bold text-foreground/5 group/phase:text-cyan-400/10 transition-colors duration-300">
                  {phase.number}
                </div>

                {/* Icon */}
                <div className="mb-4">
                  <div className={cn(
                    "inline-flex items-center justify-center",
                    "w-12 h-12 rounded-lg transition-all duration-300",
                    "bg-foreground/5 border border-cyan-500/20 group/phase:border-cyan-400/40",
                    "group/phase:shadow-lg group/phase:shadow-cyan-500/10"
                  )}>
                    <phase.icon className={`w-6 h-6 transition-all duration-300 ${
                      phase.name === 'Discovery' ? 'text-cyber-blue group/phase:neon-glow-cyan' :
                      phase.name === 'Scope' ? 'text-tech-accent group/phase:neon-glow-blue' :
                      phase.name === 'Build' ? 'text-gradient-neon' :
                      phase.name === 'Launch' ? 'text-data-green' :
                      'text-foreground'
                    }`} />
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className={`text-xl font-semibold mb-2 ${
                    phase.name === 'Discovery' ? 'text-cyber-blue' :
                    phase.name === 'Scope' ? 'text-tech-accent' :
                    phase.name === 'Build' ? 'text-gradient-neon' :
                    phase.name === 'Launch' ? 'text-data-green' :
                    'text-foreground'
                  }`}>
                    {phase.name}
                  </h3>
                  
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 group/phase:border-cyan-400/30 group/phase:bg-cyan-500/15 mb-4 transition-all duration-300">
                    <span className="text-xs font-medium text-cyan-400 group/phase:text-cyan-300 transition-colors duration-300">
                      {phase.duration}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {phase.description}
                  </p>
                  
                  {/* Activities list */}
                  <ul className="space-y-2">
                    {phase.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-foreground/30 flex-shrink-0" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Corner indicators */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-cyan-400/0 group/phase:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-cyan-400/0 group/phase:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-cyan-400/0 group/phase:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-cyan-400/0 group/phase:border-cyan-400/60 transition-all duration-300"></div>

                {/* Arrow connector (only on desktop, not last item) */}
                {index < phases.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-cyan-400/20 group/phase:text-cyan-400/40 transition-colors duration-300" />
                  </div>
                )}
              </motion.div>
            </BlurFade>
          ))}
        </div>
        
        {/* Highlight box - Weekly demos */}
        <BlurFade delay={0.6} inView>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto max-w-3xl"
          >
            <div className={cn(
              "relative px-8 py-10 rounded-2xl overflow-hidden group/highlight",
              "bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent",
              "border border-cyan-500/20",
              "text-center transition-all duration-300"
            )}>
              {/* Cyber grid background */}
              <div className="absolute inset-0 opacity-5 group/highlight:opacity-10 transition-opacity duration-300"
                   style={{
                     backgroundImage: `
                       linear-gradient(90deg, cyan 1px, transparent 1px),
                       linear-gradient(0deg, cyan 1px, transparent 1px)
                     `,
                     backgroundSize: '30px 30px'
                   }}
              />

              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-cyan-400/30 group/highlight:border-cyan-400/60 rounded-tl-2xl transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-cyan-400/30 group/highlight:border-cyan-400/60 rounded-br-2xl transition-colors duration-300" />

              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                <span className="neon-glow-cyan">Demos semanales</span> y <span className="text-tech-accent">comunicación constante</span>
              </h3>
              
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                No esperamos al final para mostrar resultados. Cada viernes presentamos avances concretos, 
                recibimos feedback y ajustamos el rumbo. Tu proyecto, siempre visible y bajo control.
              </p>
            </div>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  )
}
