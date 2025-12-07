"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { Button } from "~/components/ui/button"
import { BlurFade } from "~/components/ui/blur-fade"
import { TypingAnimation } from "~/components/ui/typing-animation"
import { Meteors } from "~/components/ui/meteors"
import { AnimatedLogo } from "./animated-logo"
import { env } from "~/lib/env"

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  
  // Parallax scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  // Parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const logoY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const handleCalendlyClick = () => {
    window.open(env.calendlyUrl, '_blank')
  }

  const handleMethodologyClick = () => {
    // Abrir productos en nuevas pestañas
    window.open(env.theElenaUrl, '_blank')
    window.open(env.gymSpaceUrl, '_blank')
  }

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle floating orbs - grayscale */}
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-white/[0.02] rounded-full blur-[100px] animate-float-delayed" />
      </div>
      
      {/* Meteors Layer */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <Meteors 
          number={25}
          minDelay={0.1}
          maxDelay={1}
          minDuration={1.5}
          maxDuration={4}
          angle={215}
          className="!bg-white"
        />
      </motion.div>
      
      {/* Content */}
      <motion.div 
        style={{ opacity: contentOpacity }}
        className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Logo Animado con Parallax */}
        <motion.div style={{ y: logoY }}>
          <BlurFade delay={0.2} inView>
            <div className="flex justify-center mb-8">
              <AnimatedLogo size="xl" className="text-foreground" />
            </div>
          </BlurFade>
        </motion.div>
        
        {/* Headline con Typewriter */}
        <div className="mb-6">
          <TypingAnimation
            className="hero-headline text-foreground"
            delay={800}
            duration={80}
          >
            Desarrollo de Software con IA
          </TypingAnimation>
        </div>
        
        {/* Subheadline */}
        <BlurFade delay={2.5} inView>
          <p className="hero-subheadline max-w-3xl mx-auto mb-4">
            Somos Veloxia. Construimos productos digitales de alta calidad integrando IA en todo el ciclo de desarrollo — desde la concepción hasta el lanzamiento.
          </p>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Consultoría • Conferencias • Capacitación
          </p>
        </BlurFade>
        
        {/* CTAs */}
        <BlurFade delay={3.0} inView>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button 
              size="lg"
              onClick={handleCalendlyClick}
            >
              Agenda una llamada
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleMethodologyClick}
            >
              Ver productos
            </Button>
          </div>
        </BlurFade>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.5, duration: 0.5 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
