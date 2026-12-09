/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B192C',
          deep: '#07111F',
          light: '#132742',
        },
        alabaster: '#F8F9FA',
        gold: {
          DEFAULT: '#D4AF37',
          muted: '#C5A059',
          light: '#E8CC70',
          dark: '#A88620',
        },
        slate: {
          royal: '#1E3E62',
        },
        charcoal: '#1A1A1A',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 24px rgba(212, 175, 55, 0.25)',
        'royal': '0 20px 50px -12px rgba(11, 25, 44, 0.25)',
      },
    },
  },
  plugins: [],
}
