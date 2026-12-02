/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030712',
          900: '#060D1E',
          850: '#0A1329',
          800: '#0F1C3F',
          700: '#172A59',
          600: '#233E7E',
        },
        gold: {
          50: '#FFFDF5',
          100: '#FDF7E2',
          200: '#FAEBB8',
          300: '#F5DC88',
          400: '#EEC855',
          500: '#D4AF37', // Imperial Gold
          600: '#B89225',
          700: '#947218',
          800: '#755714',
          900: '#543D0F',
        },
        bronze: {
          500: '#C5A880',
          600: '#A6875C',
          700: '#84663E',
        },
        flame: {
          500: '#D9480F',
          600: '#BF360C',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Outfit"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5DC88 0%, #D4AF37 50%, #947218 100%)',
        'gold-shimmer': 'linear-gradient(90deg, #D4AF37 0%, #FFF7D1 50%, #D4AF37 100%)',
        'navy-gradient': 'linear-gradient(180deg, #060D1E 0%, #0A1329 50%, #030712 100%)',
        'radial-glow': 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(6,13,30,0) 70%)',
      },
      boxShadow: {
        'gold-sm': '0 0 15px rgba(212, 175, 55, 0.2)',
        'gold-md': '0 0 25px rgba(212, 175, 55, 0.35)',
        'gold-lg': '0 0 40px rgba(212, 175, 55, 0.5)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(212, 175, 55, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
