/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "rgb(var(--bg) / <alpha-value>)",
        navy2: "rgb(var(--surface) / <alpha-value>)",
        navy3: "rgb(var(--surface2) / <alpha-value>)",
        cream: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        line: "rgb(var(--line) / var(--line-a))",
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
        serif: ['"Space Grotesk Variable"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
