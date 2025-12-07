import { cn } from "~/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeMap = {
  sm: "h-8 w-8",    // 32px - navbar
  md: "h-12 w-12",  // 48px - footer
  lg: "h-16 w-16",  // 64px - hero
  xl: "h-24 w-24",  // 96px - hero grande
}

export function Logo({ size = "md", className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeMap[size], className)}
    >
      {/* "V" estilizada */}
      <path
        d="M22 25 L50 85 L66 53"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dot (IA/innovación) */}
      <circle cx="80" cy="25" r="7" fill="currentColor" />
    </svg>
  )
}
