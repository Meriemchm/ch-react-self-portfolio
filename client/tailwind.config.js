/** @type {import('tailwindcss').Config} */
// Design system: three colours, see DESIGN_SYSTEM.md.
//   ink     - text and dark sections
//   primary - violet, the only accent
//   second  - lilac, tinted sections and soft fills (mist is its page tint)
// White is the neutral card surface. Use opacity (ink/60, primary/10, ...)
// for every other shade; do not add new hues.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1E1433",
        primary: "#6439BF",
        second: "#E7D8FD",
        mist: "#F7F3FE",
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
        // Resting elevation for cards and images.
        soft: "0 1px 2px rgba(30,20,51,0.04), 0 20px 45px -30px rgba(30,20,51,0.35)",
        // Hover elevation, tinted with the accent.
        lift: "0 1px 2px rgba(30,20,51,0.04), 0 30px 60px -30px rgba(100,57,191,0.55)",
      },
    },
  },
  plugins: [],
};
