/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#0068B3', // StarTimes Blue
          dark: '#004d85',
          darker: '#003359',
          light: '#3386c2'
        },
        secondary: {
          DEFAULT: '#F37321', // StarTimes Orange
          dark: '#c25b1a',
          light: '#f58f4d'
        }
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 15px rgba(243, 115, 33, 0.3)'
      }
    },
  },
  plugins: [],
}