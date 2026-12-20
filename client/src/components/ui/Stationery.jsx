import { useId } from "react";

// Clipboard clip (flat bulldog clip): lever tab with a hanging slot, rolled
// hinge and a wide plate gripping the paper. Brushed gold or silver.
const FINISH = {
  gold: ["#fbf0cf", "#e2c27c", "#b8913f", "#7d5f24"],
  silver: ["#ffffff", "#d5dae6", "#9aa3b8", "#5f687f"],
};

export const ClipboardClip = ({ finish = "gold", className = "" }) => {
  const id = useId();
  const [hi, light, mid, dark] = FINISH[finish] ?? FINISH.gold;
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hi} />
          <stop offset="0.35" stopColor={light} />
          <stop offset="1" stopColor={mid} />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mid} />
          <stop offset="0.4" stopColor={hi} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}h`} x1="0" x2="1">
          <stop offset="0" stopColor={mid} />
          <stop offset="0.3" stopColor={light} />
          <stop offset="0.55" stopColor={hi} />
          <stop offset="1" stopColor={mid} />
        </linearGradient>
      </defs>
      {/* Plate */}
      <path d="M6 41 Q6 35 12 35 H108 Q114 35 114 41 V59 Q114 66 107 66 H13 Q6 66 6 59 Z" fill={`url(#${id}h)`} />
      <path d="M10 62 H110" stroke={dark} strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M12 39 H108" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" />
      {/* Lever tab with its slot */}
      <path d="M38 32 V12 Q38 4 46 4 H74 Q82 4 82 12 V32 Z" fill={`url(#${id}v)`} />
      <rect x="51" y="10" width="18" height="6" rx="3" fill={dark} opacity="0.55" />
      <path d="M42 28 V13 Q42 8 47 8" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
      {/* Rolled hinge */}
      <rect x="20" y="27" width="80" height="11" rx="5.5" fill={`url(#${id}r)`} />
      <rect x="16" y="28.5" width="8" height="8" rx="4" fill={mid} />
      <rect x="96" y="28.5" width="8" height="8" rx="4" fill={mid} />
    </svg>
  );
};
