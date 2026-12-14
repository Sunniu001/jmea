/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cinzel', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        void: '#07040e',
        ochre: '#d98a2b',
        terracotta: '#992d17',
        rust: '#8b2612',
        electric: '#2596ff',
        parchment: '#fcf6f0',
        ink: '#1c1614',
      },
    },
  },
  plugins: [],
};
