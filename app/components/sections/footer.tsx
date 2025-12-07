"use client"

import { motion } from "motion/react"
import { cn } from "~/lib/utils"
import { Logo } from "~/components/ui/logo"
import { 
  Github as GithubIcon, 
  Twitter as TwitterIcon, 
  Linkedin as LinkedinIcon, 
  Mail, 
  MapPin,
  ExternalLink
} from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/veloxia",
    icon: GithubIcon,
    color: "hover:text-white"
  },
  {
    name: "Twitter",
    href: "https://twitter.com/veloxia",
    icon: TwitterIcon,
    color: "hover:text-sky-400"
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/veloxia",
    icon: LinkedinIcon,
    color: "hover:text-blue-400"
  }
]

const footerLinks = [
  {
    title: "Servicios",
    links: [
      { name: "Consultoría", href: "#servicios" },
      { name: "Conferencias", href: "#servicios" },
      { name: "Capacitación", href: "#servicios" }
    ]
  },
  {
    title: "Empresa",
    links: [
      { name: "Vibe Engineering", href: "#vibe-engineering" },
      { name: "Productos", href: "#productos" },
      { name: "Cómo trabajamos", href: "#como-trabajamos" }
    ]
  },
  {
    title: "Contacto",
    links: [
      { name: "hola@veloxia.pe", href: "mailto:hola@veloxia.pe" },
      { name: "Agendar llamada", href: "#contacto" },
      { name: "WhatsApp", href: "https://wa.me/51999999999" }
    ]
  }
]

interface SocialIconProps {
  href: string
  icon: any
  name: string
  color: string
}

function SocialIcon({ href, icon: Icon, name, color }: SocialIconProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "flex items-center justify-center w-10 h-10 rounded-lg",
        "bg-secondary/20 border border-border/30",
        "text-muted-foreground transition-colors duration-300",
        color
      )}
    >
      <Icon className="w-5 h-5" />
    </motion.a>
  )
}

export function Footer() {
  return (
    <footer className="relative border-t border-border/30 bg-secondary/10">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand section */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Logo size="sm" />
                    <span className="text-xl font-bold text-foreground">Veloxia</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Vibe Engineering: IA en todo el ciclo de desarrollo, no solo en el código.
                  </p>
                </div>
                
                {/* Social links */}
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <SocialIcon
                      key={social.name}
                      href={social.href}
                      icon={social.icon}
                      name={social.name}
                      color={social.color}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
            
            {/* Links sections */}
            {footerLinks.map((section, sectionIndex) => (
              <div key={section.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: sectionIndex * 0.1 }}
                >
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <motion.a
                          href={link.href}
                          whileHover={{ x: 4 }}
                          className={cn(
                            "flex items-center gap-1 text-sm text-muted-foreground",
                            "hover:text-foreground transition-colors duration-200",
                            link.href.startsWith('http') || link.href.startsWith('mailto:') ? "inline-flex" : ""
                          )}
                          {...(link.href.startsWith('http') || link.href.startsWith('mailto:') ? {
                            target: "_blank",
                            rel: "noopener noreferrer"
                          } : {})}
                        >
                          {link.name}
                          {(link.href.startsWith('http') || link.href.startsWith('mailto:')) && (
                            <ExternalLink className="w-3 h-3" />
                          )}
                        </motion.a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-border/30 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-between items-center gap-4"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Lima, Perú</span>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © 2024 Veloxia. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a 
                href="mailto:hola@veloxia.pe" 
                className="flex items-center gap-1 hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                hola@veloxia.pe
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}