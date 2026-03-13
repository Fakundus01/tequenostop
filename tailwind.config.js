/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#b71c1c',
          redDark: '#8f1414',
          gold: '#f4bf49',
          cream: '#fff7ef',
          black: '#111111',
        },
      },
      boxShadow: {
        soft: '0 18px 40px rgba(17, 17, 17, 0.08)',
        hero: '0 28px 80px rgba(17, 17, 17, 0.18)',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Bebas Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
