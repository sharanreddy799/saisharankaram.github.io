/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
    },
    extend: {
      fontFamily: {
        primary: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        primary: "#09090B",
        surface: "#121216",
        ink: "#F4F4F5",
        mist: "#A1A1AA",
        line: "rgba(255,255,255,0.08)",
        accent: {
          DEFAULT: "#818CF8",
          hover: "#A5B4FC",
        },
        live: "#22C55E",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
