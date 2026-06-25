/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1a3c5e',
          light: '#2a5280',
          dark: '#0f2540',
        },
        forest: {
          DEFAULT: '#2c6e49',
          light: '#3a8a5e',
        },
        crimson: {
          DEFAULT: '#8b1a1a',
          light: '#a52020',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
