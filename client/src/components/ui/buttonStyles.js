import clsx from "clsx";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold " +
  "transition-[transform,background-color,color,box-shadow] duration-300 ease-out " +
  "hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 " +
  "disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants = {
  // Ink pill with a hard sticker shadow that appears on hover.
  solid: "bg-ink text-six border-2 border-ink shadow-[0_0_0_0_#6439BF] hover:shadow-[4px_4px_0_0_#6439BF]",
  accent: "bg-primary text-white border-2 border-ink shadow-[0_0_0_0_#1E1433] hover:shadow-[4px_4px_0_0_#1E1433]",
  coral: "bg-coral text-ink border-2 border-ink shadow-[0_0_0_0_#1E1433] hover:shadow-[4px_4px_0_0_#1E1433]",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-six",
  light: "border-2 border-six/70 text-six hover:bg-six hover:text-ink",
};

export const buttonClasses = (variant = "solid", className = "") => clsx(base, variants[variant], className);
