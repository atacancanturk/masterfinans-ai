/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        finwise: {
          dark: "#020617",
          panel: "#0f172a",
          card: "#111827",
          green: "#22c55e",
          blue: "#38bdf8",
          muted: "#94a3b8",
        },
      },
    },
  },
  plugins: [],
};