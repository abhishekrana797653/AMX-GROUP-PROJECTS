/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#fefefe',
        bone: '#f3efe6',
        gold: '#c69b57',
        'gold-ink': '#885e24',
        'gold-deep': '#a37530',
        'gold-lift': '#dcb87c',
        bronze: '#a68c6d',
        earth: '#57534a',
        stone: '#918b7d',
        ink: '#3f3b33',
        quiet: '#6c665b',
        dark: '#141311',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', '"Helvetica Neue"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
