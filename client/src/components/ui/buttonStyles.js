import clsx from "clsx";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold " +
  "transition-[transform,background-color,color,box-shadow] duration-300 ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants = {
  // Black pill with a lime "shadow" that slides out on hover.
  solid: "bg-black text-white shadow-[0_0_0_0_#e9f79e] hover:shadow-[4px_4px_0_0_#e9f79e]",
  accent: "bg-primary text-white shadow-[0_0_0_0_#000] hover:shadow-[4px_4px_0_0_#000]",
  outline: "border border-black text-black hover:bg-black hover:text-white",
  light: "border border-white/70 text-white hover:bg-white hover:text-black",
};

export const buttonClasses = (variant = "solid", className = "") =>
  clsx(base, variants[variant], className);
