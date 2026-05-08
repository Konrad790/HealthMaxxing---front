/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonGreen: '#CCFF00',
        brightPink: '#FF2D85',
        pink: '#FF2D85',
        electricBlue: '#38C1FF',
        vividYellow: '#FFD600',
        bgBlack: '#000000',
        card: '#1C1C1E',
        grey: '#1C1C1E',
        lightGrey: '#2C2C2E',
        textDim: '#8E8E93',
      },
      borderRadius: {
        '4xl': '32px',
        '5xl': '40px',
      },
    },
  },
  plugins: [],
}
