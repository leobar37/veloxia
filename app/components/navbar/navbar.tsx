"use client"

import { Link } from "react-router"
import { motion } from "motion/react"
import { cn } from "~/lib/utils"
import { Logo } from "~/components/ui/logo"
import { Button } from "~/components/ui/button"
import { MobileMenu } from "./mobile-menu"
import { env } from "~/lib/env"

const navLinks = [
  { href: "#metodologia", label: "Metodología" },
  { href: "#servicios", label: "Servicios" },
  { href: "#productos", label: "Productos" },
  { href: "#como-trabajamos", label: "Cómo Trabajamos" },
]

export function Navbar() {
  const handleCalendlyClick = () => {
    window.open(env.calendlyUrl, '_blank')
  }

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 h-16"
    >
      {/* Blur background */}
      <div className={cn(
        "absolute inset-0",
        "backdrop-blur-xl bg-background/80",
        "border-b border-border/50"
      )} />
      
      {/* Content */}
      <nav className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-full">
          {/* Logo + Brand */}
          <Link to="/" className="flex items-center gap-3">
            <Logo size="sm" className="text-foreground" />
            <span className="font-semibold text-lg text-foreground">
              Veloxia
            </span>
          </Link>
          
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium text-muted-foreground",
                  "hover:text-foreground transition-colors duration-200",
                  "relative after:absolute after:bottom-0 after:left-0",
                  "after:h-px after:w-0 after:bg-foreground",
                  "after:transition-all after:duration-300",
                  "hover:after:w-full"
                )}
              >
                {link.label}
              </a>
            ))}
          </div>
          
          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button 
              size="sm"
              onClick={handleCalendlyClick}
            >
              Contacto
            </Button>
          </div>
          
          {/* Mobile Menu */}
          <MobileMenu />
        </div>
      </nav>
    </motion.header>
  )
}
