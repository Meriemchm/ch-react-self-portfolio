import { useId } from "react";

// Clipboard clip in soft matte champagne: a narrow tab with an embossed oval,
// a rolled hinge and a wide flat plate gripping the card. Low-contrast
// shading keeps it soft. Decorative only (aria-hidden); size it with a width
// class. Each instance makes its own gradient ids.
const LIGHT = "#f8eed9";
const BASE = "#ead6ae";
const SHADE = "#cfb282";
const DARK = "#a88b5a";

export const ClipboardClip = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 100 50" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={LIGHT} />
          <stop offset="0.6" stopColor={BASE} />
          <stop offset="1" stopColor={SHADE} />
        </linearGradient>
        <linearGradient id={`${id}h`} x1="0" x2="1">
          <stop offset="0" stopColor={SHADE} />
          <stop offset="0.25" stopColor={BASE} />
          <stop offset="0.5" stopColor={LIGHT} />
          <stop offset="0.75" stopColor={BASE} />
          <stop offset="1" stopColor={SHADE} />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SHADE} />
          <stop offset="0.45" stopColor={LIGHT} />
          <stop offset="1" stopColor={SHADE} />
        </linearGradient>
      </defs>
      {/* Plate */}
      <rect x="2" y="22" width="96" height="26" rx="4" fill={`url(#${id}h)`} />
      <path d="M5 24.5 H95" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M5 45.5 H95" stroke={DARK} strokeOpacity="0.3" strokeWidth="1" />
      {/* Tab with an embossed oval */}
      <path d="M33 21 L35 6.5 Q35.6 2 40 2 H60 Q64.4 2 65 6.5 L67 21 Z" fill={`url(#${id}v)`} />
      <path d="M37.5 18 L38.8 7 Q39.2 4.6 41.6 4.6" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="50" cy="10.5" rx="6.5" ry="3.2" fill="none" stroke={DARK} strokeOpacity="0.35" strokeWidth="0.9" />
      <ellipse cx="50" cy="11.1" rx="6.5" ry="3.2" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.6" />
      {/* Rolled hinge */}
      <rect x="12" y="18" width="76" height="6.5" rx="3.25" fill={`url(#${id}r)`} />
      <path d="M14 21.2 H86" stroke={DARK} strokeOpacity="0.2" strokeWidth="0.6" />
    </svg>
  );
};
