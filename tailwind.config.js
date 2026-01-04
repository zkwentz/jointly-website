/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary - Deep Teal (sophisticated finance)
        teal: {
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6de',
          300: '#5feaca',
          400: '#2dd4b3',
          500: '#14b89c',
          600: '#0d9480',
          700: '#0d6b58', // Primary teal
          800: '#0f5649',
          900: '#11473d',
          950: '#042f29',
        },
        // Accent - Champagne Gold (premium, celebration)
        gold: {
          50: '#fefdf8',
          100: '#fdf9e8',
          200: '#faf0c5',
          300: '#f5e399',
          400: '#eed264',
          500: '#d4af37', // Primary gold
          600: '#c49b2a',
          700: '#a37a22',
          800: '#866123',
          900: '#6f5020',
          950: '#412b0d',
        },
        // Emerald accent
        emerald: {
          500: '#1a8c73',
          600: '#157a65',
        },
        // Warm neutrals
        cream: {
          50: '#fdfcfa',
          100: '#f8f5f0',
          200: '#f3ede4',
          300: '#e8dfd2',
          400: '#d4c7b5',
        },
        // Text colors
        ink: {
          900: '#1e1e24',
          800: '#2d2d35',
          700: '#3d3d47',
          600: '#5c5c68',
          500: '#73736e',
          400: '#a5a59a',
          300: '#c5c5bc',
        },
        // Legacy pink/purple (for compatibility)
        pink: {
          500: '#e65980',
          600: '#d64d73',
        },
        purple: {
          500: '#735abf',
          600: '#6650ad',
        },
      },
      fontFamily: {
        display: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['2rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'label': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.1em' }],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #0d6b58 0%, #1a8c73 50%, #0d6b58 100%)',
        'gold-gradient': 'linear-gradient(135deg, #d4af37 0%, #f5e399 100%)',
        'mesh-gradient': 'radial-gradient(at 40% 20%, #f0fdf9 0px, transparent 50%), radial-gradient(at 80% 0%, #fdf9e8 0px, transparent 50%), radial-gradient(at 0% 50%, #f0fdf9 0px, transparent 50%)',
      },
      boxShadow: {
        'premium': '0 4px 24px -4px rgba(13, 107, 88, 0.12)',
        'premium-lg': '0 8px 40px -8px rgba(13, 107, 88, 0.16)',
        'premium-xl': '0 16px 64px -16px rgba(13, 107, 88, 0.2)',
        'gold': '0 4px 24px -4px rgba(212, 175, 55, 0.25)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.08), 0 8px 32px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
