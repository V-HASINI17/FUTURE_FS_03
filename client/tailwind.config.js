/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        gold: {
          300: '#f0d080',
          400: '#d4a853',
          500: '#c9a84c',
          600: '#b8922e',
          700: '#9a7a1e',
        },
        dark: {
          50:  '#f5f0e8',
          100: '#e8dcc8',
          800: '#1a1510',
          900: '#0d0b08',
          950: '#080604',
        },
        cream: '#f5f0e8',
        amber: {
          glow: '#d97706',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c9a84c 0%, #d4a853 50%, #f0d080 100%)',
        'dark-gradient': 'linear-gradient(180deg, #080604 0%, #1a1510 100%)',
        'hero-overlay': 'linear-gradient(to bottom, rgba(8,6,4,0.3) 0%, rgba(8,6,4,0.7) 60%, rgba(8,6,4,0.95) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,168,76,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201,168,76,0.7)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        'gold': '0 0 30px rgba(201,168,76,0.4)',
        'gold-lg': '0 0 60px rgba(201,168,76,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.4)',
        'card': '0 20px 60px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
};
