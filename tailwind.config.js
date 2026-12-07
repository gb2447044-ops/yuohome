/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yt-dark': '#0f0f0f',
        'yt-gray': '#272727',
      },
    },
  },
  plugins: [],
}
