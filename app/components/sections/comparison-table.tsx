"use client";

import { motion } from "motion/react";
import { X, Check } from "lucide-react";
import { cn } from "~/lib/utils";

interface ComparisonItem {
  label: string;
  vibeCoding: boolean;
  vibeEngineering: boolean;
}

const comparisonData: ComparisonItem[] = [
  {
    label: "IA solo para autocompletar código",
    vibeCoding: true,
    vibeEngineering: false,
  },
  {
    label: "IA en todo el ciclo de desarrollo",
    vibeCoding: false,
    vibeEngineering: true,
  },
  {
    label: "Metodología documentada y replicable",
    vibeCoding: false,
    vibeEngineering: true,
  },
  {
    label: "Visión de producto completa",
    vibeCoding: false,
    vibeEngineering: true,
  },
  {
    label: "Solo código, sin proceso",
    vibeCoding: true,
    vibeEngineering: false,
  },
  {
    label: "Demos semanales y comunicación constante",
    vibeCoding: false,
    vibeEngineering: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

function ComparisonCard({
  title,
  isPositive,
  items,
  delay = 0,
}: {
  title: string;
  isPositive: boolean;
  items: { label: string; included: boolean }[];
  delay?: number;
}) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      className={cn(
        "relative rounded-2xl border p-6 sm:p-8",
        "bg-secondary/50 backdrop-blur-sm",
        isPositive
          ? "border-foreground/20 hover:border-foreground/40"
          : "border-border hover:border-border/80",
        "transition-colors duration-300",
      )}
    >
      {/* Glow effect for positive card */}
      {isPositive && (
        <div className="absolute inset-0 -z-10 rounded-2xl bg-foreground/5 blur-xl" />
      )}

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-full",
            isPositive
              ? "bg-foreground text-background"
              : "bg-muted-foreground/20 text-muted-foreground",
          )}
        >
          {isPositive ? <Check className="size-5" /> : <X className="size-5" />}
        </div>
        <h3
          className={cn(
            "text-xl font-semibold",
            isPositive ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {title}
        </h3>
      </div>

      {/* Items */}
      <motion.ul
        className="space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1, delayChildren: delay + 0.2 }}
      >
        {items.map((item, index) => (
          <motion.li
            key={index}
            variants={itemVariants}
            className="flex items-start gap-3"
          >
            <span
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-xs",
                item.included
                  ? isPositive
                    ? "bg-foreground/10 text-foreground"
                    : "bg-muted-foreground/10 text-muted-foreground"
                  : "bg-transparent",
              )}
            >
              {item.included &&
                (isPositive ? (
                  <Check className="size-3" />
                ) : (
                  <X className="size-3" />
                ))}
            </span>
            <span
              className={cn(
                "text-sm leading-relaxed",
                item.included
                  ? isPositive
                    ? "text-foreground"
                    : "text-muted-foreground"
                  : "text-muted-foreground/50 line-through",
              )}
            >
              {item.label}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

export function ComparisonTable() {
  const vibeCodingItems = comparisonData.map((item) => ({
    label: item.label,
    included: item.vibeCoding,
  }));

  const vibeEngineeringItems = comparisonData.map((item) => ({
    label: item.label,
    included: item.vibeEngineering,
  }));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ComparisonCard
        title="Vibe Coding"
        isPositive={false}
        items={vibeCodingItems}
        delay={0}
      />
      <ComparisonCard
        title="Vibe Engineering"
        isPositive={true}
        items={vibeEngineeringItems}
        delay={0.15}
      />
    </div>
  );
}
