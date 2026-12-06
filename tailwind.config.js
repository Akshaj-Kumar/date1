/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Caveat"', '"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        roseBg: '#f3bac9',
        roseDeep: '#d9386a',
        roseSoft: '#fceef2',
        creamCard: '#fbf7f2',
        inkDark: '#2c1821',
        inkMuted: '#7a5966',
      },
    },
  },
  plugins: [],
}
