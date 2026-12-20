import Reveal from "./Reveal";

// Section title set in the display face, with an optional short intro.
const SectionHeading = ({ id, title, intro, tone = "dark", className = "" }) => (
  <Reveal
    className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}
  >
    <h2
      id={id}
      className={`font-display text-[2.5rem] leading-[0.95] sm:text-6xl lg:text-7xl ${
        tone === "light" ? "text-white" : "text-black"
      }`}
    >
      {title}
    </h2>
    {intro && (
      <p
        className={`max-w-sm text-base leading-relaxed md:text-right ${
          tone === "light" ? "text-white/70" : "text-black/60"
        }`}
      >
        {intro}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
