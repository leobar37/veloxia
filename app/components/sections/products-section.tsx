"use client";

import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "motion/react";

interface Product {
  title: string;
  description: string;
  link: string;
  thumbnail: string;
}

const products: Product[] = [
  {
    title: "TheElena.me",
    description: "Sistema POS para restaurantes con gestión integral",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "Plataforma de gestión para gimnasios y centros deportivos",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  // Duplicate to fill 15 items for parallax effect
  {
    title: "TheElena.me",
    description: "Sistema POS para restaurantes",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "Gestión integral de gimnasios",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  {
    title: "TheElena.me",
    description: "Punto de venta moderno",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "Control de membresías y clases",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  {
    title: "TheElena.me",
    description: "Dashboard para restaurantes",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "Reservas y pagos online",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  {
    title: "TheElena.me",
    description: "Inventario y cocina",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "App móvil para miembros",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  {
    title: "TheElena.me",
    description: "Reportes en tiempo real",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "Analytics y métricas",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  {
    title: "TheElena.me",
    description: "Multi-sucursal y franquicias",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
  {
    title: "Gym-Space.com",
    description: "Integración con wearables",
    link: "https://gym-space.com",
    thumbnail: "/gymspace-screenshot.png",
  },
  {
    title: "TheElena.me",
    description: "Delivery y take-away",
    link: "https://theelena.me",
    thumbnail: "/theelena-screenshot.png",
  },
];

export function ProductsSection() {
  return (
    <section id="productos" className="relative bg-black">
      <HeroParallax products={products} />
    </section>
  );
}

function HeroParallax({ products }: { products: Product[] }) {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 500]),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="h-[300vh] py-40 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      {/* Header */}
      <div className="max-w-7xl relative mx-auto py-20 md:py-40 px-4 w-full left-0 top-0">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-7xl font-bold text-foreground mb-6"
        >
          Productos Propios
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-2xl text-lg md:text-xl text-muted-foreground"
        >
          No solo construimos para otros, también creamos lo nuestro.
          Productos SaaS diseñados con <span className="text-gradient-neon font-semibold">Vibe Engineering</span>, desde el <span className="text-cyber-blue">concepto</span> hasta <span className="text-tech-accent">producción</span>.
        </motion.p>
      </div>

      {/* Parallax Grid */}
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={`${product.title}-${idx}`}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-20 space-x-20">
          {secondRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={`${product.title}-${idx}`}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20">
          {thirdRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={`${product.title}-${idx}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function ProductCard({
  product,
  translate,
}: {
  product: Product;
  translate: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      className="group/product h-96 w-[30rem] relative shrink-0"
    >
      <a
        href={product.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block group-hover/product:shadow-2xl"
      >
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-cover object-left-top absolute h-full w-full inset-0 rounded-xl border border-cyan-500/30 transition-all duration-300 group-hover/product:border-cyan-400"
          alt={product.title}
        />
      </a>

      {/* Cyber grid overlay */}
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-20 pointer-events-none rounded-xl transition-opacity duration-300"
           style={{
             backgroundImage: `
               linear-gradient(90deg, cyan 1px, transparent 1px),
               linear-gradient(0deg, cyan 1px, transparent 1px)
             `,
             backgroundSize: '20px 20px'
           }}
      />

      {/* Futuristic hover overlay */}
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-90 bg-gradient-to-t from-black/95 via-black/50 to-transparent pointer-events-none rounded-xl transition-all duration-300"></div>

      {/* Scan line effect on hover */}
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-100 pointer-events-none rounded-xl overflow-hidden transition-opacity duration-300">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
             style={{
               animation: 'scan 2s linear infinite'
             }}
        />
      </div>

      {/* Title and description on hover */}
      <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover/product:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/product:translate-y-0">
        <h3 className={`${product.title === 'TheElena.me' ? 'neon-glow-cyan' : 'neon-glow-blue'} font-bold text-xl mb-1`}>
          {product.title}
        </h3>
        <p className="text-neutral-300 text-sm">
          {product.description}
        </p>
      </div>

      {/* Corner indicators */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400 opacity-0 group-hover/product:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400 opacity-0 group-hover/product:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400 opacity-0 group-hover/product:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400 opacity-0 group-hover/product:opacity-100 transition-opacity duration-300"></div>
    </motion.div>
  );
}
