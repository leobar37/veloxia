// Type-safe environment variables
export const env = {
  calendlyUrl: import.meta.env.VITE_CALENDLY_URL || '#contacto',
  methodologyUrl: import.meta.env.VITE_METHODOLOGY_URL || '#productos',
  theElenaUrl: import.meta.env.VITE_THEELENA_URL || 'https://theelena.me',
  gymSpaceUrl: import.meta.env.VITE_GYMSPACE_URL || 'https://gym-space.com',
} as const
