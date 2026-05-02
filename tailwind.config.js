/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#f8fafc',
        night: '#0f172a',
        nebula: '#1e1b4b',
        electric: '#60a5fa',
        violet: '#a855f7',
        cyan: '#22d3ee',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(96, 165, 250, 0.28)',
        glass: '0 24px 80px rgba(2, 6, 23, 0.42)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #60a5fa, #a855f7 52%, #22d3ee)',
      },
      gridTemplateColumns: {
        14: 'repeat(14, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
};
