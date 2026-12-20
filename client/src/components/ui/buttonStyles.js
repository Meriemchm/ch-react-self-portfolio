import clsx from "clsx";

// Buttons follow the three-colour system (see DESIGN_SYSTEM.md):
// ink and violet fills, and outlines for secondary actions.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold " +
  "transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 " +
  "disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants = {
  // Main action on light sections.
  solid: "bg-ink text-white shadow-[0_12px_30px_-12px_rgba(30,20,51,0.55)] hover:bg-primary",
  // Main action inside a white card or where violet should lead.
  accent: "bg-primary text-white shadow-[0_12px_30px_-12px_rgba(100,57,191,0.7)] hover:bg-ink",
  // Secondary action on light sections.
  outline: "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white",
  // Secondary action on ink sections.
  light: "border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink",
};

export const buttonClasses = (variant = "solid", className = "") => clsx(base, variants[variant], className);
