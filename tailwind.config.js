/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        genex: {
          canvas: '#EEF2F6',
          navy: '#0D254C',
          navyHover: '#133363',
          navyActive: '#1D4ED8',
          card: '#FFFFFF',
          subcard: '#F5F8FC',
          blue: '#2563EB',
          ice: '#EBF3FE',
        },
      },
      borderRadius: {
        '24': '24px',
        '20': '20px',
        '16': '16px',
      },
      boxShadow: {
        'card-subtle': '0 1px 3px 0 rgba(13, 37, 76, 0.04)',
        'floating': '0 10px 25px -5px rgba(13, 37, 76, 0.12), 0 8px 10px -6px rgba(13, 37, 76, 0.08)',
      }
    },
  },
  plugins: [],
}
