/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        skin: {
          base: 'rgb(var(--color-base) / <alpha-value>)',
          card: 'rgb(var(--color-card) / <alpha-value>)',
          text: 'rgb(var(--color-text) / <alpha-value>)',
          muted: 'rgb(var(--color-muted) / <alpha-value>)',
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
          input: 'rgb(var(--color-input) / <alpha-value>)',
        }
      },
      borderRadius: {
        card: 'var(--radius-card)',
      },
      fontFamily: {
        header: 'var(--font-header)',
      }
    },
  },
  plugins: [],
}
