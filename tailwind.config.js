/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0d12",
        paper: "#f6f1e7",
        gold: "#d7b56d",
        gold2: "#f0d48e",
      },
      fontFamily: {
        display: ["Fraunces","serif"],
        sans: ["Sora","sans-serif"],
      }
    }
  },
  plugins: [],
}
