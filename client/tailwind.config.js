/** @type {import('tailwindcss').Config} */
// Design system: three colours, see DESIGN_SYSTEM.md.
//   ink   - text, primary buttons, outlines
//   lime  - first accent: highlights, badges, colour blocks
//   sky   - second accent (periwinkle): icon holders, colour blocks
// paper is the page background and white the card surface; both are
// neutrals. Use opacity (ink/60, lime/60, ...) for every other shade and do
// not add new hues. Every section sits on paper: colour lives in blocks.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17161C",
        lime: "#E2EC9F",
        sky: "#BFD2F5",
        paper: "#F7F7F3",
      },
      fontFamily: {
        display: ['"Geist"', "system-ui", "sans-serif"],
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      maxWidth: {
        page: "76rem",
      },
      borderRadius: {
        block: "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23,22,28,0.04), 0 18px 40px -28px rgba(23,22,28,0.3)",
        lift: "0 1px 2px rgba(23,22,28,0.05), 0 30px 60px -30px rgba(23,22,28,0.4)",
      },
    },
  },
  plugins: [],
};
