/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        darkBg: "var(--color-dark-bg)",
        darkSurface: "var(--color-dark-card)",
        darkBorder: "var(--color-dark-border)",
        darkHover: "var(--color-dark-card-hover)",
        cream: {
          50: "var(--color-cream-50)",
          100: "var(--color-cream-100)",
          200: "var(--color-cream-200)",
          300: "var(--color-cream-300)"
        },
        charcoal: {
          DEFAULT: "var(--color-charcoal)",
          muted: "var(--color-charcoal-muted)"
        },
        darkText: {
          DEFAULT: "var(--color-dark-text)",
          muted: "var(--color-dark-muted)"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
