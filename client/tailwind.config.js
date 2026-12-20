/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Brand palette: unchanged from the original portfolio.
      colors: {
        primary: "#6439BF",
        second: "#e7d8fd",
        third: "#e9f79e",
        five: "#F2F2F2",
        six: "#f9f9f9",
      },
      fontFamily: {
        display: ["Aboreto", "Georgia", "serif"],
        sans: [
          "Raleway",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      maxWidth: {
        page: "76rem",
      },
    },
  },
  plugins: [],
};
