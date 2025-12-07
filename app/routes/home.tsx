import type { Route } from "./+types/home";
import { Navbar } from "~/components/navbar/navbar";
import { HeroSection } from "~/components/hero/hero-section";
import { VibeEngineeringSection } from "~/components/sections/vibe-engineering-section";
import { ServicesSection } from "~/components/sections/services-section";
import { ProductsSection } from "~/components/sections/products-section";
import { ComoTrabajamosSection } from "~/components/sections/como-trabajamos-section";
import { StackSection } from "~/components/sections/stack-section";
import { CtaSection } from "~/components/sections/cta-section";
import { Footer } from "~/components/sections/footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Veloxia - Vibe Engineering" },
    {
      name: "description",
      content:
        "IA en todo el ciclo de desarrollo, no solo en el código. Consultoría, conferencias y capacitación.",
    },
  ];
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
        <ComoTrabajamosSection />
        <StackSection />
        <VibeEngineeringSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
