import { useId } from "react";

// Desk stationery drawn in the Airmail palette: push pin, clipboard clip,
// paper clip and washi tape. Decorative only (aria-hidden); size them with a width
// class. Each component makes its own gradient ids so several can share a page.

const METAL = ["#f4f6fb", "#a9b2c6", "#6f7890"];

export const PushPin = ({ color = "#95b1ee", shade = "#364c84", className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 40 66" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}h`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.35" stopColor={color} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
        <linearGradient id={`${id}n`} x1="0" x2="1">
          <stop offset="0" stopColor={METAL[0]} />
          <stop offset="1" stopColor={METAL[2]} />
        </linearGradient>
      </defs>
      <rect x="18.6" y="34" width="2.8" height="30" rx="1.4" fill={`url(#${id}n)`} />
      <rect x="5" y="27" width="30" height="10" rx="5" fill={`url(#${id}h)`} />
      <path d="M13.5 13h13l-2.2 15h-8.6z" fill={`url(#${id}h)`} />
      <rect x="8" y="2" width="24" height="13" rx="6.5" fill={`url(#${id}h)`} />
      <ellipse cx="14" cy="7" rx="3.2" ry="2" fill="#fff" opacity="0.7" />
    </svg>
  );
};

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

export const PaperClip = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 30 94" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}m`} x1="0" x2="1">
          <stop offset="0" stopColor={METAL[2]} />
          <stop offset="0.45" stopColor={METAL[0]} />
          <stop offset="1" stopColor={METAL[1]} />
        </linearGradient>
      </defs>
      <path
        d="M20 28 V71 a6 6 0 0 1 -12 0 V16 a9 9 0 0 1 18 0 V77 a12 12 0 0 1 -24 0 V32"
        fill="none"
        stroke={`url(#${id}m)`}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};

// Zig-zag torn ends, like a strip of washi tape.
export const Tape = ({ color = "#e7f1a8", className = "" }) => (
  <svg viewBox="0 0 120 34" aria-hidden="true" className={className} preserveAspectRatio="none">
    <polygon
      points="4,0 116,0 120,5 115,11 120,17 115,23 120,29 116,34 4,34 0,29 5,23 0,17 5,11 0,5"
      fill={color}
      opacity="0.88"
    />
    <rect x="0" y="4" width="120" height="3" fill="#fff" opacity="0.35" />
  </svg>
);
