/**
 * Brand Constants - Al Huda Gallery
 *
 * Centralized brand configuration including colors, typography, and assets.
 * This ensures consistency across the entire application.
 */

export const BRAND = {
  name: 'Al Huda Gallery',
  tagline: "Women's Balochi Dresses",
  description: 'Authentic Balochi dresses for women - Traditional and modern designs',

  // Brand Colors (matching Tailwind config)
  colors: {
    primary: {
      main: '#d31e3a',      // brand-primary-600
      light: '#f27a8a',     // brand-primary-400
      dark: '#b01530',      // brand-primary-700
    },
    secondary: {
      main: '#16a34a',      // brand-secondary-600
      light: '#4ade80',     // brand-secondary-400
      dark: '#15803d',      // brand-secondary-700
    },
    accent: {
      main: '#f59e0b',      // brand-accent-500
      light: '#fbbf24',     // brand-accent-400
      dark: '#d97706',      // brand-accent-600
    },
  },

  // Typography
  fonts: {
    primary: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    arabic: 'Noto Naskh Arabic, Arial, sans-serif',
    urdu: 'Noto Nastaliq Urdu, Arial, sans-serif',
  },

  // Logo paths (to be updated when actual logo is added)
  logo: {
    main: '/images/logo.svg',
    icon: '/images/logo-icon.svg',
    white: '/images/logo-white.svg',
  },

  // Social media
  social: {
    whatsapp: '',  // To be filled with actual WhatsApp number
    instagram: '', // To be filled with actual Instagram handle
    facebook: '',  // To be filled with actual Facebook page
  },
} as const;

// Export individual color palettes for easy access
export const PRIMARY_COLOR = BRAND.colors.primary.main;
export const SECONDARY_COLOR = BRAND.colors.secondary.main;
export const ACCENT_COLOR = BRAND.colors.accent.main;
