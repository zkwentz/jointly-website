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
        coral: {
          50: '#fff5f4',
          100: '#ffe8e6',
          200: '#ffd4d1',
          300: '#ffb3ad',
          400: '#ff8a82',
          500: '#ff7366', // Primary coral
          600: '#ed5a4d',
          700: '#c74439',
          800: '#a43a31',
          900: '#88352e',
        },
        teal: {
          50: '#f0fdfb',
          100: '#ccfbf4',
          200: '#99f6ea',
          300: '#5eead9',
          400: '#33bfb3', // Primary teal
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #ff7366 0%, #33bfb3 100%)',
      },
    },
  },
  plugins: [],
}
