/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",   
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ], // this tell where are u going to write tailwind class
  theme: {
    extend: {
      colors:{
        customBlue: "#6ed0e0",
        blue:{
          200: "#8094ad",
          500: "#19406a",
          700: "#002b5b",
        },
        green:{
          400: "#36c6c0"
        },
      }
    },
  },
  plugins: [],
}

