"use client"

import { motion } from "motion/react"
import { cn } from "~/lib/utils"
import { BlurFade } from "~/components/ui/blur-fade"
import { BorderBeam } from "~/components/ui/border-beam"
import { ShimmerButton } from "~/components/ui/shimmer-button"
import { ArrowRight, Calendar, Mail } from "lucide-react"

export function CtaSection() {
  return (
    <section 
      id="contacto"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Futuristic background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        {/* Subtle floating elements */}
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-cyan-500/2 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/5 w-96 h-96 bg-neon-cyan/1 rounded-full blur-[120px] animate-float" />

        {/* Cyber grid lines */}
        <div className="absolute inset-0 opacity-4">
          <div className="absolute inset-0"
               style={{
                 backgroundImage: `
                   linear-gradient(90deg, cyan 1px, transparent 1px),
                   linear-gradient(0deg, cyan 1px, transparent 1px)
                 `,
                 backgroundSize: '120px 120px'
               }}
          />
        </div>

        {/* Scanning lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/7 to-transparent opacity-35"
               style={{
                 top: '30%',
                 animation: 'scan 16s linear infinite'
               }}
          />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-blue/5 to-transparent opacity-25"
               style={{
                 top: '70%',
                 animation: 'scan 22s linear infinite'
               }}
          />
        </div>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BlurFade delay={0.1} inView>
          <div className="mx-auto max-w-4xl text-center">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <span className="inline-block text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                Comienza tu proyecto
              </span>
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              ¿Listo para{" "}
              <span className="relative text-gradient-neon">
                Transformar
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
              </span>
              {" "}tu idea en un producto real?
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto">
              Hablemos de tu proyecto. Sin compromiso, sin presión. Solo una conversación 
              para entender cómo podemos ayudarte a alcanzar tus objetivos.
            </p>
            
            {/* Main CTA Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className={cn(
                "relative mx-auto max-w-2xl overflow-hidden group/cta",
                "px-8 py-12 sm:px-12 sm:py-16",
                "rounded-2xl",
                "bg-gradient-to-br from-cyan-500/10 via-transparent to-secondary/20",
                "border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
              )}>
                {/* Cyber grid background */}
                <div className="absolute inset-0 opacity-5 group-hover/cta:opacity-10 transition-opacity duration-300"
                     style={{
                       backgroundImage: `
                         linear-gradient(90deg, cyan 1px, transparent 1px),
                         linear-gradient(0deg, cyan 1px, transparent 1px)
                       `,
                       backgroundSize: '30px 30px'
                     }}
                />

                {/* Corner indicators */}
                <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-cyan-400/0 group-hover/cta:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-cyan-400/0 group-hover/cta:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-cyan-400/0 group-hover/cta:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-cyan-400/0 group-hover/cta:border-cyan-400/60 transition-all duration-300"></div>

                {/* Border Beam effect with cyan color */}
                <BorderBeam
                  size={300}
                  duration={12}
                  delay={9}
                  className="from-transparent via-cyan-400/30 to-transparent"
                />
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                    Agenda una llamada de 30 minutos
                  </h3>
                  
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Discutamos tus necesidades, te mostraremos casos similares, 
                    y definiremos los próximos pasos para tu proyecto.
                  </p>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <ShimmerButton
                      className="shadow-2xl shadow-cyan-500/20"
                      background="linear-gradient(to right, rgb(6,182,212), rgb(34,211,238))"
                      onClick={() => window.open('https://calendly.com/veloxia/30min', '_blank')}
                    >
                      <span className="flex items-center gap-2 text-black font-medium">
                        <Calendar className="w-4 h-4" />
                        Agendar llamada
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </ShimmerButton>

                    <motion.a
                      href="mailto:hola@veloxia.pe"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={cn(
                        "inline-flex items-center gap-2 px-6 py-3",
                        "rounded-lg border border-cyan-500/30 hover:border-cyan-400/60",
                        "bg-cyan-500/10 hover:bg-cyan-500/20",
                        "text-cyan-300 hover:text-cyan-200",
                        "transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                      )}
                    >
                      <Mail className="w-4 h-4" />
                      Enviar email
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Alternative contact info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12"
            >
              <p className="text-sm text-muted-foreground">
                ¿Prefieres WhatsApp?{" "}
                <a
                  href="https://wa.me/51999999999"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +51 999 999 999
                </a>
              </p>

              <div className="mt-6 pt-6 border-t border-cyan-500/20">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-tech-accent">Tiempo de respuesta:</span> Menos de 24 horas
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="font-medium text-cyber-blue">Horario de atención:</span> Lun-Vie, 9am-6pm (GMT-5)
                </p>
              </div>
            </motion.div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}