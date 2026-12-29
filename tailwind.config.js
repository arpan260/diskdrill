/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10243b",
        muted: "#5e7184",
        ocean: "#176b87",
        mint: "#b8efd9",
        paper: "#f6f8f6",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(13, 35, 56, .12)",
        card: "0 12px 35px rgba(13, 35, 56, .08)",
      },
    },
  },
  plugins: [],
};
