/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brown: {
          30: '#fdf3ea',
          50: '#a4522a',
          100: '#7A3E1D',
        },
        purple: {
          50: '#faf5ff',
          100: '#f5f3ff',
          500: '#8a05be',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
        yellow: {
          100: '#F5B301',
        },
        gray: {
          100: '#EDEDED'
        },
        green: {
          100: '#3FA34D',
        },
      },
    },
  },
  plugins: [],
}

