/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: '#FF2D85',
        green: '#00F59B',
        yellow: '#FFFF00',
        blue: '#38C1FF',
        card: '#121212',
        grey: '#1C1C1E',
        lightGrey: '#2C2C2E',
        textDim: '#8E8E93',
      },
    },
  },
  plugins: [],
}
