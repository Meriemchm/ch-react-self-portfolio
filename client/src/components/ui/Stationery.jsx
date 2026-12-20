import { useId } from "react";

// Desk stationery drawn in the Airmail palette: push pin, binder clip, paper
// clip and washi tape. Decorative only (aria-hidden); size them with a width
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

export const BinderClip = ({ color = "#364c84", className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 100 84" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.82" />
          <stop offset="0.3" stopColor={color} />
          <stop offset="0.55" stopColor="#5b74b3" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" x2="1">
          <stop offset="0" stopColor={METAL[1]} />
          <stop offset="0.5" stopColor={METAL[0]} />
          <stop offset="1" stopColor={METAL[2]} />
        </linearGradient>
      </defs>
      {/* Wire handles folded up, hooked into the spine */}
      <path
        d="M30 44 L36 8 Q37 4 41 4 L59 4 Q63 4 64 8 L70 44"
        fill="none"
        stroke={`url(#${id}w)`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Body: narrow rounded spine at the top, wider jaws at the bottom */}
      <path d="M24 40 Q26 34 32 34 L68 34 Q74 34 76 40 L90 74 Q92 80 86 80 L14 80 Q8 80 10 74 Z" fill={`url(#${id}b)`} />
      <path d="M12 74 L88 74" stroke="#111111" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M27 40 L73 40" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="30" cy="42" r="3" fill={METAL[1]} />
      <circle cx="70" cy="42" r="3" fill={METAL[1]} />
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
