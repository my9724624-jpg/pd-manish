/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark': '#0B0B0D',
        'glass': 'rgba(255,255,255,0.03)',
        'glass-2': 'rgba(255,255,255,0.06)',
        'glass-3': 'rgba(255,255,255,0.08)',
        'gold': '#C9A34B',
        'gold-light': '#D4B55C',
        'gold-dark': '#996F2B',
        'black-brown': '#1B130F',
        'black-brown-light': '#2A1E18',
        'white-glass': 'rgba(255,255,255,0.85)',
        'white-glass-2': 'rgba(255,255,255,0.95)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, rgba(201,163,75,0.95) 0%, rgba(153,114,43,0.95) 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.08) 100%)',
      },
      backdropBlur: {
        'glass': '16px',
      },
      boxShadow: {
        'glass-sm': '0 2px 16px 0 rgba(0, 0, 0, 0.37)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-lg': '0 16px 64px 0 rgba(0, 0, 0, 0.37)',
        'gold': '0 4px 20px 0 rgba(201, 163, 75, 0.3)',
        'gold-lg': '0 8px 32px 0 rgba(201, 163, 75, 0.4)',
      },
      animation: {
        'glass-float': 'glass-float 6s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'glass-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow': {
          '0%': { boxShadow: '0 4px 20px 0 rgba(201, 163, 75, 0.3)' },
          '100%': { boxShadow: '0 4px 30px 0 rgba(201, 163, 75, 0.6)' },
        },
      },
    },
  },
  plugins: [],
};