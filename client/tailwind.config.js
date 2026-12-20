/** @type {import('tailwindcss').Config} */
// "Airmail" design system, see DESIGN_SYSTEM.md.
// Three colours on cream paper, all from the same blue family:
//   ink    - deep navy: text and main buttons
//   cobalt - the accent: italic headline lines, active states, Contact panel
//   sky    - light blue fills (sky.soft is its paler tint)
// paper is the page background and white the card surface. Use opacity
// (ink/60, cobalt/10, ...) for every other shade; do not add new hues.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B2748",
        cobalt: "#2D5BC0",
        sky: { DEFAULT: "#B9CEEA", soft: "#E1E9F5" },
        paper: "#F4EFE6",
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
        soft: "0 1px 2px rgba(27,39,72,0.04), 0 18px 40px -28px rgba(27,39,72,0.3)",
        lift: "0 1px 2px rgba(27,39,72,0.05), 0 30px 60px -30px rgba(27,39,72,0.4)",
      },
    },
  },
  plugins: [],
};
