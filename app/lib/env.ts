// Type-safe environment variables
export const env = {
  calendlyUrl: import.meta.env.VITE_CALENDLY_URL || '#contacto',
  methodologyUrl: import.meta.env.VITE_METHODOLOGY_URL || '#metodologia',
} as const
