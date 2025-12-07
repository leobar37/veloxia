"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X } from "lucide-react"
import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import { env } from "~/lib/env"

const navLinks = [
  { href: "#metodologia", label: "Metodología" },
  { href: "#servicios", label: "Servicios" },
  { href: "#productos", label: "Productos" },
  { href: "#como-trabajamos", label: "Cómo Trabajamos" },
]

// Variants para staggered animation
const menuVariants = {
  closed: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    }
  },
  open: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
}

const linkVariants = {
  closed: { 
    opacity: 0, 
    y: 20,
    filter: "blur(10px)"
  },
  open: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const
    }
  }
}

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const handleCalendlyClick = () => {
    setIsOpen(false)
    window.open(env.calendlyUrl, '_blank')
  }

  return (
    <>
      {/* Hamburger / X button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 md:hidden p-2"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6 text-foreground" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="h-6 w-6 text-foreground" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Full-screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "fixed inset-0 z-40 md:hidden",
              "bg-background/95 backdrop-blur-xl",
              "flex flex-col items-center justify-center"
            )}
          >
            {/* Nav links */}
            <motion.nav
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center gap-8"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  variants={linkVariants}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-3xl font-semibold text-foreground",
                    "hover:text-muted-foreground transition-colors"
                  )}
                >
                  {link.label}
                </motion.a>
              ))}
              
              {/* CTA Button */}
              <motion.div variants={linkVariants}>
                <Button 
                  size="lg" 
                  className="mt-4"
                  onClick={handleCalendlyClick}
                >
                  Agenda una llamada
                </Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
