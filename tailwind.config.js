/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#f8f4ee',
        sand: '#d8c3a5',
        stone: '#6c6257',
        ink: '#111111',
        mocha: '#a38b6b',
      },
      fontFamily: {
        sans: ['"Poppins"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Poppins"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(17, 17, 17, 0.08)',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at 1px 1px, rgba(17, 17, 17, 0.045) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
