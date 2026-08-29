import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        navy: "#0f172a",
        charcoal: "#1e293b",
        teal: "#14b8a6",
        gold: "#f59e0b",
        light: "#f1f5f9",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;