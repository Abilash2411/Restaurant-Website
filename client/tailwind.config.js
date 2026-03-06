/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8f0',
          100: '#faefd6',
          200: '#f5d9a8',
          300: '#efc070',
          400: '#e8a040',
          500: '#d4820a',
          600: '#b86a06',
          700: '#964f08',
          800: '#7a3f0d',
          900: '#65340f',
        },
        dark: {
          900: '#0f0e0d',
          800: '#1a1816',
          700: '#252220',
          600: '#332f2c',
          500: '#4a4542',
        },
        cream: '#f5f0e8',
        gold: '#d4a044',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'sans-serif'],
        accent: ['"Playfair Display"', 'serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
};
