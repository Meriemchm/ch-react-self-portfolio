/** @type {import('tailwindcss').Config} */
// "Airmail" design system, see DESIGN_SYSTEM.md.
// Black ink plus three colours on warm white paper:
//   ink   - black: text and main buttons
//   navy  - dark blue accent: italic headline lines, numbers, active nav
//           item, Contact panel
//   sky   - light blue fills: hero arch, tabs, services line
//   lime  - light green fills: About panel, badges, icon holders
// White is the card surface. Use opacity (ink/60, navy/10, ...) for every
// other shade; do not add new hues.

// Phones and touch screens: `lite:` switches off effects that make scrolling
// slow there (blurs, filters, blend modes). Keep in sync with the "Lite mode"
// block in src/index.css.
const LITE = "@media (max-width: 767px), (pointer: coarse)";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        navy: "#364C84",
        sky: "#95B1EE",
        lime: "#E7F1A8",
        paper: "#FFFDF5",
      },
      fontFamily: {
        display: ['"Geist"', "system-ui", "sans-serif"],
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        script: ['"Parisienne"', '"Brush Script MT"', "cursive"],
      },
      maxWidth: {
        page: "76rem",
      },
      borderRadius: {
        block: "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17,17,17,0.04), 0 18px 40px -28px rgba(17,17,17,0.3)",
        lift: "0 1px 2px rgba(17,17,17,0.05), 0 30px 60px -30px rgba(17,17,17,0.4)",
      },
    },
  },
  plugins: [({ addVariant }) => addVariant("lite", LITE)],
};
