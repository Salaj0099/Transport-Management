/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,jsxx,html}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,jsxx,html}"
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
}