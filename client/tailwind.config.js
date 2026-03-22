/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50:  '#e8ecf3',
          100: '#c5cfe2',
          200: '#9aaece',
          300: '#6f8dba',
          400: '#4d74ab',
          500: '#2b5b9c',
          600: '#1f4f93',
          700: '#1A3263', // primary brand navy
          800: '#142755',
          900: '#0d1a3a',
        },
        cream: {
          50:  '#fefcf9',
          100: '#fdf7ef',
          200: '#faeedd',
          300: '#f7e4cb',
          400: '#EFD2B0', // primary brand cream
          500: '#e8c296',
          600: '#d9a96e',
          700: '#c08940',
          800: '#9a6d2e',
          900: '#74511f',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}