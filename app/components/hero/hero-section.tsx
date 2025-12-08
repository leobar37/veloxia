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
        {/* Futuristic floating orbs with neon accents */}
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-cyber opacity-10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-gradient-neon opacity-8 rounded-full blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] animate-pulse-slow" />

        {/* Cyber grid lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(90deg, cyan 1px, transparent 1px),
              linear-gradient(0deg, cyan 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px)'
          }} />
        </div>

        {/* Scanning lines */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30 animate-pulse"
               style={{ top: '20%', animation: 'scan 4s linear infinite' }} />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-20"
               style={{ top: '60%', animation: 'scan 6s linear infinite' }} />
        </div>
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
          className="!bg-gradient-to-r from-cyan-400 to-blue-500"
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
            Somos <span className="neon-glow-cyan font-semibold">Veloxia</span>. Construimos productos digitales de alta calidad integrando <span className="text-gradient-neon font-medium">IA</span> en todo el ciclo de desarrollo — desde la concepción hasta el lanzamiento.
          </p>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            <span className="text-cyber-blue">Consultoría</span> • <span className="text-tech-accent">Conferencias</span> • <span className="text-data-green">Capacitación</span>
          </p>
        </BlurFade>
        
        {/* CTAs */}
        <BlurFade delay={3.0} inView>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button
              size="lg"
              onClick={handleCalendlyClick}
              className="bg-gradient-cyber hover:opacity-90 transition-all duration-300 border-0 text-white font-medium shadow-lg shadow-cyan-500/20"
            >
              Agenda una llamada
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleMethodologyClick}
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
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
