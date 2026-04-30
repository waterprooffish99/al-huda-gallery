/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Al Huda Gallery Brand Colors
        // Inspired by traditional Balochi dress embroidery and cultural aesthetics

        // Primary Brand Colors
        brand: {
          // Deep burgundy - represents elegance and tradition
          primary: {
            50: '#fef2f3',
            100: '#fde6e7',
            200: '#fbd0d5',
            300: '#f7aab2',
            400: '#f27a8a',
            500: '#e63950',
            600: '#d31e3a',
            700: '#b01530',
            800: '#93152d',
            900: '#7d162b',
          },
          // Rich emerald - represents prosperity and nature
          secondary: {
            50: '#f0fdf5',
            100: '#dcfce8',
            200: '#bbf7d1',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
          },
          // Golden amber - represents luxury and celebration
          accent: {
            50: '#fffbeb',
            100: '#fef3c7',
            200: '#fde68a',
            300: '#fcd34d',
            400: '#fbbf24',
            500: '#f59e0b',
            600: '#d97706',
            700: '#b45309',
            800: '#92400e',
            900: '#78350f',
          },
        },

        // Neutral Colors (for backgrounds, text, borders)
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      fontFamily: {
        // Arabic/Urdu compatible fonts
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'sans-serif',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
          'Noto Color Emoji',
        ],
        arabic: ['Noto Naskh Arabic', 'Arial', 'sans-serif'],
        urdu: ['Noto Nastaliq Urdu', 'Arial', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};