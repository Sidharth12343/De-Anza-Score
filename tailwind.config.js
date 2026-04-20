/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#6b1a1a',
        'maroon-dark': '#4a1212',
        gold: '#f5a623',
        'gold-dark': '#c77f0e',
        cream: '#faf3e0',
        brown: '#3b1f0a',
        'cream-muted': '#e8dcc4',
      },
      fontFamily: {
        display: ['"Oswald"', '"Barlow Condensed"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
