import clsx from "clsx";

// Buttons follow the three-colour system (see DESIGN_SYSTEM.md).
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm md:text-[15px] font-medium " +
  "transition-[transform,background-color,color,border-color] duration-300 ease-out " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants = {
  // Main action.
  solid: "bg-ink text-white hover:bg-ink/85",
  // Highlighted action on white or sky surfaces.
  lime: "bg-lime text-ink hover:bg-ink hover:text-white",
  // Secondary action.
  outline: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-white",
};

export const buttonClasses = (variant = "solid", className = "") => clsx(base, variants[variant], className);
