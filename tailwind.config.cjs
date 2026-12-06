/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07080b',
          900: '#0e1116',
          800: '#171b22',
          700: '#232833',
        },
        sand: {
          50: '#f7f3ec',
          100: '#efe6d8',
          300: '#d9c3a6',
          400: '#c4a484',
          500: '#a88866',
        },
        mist: '#a3acb8',
        sea: '#8fbfb8',
      },
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
      },
      boxShadow: {
        lift: '0 18px 50px rgba(0, 0, 0, 0.28)',
      },
    },
  },
  plugins: [],
}
