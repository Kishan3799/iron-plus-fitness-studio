/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#0A0A0A',
        surface: '#111111',
        'surface-2': '#1A1A1A',
        border: '#2A2A2A',
        'neon-green': '#39FF14',
        'neon-red': '#FF2D2D',
        white: '#F0F0F0',
        muted: '#888888',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        widest: '0.25em',
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(57,255,20,0.4), 0 0 60px rgba(57,255,20,0.15)',
        'neon-red': '0 0 20px rgba(255,45,45,0.4), 0 0 60px rgba(255,45,45,0.15)',
        'neon-green-sm': '0 0 8px rgba(57,255,20,0.5)',
        'card': '0 4px 32px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-overlay': 'linear-gradient(to bottom, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.95) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
