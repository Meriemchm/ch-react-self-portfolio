/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // "Studio paper" palette. primary/second/third are the original brand
      // colours; five/six were greys and are now the paper tones.
      colors: {
        primary: "#6439BF", // violet, brand / logo
        second: "#e7d8fd", // lilac
        third: "#e9f79e", // lime
        five: "#F3E9DA", // deep paper
        six: "#FBF5EC", // paper
        ink: "#1E1433", // violet-black text and dark sections
        coral: "#FF6A4D", // pop accent: stickers, stamps, notes
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      maxWidth: {
        page: "76rem",
      },
      boxShadow: {
        paper: "0 1px 0 rgba(30,20,51,0.04), 0 18px 40px -22px rgba(30,20,51,0.45)",
        sticker: "4px 4px 0 0 #1E1433",
      },
    },
  },
  plugins: [],
};
