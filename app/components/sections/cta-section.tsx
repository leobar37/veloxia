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
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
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
              <span className="relative">
                Transformar
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/50 to-transparent" />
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
                "relative mx-auto max-w-2xl",
                "px-8 py-12 sm:px-12 sm:py-16",
                "rounded-2xl",
                "bg-gradient-to-br from-secondary/30 to-secondary/10",
                "border border-border/50"
              )}>
                {/* Border Beam effect */}
                <BorderBeam 
                  size={300} 
                  duration={12} 
                  delay={9}
                  className="from-transparent via-foreground/20 to-transparent"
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
                      className="shadow-2xl"
                      background="linear-gradient(to right, rgb(255,255,255), rgb(255,255,255))"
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
                        "rounded-lg border border-border/50",
                        "bg-secondary/20 hover:bg-secondary/30",
                        "text-foreground hover:text-foreground",
                        "transition-all duration-300"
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
                  className="text-foreground hover:text-foreground/80 transition-colors underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +51 999 999 999
                </a>
              </p>
              
              <div className="mt-6 pt-6 border-t border-border/30">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium">Tiempo de respuesta:</span> Menos de 24 horas
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="font-medium">Horario de atención:</span> Lun-Vie, 9am-6pm (GMT-5)
                </p>
              </div>
            </motion.div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}