import clsx from "clsx";

// Buttons follow the three-colour system (see DESIGN_SYSTEM.md).
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm md:text-[15px] font-medium " +
  "transition-[transform,background-color,color,border-color] duration-300 ease-out " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants = {
  // Main action: light green with black text, black on hover.
  solid: "bg-lime text-ink hover:bg-ink hover:text-white",
  // Contact form submit and "Visit live site": navy with white text, black on hover.
  navy: "bg-navy text-white hover:bg-ink",
  // Light action on the navy Contact panel.
  light: "bg-white text-ink hover:bg-white/85",
  // Secondary action.
  outline: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-white",
};

export const buttonClasses = (variant = "solid", className = "") => clsx(base, variants[variant], className);
