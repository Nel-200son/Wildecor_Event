/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#D4AF37',   /* Or principal — titres, accents */
          DEFAULT: '#C9A84C', /* Or sombre — dégradés, bordures */
          dark: '#B8960A',
        },
        green: {
          leaf: '#4A6741',    /* Vert feuillage — touches végétales */
          deep: '#3D5C35',    /* Vert profond — footer, fonds sombres */
        },
        cream: {
          light: '#FAF6EF',   /* Crème ivoire — fond principal */
          DEFAULT: '#F0E8D8', /* Crème foncé — sections alternées */
        },
        // Dark theme specific rich background colors
        darkbg: {
          deep: '#0D110A',    /* Rich dark olive/charcoal */
          card: '#151B11',    /* Slightly lighter dark green-slate for cards */
          accent: '#1C2417',  /* Border/accent for dark elements */
        }
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        lato: ['Lato', 'Arial', 'sans-serif'],
        vibes: ['Great Vibes', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'pulse-green': 'pulseGreen 2s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'scroll-down': 'scrollDown 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 168, 76, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(201, 168, 76, 0)' },
        },
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.5)' },
          '50%': { boxShadow: '0 0 0 14px rgba(34, 197, 94, 0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scrollDown: {
          '0%': { opacity: '0', transform: 'translateY(0) scale(0.8)' },
          '50%': { opacity: '1', transform: 'translateY(8px) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(16px) scale(0.8)' }
        }
      },
      boxShadow: {
        'gold-subtle': '0 8px 32px rgba(201, 168, 76, 0.15)',
        'gold-hover': '0 12px 40px rgba(201, 168, 76, 0.25)',
      }
    },
  },
  plugins: [],
}
