// tailwind.config.js - Update your existing config with these color definitions

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary color palette
        cream: {
          50: '#FEF8F0',
          100: '#FAF3E0',
          200: '#F5E6D3',
          300: '#F0D9C6',
          400: '#E5CEA8',
        },
        amber: {
          50: '#FFFBF0',
          100: '#FFF8E7',
          200: '#FFE4B5',
          300: '#FFD699',
          400: '#FF8C42',
          500: '#FF9D4D',
          600: '#E67E33',
          700: '#D4A574',
          800: '#CC8844',
        },
        sage: {
          50: '#F1F5F0',
          100: '#D4E5CF',
          200: '#B8D4A8',
          300: '#A8C77D',
          400: '#8FB77F',
          500: '#7A9D6E',
          600: '#5C7E52',
        },
        brown: {
          50: '#F5E8E0',
          100: '#E5D0C3',
          200: '#D4A574',
          300: '#9B7B5C',
          400: '#6B4423',
          500: '#5C3D2E',
          600: '#4D3122',
        },
      },
      backgroundColor: {
        primary: '#F5E6D3',
        'primary-light': '#FFF8E7',
        accent: '#FF8C42',
        'accent-light': '#FF9D4D',
        secondary: '#8FB77F',
      },
      textColor: {
        primary: '#6B4423',
        'primary-dark': '#5C3D2E',
        accent: '#FF8C42',
        secondary: '#8FB77F',
      },
      borderColor: {
        primary: '#D4A574',
        accent: '#FF8C42',
        secondary: '#8FB77F',
      },
    },
  },
  plugins: [],
}
