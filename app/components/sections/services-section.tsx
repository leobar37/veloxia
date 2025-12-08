"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "../../../hooks/use-outside-click";
import { env } from "~/lib/env";

interface ServiceCard {
  title: string;
  description: string;
  src: string;
  icon: string;
  ctaText: string;
  ctaLink: string;
  content: () => React.ReactNode;
}

const services: ServiceCard[] = [
  {
    icon: "💻",
    title: "Desarrollo de Software",
    description: "Construcción de productos a medida con IA integrada",
    src: "/consultoria.jpg",
    ctaText: "Agendar Consultoría",
    ctaLink: env.calendlyUrl,
    content: () => (
      <div className="space-y-4 text-neutral-300">
        <p>
          <strong className="text-foreground">Construimos tu producto de software de inicio a fin</strong>, aplicando
          <span className="text-gradient-neon"> Vibe Engineering</span> para integrar <span className="text-tech-accent">IA</span> en cada fase del desarrollo.
        </p>

        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-cyber-blue mb-1">
              🎯 De la idea al producto en producción
            </h4>
            <p className="text-sm">
              No solo asesoramos, <strong className="text-foreground">desarrollamos el producto completo</strong>:
              arquitectura, <span className="text-cyan-400">frontend</span>, <span className="text-cyan-400">backend</span>, integraciones, deployment y monitoring.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-tech-accent mb-1">
              🚀 MVPs en 4-6 semanas, productos completos en 2-3 meses
            </h4>
            <p className="text-sm">
              Aplicamos Vibe Engineering para <span className="text-data-green">acelerar desarrollo</span> sin sacrificar calidad.
              Demos semanales, comunicación constante, entregas iterativas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-cyber-blue mb-1">
              🔧 Stack moderno y battle-tested
            </h4>
            <p className="text-sm">
              React/Next.js, TypeScript, Tailwind, Supabase/Firebase, Vercel/Railway.
              Desarrollo acelerado con <span className="text-gradient-neon">Cursor, Claude, v0.dev, Lovable</span>.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-tech-accent mb-1">
              🤝 Equipo dedicado que entiende tu negocio
            </h4>
            <p className="text-sm">
              No somos una agencia genérica. Trabajamos contigo como <span className="text-cyan-400">co-founders técnicos</span>,
              entendiendo el problema de negocio antes de escribir código.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-cyan-500/20">
          <p className="text-sm font-medium text-foreground">
            ✨ Ideal para: <span className="text-cyan-400">Startups</span> que necesitan su primer producto, empresas que quieren
            modernizar sistemas legacy, founders no-técnicos con una idea validada.
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: "🎤",
    title: "Conferencias",
    description: "Charlas sobre herramientas de IA",
    src: "/conferencia-1.jpg",
    ctaText: "Solicitar Conferencia",
    ctaLink: env.calendlyUrl,
    content: () => (
      <div className="space-y-4 text-neutral-300">
        <p>
          Llevamos a tu equipo u organización <span className="text-cyber-blue">charlas técnicas</span> y motivacionales
          sobre cómo aprovechar la <span className="text-tech-accent">IA</span> en el desarrollo de software.
        </p>

        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-cyber-blue mb-1">
              🧠 De Vibe Coding a <span className="text-gradient-neon">Vibe Engineering</span>
            </h4>
            <p className="text-sm">
              La evolución de la programación con IA: cómo pasar de copiar código
              generado a <span className="text-data-green">diseñar sistemas completos</span> asistidos por agentes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-tech-accent mb-1">
              ⚡ Herramientas que debes conocer en 2025
            </h4>
            <p className="text-sm">
              <span className="text-gradient-neon">Cursor, Claude, v0.dev, Lovable, Bolt.new</span>, Vercel AI SDK: demos
              en vivo mostrando cómo <span className="text-data-green">acelerar tu flujo de trabajo 10x</span>.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-cyber-blue mb-1">
              🎯 Casos de uso reales y lecciones aprendidas
            </h4>
            <p className="text-sm">
              Desde productos exitosos hasta errores comunes al integrar IA.
              Compartimos nuestra experiencia construyendo <span className="text-cyan-400">TheElena.me</span> y más.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-cyan-500/20">
          <p className="text-sm font-medium text-foreground">
            🎪 Formatos: <span className="text-cyan-400">Keynotes</span>, workshops técnicos, paneles de discusión.
            Presencial o remoto.
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: "📚",
    title: "Capacitación",
    description: "Workshops para equipos de desarrollo",
    src: "/capacitacion.jpg",
    ctaText: "Agendar Capacitación",
    ctaLink: env.calendlyUrl,
    content: () => (
      <div className="space-y-4 text-neutral-300">
        <p>
          Programas de <span className="text-cyber-blue">capacitación práctica</span> para que tu equipo domine las
          herramientas de IA y aplique <span className="text-gradient-neon">Vibe Engineering</span> desde el día uno.
        </p>

        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-cyber-blue mb-1">
              🛠️ Hands-on con herramientas modernas
            </h4>
            <p className="text-sm">
              Sesiones prácticas de 4-8 horas donde tu equipo aprende a usar
              <span className="text-gradient-neon"> Cursor, GitHub Copilot, Claude Projects</span>, y workflow con agentes IA.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-tech-accent mb-1">
              📐 <span className="text-data-green">Prompt Engineering</span> para desarrolladores
            </h4>
            <p className="text-sm">
              Técnicas avanzadas de prompt engineering aplicadas a <span className="text-cyan-400">arquitectura</span>,
              code review, <span className="text-cyan-400">testing</span>, y documentación automatizada.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-cyber-blue mb-1">
              🔄 Integración en tu pipeline existente
            </h4>
            <p className="text-sm">
              Ayudamos a tu equipo a integrar IA en su flujo actual: desde el
              diseño de features hasta <span className="text-data-green">CI/CD</span> y monitoreo automatizado.
            </p>
          </div>
        </div>

        <div className="pt-2 border-t border-cyan-500/20">
          <p className="text-sm font-medium text-foreground">
            🎓 Programas personalizados según el nivel de tu equipo: <span className="text-cyan-400">junior</span>, <span className="text-tech-accent">mid</span>, <span className="text-data-green">senior</span>.
          </p>
        </div>
      </div>
    ),
  },
];

export function ServicesSection() {
  const [active, setActive] = useState<ServiceCard | null>(null);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <section id="servicios" className="relative py-24 bg-black overflow-hidden">
      {/* Futuristic background */}
      <div className="absolute inset-0 -z-10">
        {/* Subtle floating elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/2 rounded-full blur-[140px] animate-float" />
        <div className="absolute bottom-1/3 left-1/5 w-80 h-80 bg-neon-blue/1.5 rounded-full blur-[120px] animate-float-delayed" />

        {/* Cyber grid lines */}
        <div className="absolute inset-0 opacity-3">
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
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/6 to-transparent opacity-30"
               style={{
                 top: '35%',
                 animation: 'scan 14s linear infinite'
               }}
          />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/4 to-transparent opacity-20"
               style={{
                 top: '65%',
                 animation: 'scan 20s linear infinite'
               }}
          />
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Cómo te podemos <span className="text-cyan-400">ayudar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-neutral-400"
          >
            Construimos software de alta calidad, capacitamos equipos, y compartimos 
            conocimiento sobre cómo aprovechar la IA en desarrollo.
          </motion.p>
        </div>

        {/* Expandable Cards Grid */}
        <div className="relative">
          <AnimatePresence>
            {active && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {active ? (
              <div className="fixed inset-0 grid place-items-center z-50 p-4">
                <motion.button
                  key={`button-${active.title}-${id}`}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.05 } }}
                  className="flex absolute top-4 right-4 lg:hidden items-center justify-center bg-neutral-800 rounded-full h-10 w-10 hover:bg-neutral-700 transition-colors z-10"
                  onClick={() => setActive(null)}
                >
                  <CloseIcon />
                </motion.button>

                <motion.div
                  layoutId={`card-${active.title}-${id}`}
                  ref={ref}
                  className="w-full max-w-2xl h-full md:h-fit md:max-h-[90%] flex flex-col bg-secondary/30 sm:rounded-3xl overflow-hidden shadow-2xl border border-cyan-500/20"
                >
                  {/* Cyber grid overlay for modal */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none"
                       style={{
                         backgroundImage: `
                           linear-gradient(90deg, cyan 1px, transparent 1px),
                           linear-gradient(0deg, cyan 1px, transparent 1px)
                         `,
                         backgroundSize: '20px 20px'
                       }}
                  />

                  {/* Corner indicators for modal */}
                  <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-cyan-400/60"></div>
                  <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-cyan-400/60"></div>
                  <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-cyan-400/60"></div>
                  <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-cyan-400/60"></div>
                  {/* Expanded Card Image */}
                  <motion.div layoutId={`image-${active.title}-${id}`}>
                    <img
                      src={active.src}
                      alt={active.title}
                      className="w-full h-72 lg:h-80 sm:rounded-tr-3xl sm:rounded-tl-3xl object-cover"
                    />
                  </motion.div>

                  {/* Expanded Card Content */}
                  <div className="flex-1 overflow-auto">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 p-6 border-b border-neutral-800">
                      <div>
                        <motion.div
                          layoutId={`icon-${active.title}-${id}`}
                          className="text-4xl mb-2"
                        >
                          {active.icon}
                        </motion.div>
                        <motion.h3
                          layoutId={`title-${active.title}-${id}`}
                          className="font-bold text-2xl text-white"
                        >
                          {active.title}
                        </motion.h3>
                        <motion.p
                          layoutId={`description-${active.description}-${id}`}
                          className="text-neutral-400 text-base mt-1"
                        >
                          {active.description}
                        </motion.p>
                      </div>

                      <motion.a
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        href={active.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 px-6 py-3 text-sm rounded-full font-bold bg-gradient-cyber text-foreground border border-cyan-500/30 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
                      >
                        {active.ctaText}
                      </motion.a>
                    </div>

                    <div className="p-6">
                      <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-sm md:text-base"
                      >
                        {active.content()}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : null}
          </AnimatePresence>

          {/* Cards Grid (Collapsed State) */}
          <motion.ul
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {services.map((card) => (
              <motion.li
                layoutId={`card-${card.title}-${id}`}
                key={card.title}
                onClick={() => setActive(card)}
                className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer bg-secondary/30 hover:bg-cyan-500/10 transition-all duration-300 border border-cyan-500/20 hover:border-cyan-400/40"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {/* Cyber grid overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-300"
                     style={{
                       backgroundImage: `
                         linear-gradient(90deg, cyan 1px, transparent 1px),
                         linear-gradient(0deg, cyan 1px, transparent 1px)
                       `,
                       backgroundSize: '15px 15px'
                     }}
                />

                {/* Corner indicators */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300"></div>
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300"></div>
                {/* Card Image */}
                <motion.div 
                  layoutId={`image-${card.title}-${id}`}
                  className="relative aspect-[4/3] overflow-hidden"
                >
                  <img
                    src={card.src}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  
                  {/* Icon on image */}
                  <motion.div
                    layoutId={`icon-${card.title}-${id}`}
                    className="absolute top-4 left-4 text-4xl drop-shadow-lg group-hover:text-cyan-300 transition-colors duration-300"
                  >
                    {card.icon}
                  </motion.div>
                </motion.div>

                {/* Card Text */}
                <div className="p-6 flex flex-col gap-2">
                  <motion.h3
                    layoutId={`title-${card.title}-${id}`}
                    className="font-bold text-xl text-foreground group-hover:text-cyan-300 transition-colors duration-300"
                  >
                    {card.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${card.description}-${id}`}
                    className="text-muted-foreground text-sm"
                  >
                    {card.description}
                  </motion.p>

                  <div className="mt-2 text-sm text-muted-foreground group-hover:text-cyan-400 transition-colors duration-300">
                    Clic para ver más →
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

const CloseIcon = () => {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.05 } }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-white"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};
