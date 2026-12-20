import { useId } from "react";

// Desk stationery for the hero cards, drawn as SVG with brushed-metal shading:
// a wire binder clip, a flat bulldog clip and a star sticker. Decorative only
// (aria-hidden); size each with a width class. Every instance makes its own
// gradient ids, so several can share the page.

// Brushed silver, light to dark.
const SILVER = ["#ffffff", "#e9ecf3", "#c3c9d6", "#8f98ad", "#5f677c"];

const Brushed = ({ id, dir = "x" }) => (
  <linearGradient id={id} x1="0" y1="0" x2={dir === "x" ? "1" : "0"} y2={dir === "x" ? "0" : "1"}>
    <stop offset="0" stopColor={SILVER[3]} />
    <stop offset="0.18" stopColor={SILVER[2]} />
    <stop offset="0.42" stopColor={SILVER[0]} />
    <stop offset="0.6" stopColor={SILVER[1]} />
    <stop offset="0.85" stopColor={SILVER[2]} />
    <stop offset="1" stopColor={SILVER[3]} />
  </linearGradient>
);

// Classic binder clip seen from the front with its wire handles folded up:
// pinched handle loops above a trapezoid body.
export const WireClip = ({ className = "" }) => {
  const id = useId();
  const handle =
    "M21 56 L22.5 46 Q23.5 42 21 38 Q16.5 31 17 16 Q17.5 5 25 5 H35 Q42.5 5 43 16 Q43.5 31 39 38 Q36.5 42 37.5 46 L39 56";
  return (
    <svg viewBox="0 0 60 84" aria-hidden="true" className={className}>
      <defs>
        <Brushed id={`${id}m`} />
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#111111" stopOpacity="0.28" />
          <stop offset="1" stopColor="#111111" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Back handle, offset and darker */}
      <path d={handle} transform="translate(1.6 1.4)" fill="none" stroke={SILVER[4]} strokeOpacity="0.55" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Front handle with a thin specular line */}
      <path d={handle} fill="none" stroke={`url(#${id}m)`} strokeWidth="2.6" strokeLinejoin="round" />
      <path d={handle} transform="translate(-0.5 -0.4)" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="0.7" strokeLinejoin="round" />
      {/* Contact shadow the body casts on the paper */}
      <path d="M9 78 H51 L49 84 H11 Z" fill={`url(#${id}s)`} />
      {/* Body: narrow spine, wider jaws */}
      <path d="M17 54 H43 L52 76 Q53 79 50 79 H10 Q7 79 8 76 Z" fill={`url(#${id}m)`} />
      <path d="M17 54 H43 L45.5 60 H14.5 Z" fill="#ffffff" opacity="0.35" />
      <rect x="15" y="51.5" width="30" height="5" rx="2.5" fill={`url(#${id}m)`} stroke={SILVER[3]} strokeOpacity="0.5" strokeWidth="0.6" />
      <path d="M9.5 76.5 H50.5" stroke={SILVER[4]} strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="21.4" cy="54" r="1.7" fill={SILVER[3]} />
      <circle cx="38.6" cy="54" r="1.7" fill={SILVER[3]} />
    </svg>
  );
};

// Flat bulldog clip: a long lever curling into a rolled hinge over a wide plate.
export const BulldogClip = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 72 64" aria-hidden="true" className={className}>
      <defs>
        <Brushed id={`${id}m`} />
        <Brushed id={`${id}v`} dir="y" />
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#111111" stopOpacity="0.26" />
          <stop offset="1" stopColor="#111111" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M5 57 H67 L65 64 H7 Z" fill={`url(#${id}s)`} />
      {/* Plate gripping the paper, with a pressed rib */}
      <path d="M4 36 Q4 31 9 31 H63 Q68 31 68 36 V53 Q68 58 63 58 H9 Q4 58 4 53 Z" fill={`url(#${id}m)`} />
      <path d="M9 50 H63" stroke={SILVER[3]} strokeOpacity="0.6" strokeWidth="1.2" />
      <path d="M9 51.2 H63" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="0.6" />
      {/* Lever: tapers up to a rounded tip */}
      <path d="M26 30 L27.5 8 Q28 3 33 3 H39 Q44 3 44.5 8 L46 30 Z" fill={`url(#${id}m)`} />
      <path d="M29.5 27 L30.6 9 Q31 6 33.6 6" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" strokeLinecap="round" />
      <rect x="31.5" y="10" width="9" height="3.2" rx="1.6" fill={SILVER[4]} opacity="0.45" />
      {/* Rolled hinge */}
      <rect x="14" y="26" width="44" height="8" rx="4" fill={`url(#${id}v)`} stroke={SILVER[3]} strokeOpacity="0.5" strokeWidth="0.6" />
      <circle cx="14.5" cy="30" r="3.6" fill={SILVER[3]} />
      <circle cx="57.5" cy="30" r="3.6" fill={SILVER[3]} />
    </svg>
  );
};

// Five-point star sticker with a soft metallic sheen in the palette's blues.
export const StarSticker = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 48 46" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dfe7fb" />
          <stop offset="0.45" stopColor="#95b1ee" />
          <stop offset="1" stopColor="#5b74b3" />
        </linearGradient>
      </defs>
      <path
        d="M24 2.5 Q25.2 2.5 25.8 3.7 L31 14.6 L42.9 16.3 Q44.3 16.5 44.7 17.8 Q45 19 44.1 19.9 L35.4 28.3 L37.5 40.1 Q37.7 41.5 36.6 42.3 Q35.5 43 34.3 42.4 L24 36.8 L13.7 42.4 Q12.5 43 11.4 42.3 Q10.3 41.5 10.5 40.1 L12.6 28.3 L3.9 19.9 Q3 19 3.3 17.8 Q3.7 16.5 5.1 16.3 L17 14.6 L22.2 3.7 Q22.8 2.5 24 2.5 Z"
        fill={`url(#${id}g)`}
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M24 7 L20.5 15" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};
