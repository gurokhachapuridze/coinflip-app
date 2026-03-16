/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'cursive'],
        mono: ['Share Tech Mono', 'monospace'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        casino: {
          black: '#050508',
          dark: '#0a0a0f',
          card: '#0f0f1a',
          border: '#1a1a2e',
          gold: '#f5c518',
          'gold-dim': '#a88a0f',
          amber: '#ff9d00',
          green: '#00e676',
          red: '#ff3d57',
          cyan: '#00e5ff',
          purple: '#7c3aed',
          muted: '#3a3a5c',
          text: '#c8c8e0',
          'text-dim': '#6b6b8a',
        },
      },
      animation: {
        'spin-coin': 'spinCoin 0.8s ease-in-out',
        'pulse-gold': 'pulseGold 1.5s ease-in-out infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'bounce-win': 'bounceWin 0.6s ease-out',
        'shake-loss': 'shakeLoss 0.5s ease-out',
        'glow-green': 'glowGreen 0.8s ease-out',
        'glow-red': 'glowRed 0.8s ease-out',
        'number-up': 'numberUp 0.4s ease-out',
      },
      keyframes: {
        spinCoin: {
          '0%': { transform: 'rotateY(0deg) scale(1)' },
          '50%': { transform: 'rotateY(720deg) scale(1.2)' },
          '100%': { transform: 'rotateY(1440deg) scale(1)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 10px #f5c518, 0 0 20px #f5c51840' },
          '50%': { boxShadow: '0 0 20px #f5c518, 0 0 40px #f5c51880' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceWin: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '60%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shakeLoss: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        glowGreen: {
          '0%': { boxShadow: '0 0 0 rgba(0,230,118,0)' },
          '50%': { boxShadow: '0 0 30px rgba(0,230,118,0.6), 0 0 60px rgba(0,230,118,0.3)' },
          '100%': { boxShadow: '0 0 10px rgba(0,230,118,0.2)' },
        },
        glowRed: {
          '0%': { boxShadow: '0 0 0 rgba(255,61,87,0)' },
          '50%': { boxShadow: '0 0 30px rgba(255,61,87,0.6), 0 0 60px rgba(255,61,87,0.3)' },
          '100%': { boxShadow: '0 0 10px rgba(255,61,87,0.2)' },
        },
        numberUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
