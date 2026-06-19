/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mystic-deep': '#1a0a2e',
        'mystic-purple': '#2D1B4E',
        'neon-pink': '#FF2D95',
        'neon-blue': '#00F0FF',
        'neon-gold': '#FFD700',
      },
      fontFamily: {
        'display': ['"Cinzel Decorative"', 'serif'],
        'body': ['"Noto Sans SC"', 'sans-serif'],
      },
      animation: {
        'flash': 'flash 0.6s ease-out',
        'pop-in': 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        flash: {
          '0%': { opacity: '0' },
          '30%': { opacity: '0.9' },
          '100%': { opacity: '0' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.6)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 10px #FF2D95, 0 0 20px #FF2D95, 0 0 30px #FF2D95' },
          '100%': { boxShadow: '0 0 20px #00F0FF, 0 0 40px #00F0FF, 0 0 60px #00F0FF' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
