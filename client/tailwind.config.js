/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sky-blue': '#38BDF8',
        'light-blue': '#E0F2FE',
        'indigo': '#6366F1',
        'success': '#22C55E',
        'warning': '#FACC15',
        'danger': '#EF4444',
      }
    },
  },
  plugins: [],
}