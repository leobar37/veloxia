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
              Nuestro proceso
            </motion.span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Cómo{" "}
              <span className="relative">
                Trabajamos
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/50 to-transparent" />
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
                  "relative h-full flex flex-col",
                  "p-6 rounded-xl",
                  "bg-secondary/30 border border-border/50",
                  "hover:border-border transition-colors duration-300"
                )}
              >
                {/* Phase number */}
                <div className="absolute top-4 right-4 text-5xl font-bold text-foreground/5">
                  {phase.number}
                </div>
                
                {/* Icon */}
                <div className="mb-4">
                  <div className={cn(
                    "inline-flex items-center justify-center",
                    "w-12 h-12 rounded-lg",
                    "bg-foreground/5 border border-border/30"
                  )}>
                    <phase.icon className="w-6 h-6 text-foreground" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {phase.name}
                  </h3>
                  
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-foreground/5 border border-border/30 mb-4">
                    <span className="text-xs font-medium text-muted-foreground">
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
                
                {/* Arrow connector (only on desktop, not last item) */}
                {index < phases.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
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
              "relative px-8 py-10 rounded-2xl",
              "bg-gradient-to-br from-foreground/[0.03] to-transparent",
              "border border-border/50",
              "text-center"
            )}>
              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-foreground/10 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-foreground/10 rounded-br-2xl" />
              
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Demos semanales y comunicación constante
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
