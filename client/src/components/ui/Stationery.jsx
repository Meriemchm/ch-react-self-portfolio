import { useId } from "react";

// Soft scrapbook stationery for the hero cards: a chrome binder clip and small
// charms (sewing button, metal star, puffy heart). Decorative only
// (aria-hidden); size each with a width class. Every instance makes its own
// gradient ids, so several can share the page.

// Pastel coatings from the palette: [light, base, shade].
const COATINGS = {
  sky: ["#dfe8fb", "#aac0f2", "#7f9ad8"],
  lime: ["#f6f9de", "#e7f1a8", "#c4d07a"],
  navy: ["#9fb0da", "#6f86c2", "#364c84"],
  cream: ["#ffffff", "#f6f1e2", "#d9d1bb"],
};

// Chrome binder clip with its wire handles folded up, like the one pinning a
// stationery ID card: a tall double wire loop above a polished clamp.
export const BinderClip = ({ className = "" }) => {
  const id = useId();
  const outer = "M15 50 C19 45 23 41 23 34 L23 14 A9 9 0 0 1 41 14 L41 34 C41 41 45 45 49 50";
  const inner = "M20 50 C23 46 27 43 27 36 L27 17.5 A5 5 0 0 1 37 17.5 L37 36 C37 43 41 46 44 50";
  return (
    <svg viewBox="0 0 64 78" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c828c" />
          <stop offset="0.18" stopColor="#e9ecf0" />
          <stop offset="0.4" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#b4bac3" />
          <stop offset="0.82" stopColor="#f3f5f8" />
          <stop offset="1" stopColor="#7c828c" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#c3c8d0" />
          <stop offset="1" stopColor="#6f7580" />
        </linearGradient>
      </defs>
      {/* Wire handles: dark core under a bright highlight reads as chrome */}
      {[outer, inner].map((d) => (
        <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke="#5f656f" strokeWidth="3.4" />
          <path d={d} stroke="#eef1f5" strokeWidth="1.8" />
          <path d={d} stroke="#ffffff" strokeWidth="0.7" transform="translate(-0.5 -0.4)" />
        </g>
      ))}
      {/* Clamp body */}
      <path
        d="M7 49 H57 Q60 49 60.3 52 L62 72 Q62.3 76 58 76 H6 Q1.7 76 2 72 L3.7 52 Q4 49 7 49 Z"
        fill={`url(#${id}m)`}
        stroke="#6f7580"
        strokeWidth="0.8"
      />
      {/* Rolled top edge holding the wires */}
      <rect x="4" y="47" width="56" height="7" rx="3.5" fill={`url(#${id}r)`} stroke="#6f7580" strokeWidth="0.6" />
      {/* Lip and polish streaks */}
      <path d="M2.8 69.5 H61.2" stroke="#6f7580" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M12 57 V67 M50 57 V67" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};

// Four-hole sewing button.
export const SewButton = ({ tone = "sky", className = "" }) => {
  const id = useId();
  const [light, base, shade] = COATINGS[tone] ?? COATINGS.sky;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`${id}b`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={light} />
          <stop offset="0.6" stopColor={base} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill={`url(#${id}b)`} />
      <circle cx="20" cy="20" r="13" fill="none" stroke={shade} strokeOpacity="0.5" strokeWidth="1.2" />
      {[
        [16, 16],
        [24, 16],
        [16, 24],
        [24, 24],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill={shade} />
      ))}
      <path d="M16 16 L24 24 M24 16 L16 24" stroke="#fffdf5" strokeOpacity="0.9" strokeWidth="1.2" />
    </svg>
  );
};

// Small polished metal star.
export const MetalStar = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 40 38" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#c9cfdb" />
          <stop offset="0.7" stopColor="#8e97ab" />
          <stop offset="1" stopColor="#dfe3ec" />
        </linearGradient>
      </defs>
      <path
        d="M20 2 L25 13.6 L37.6 14.8 L28 23.2 L30.9 35.6 L20 29 L9.1 35.6 L12 23.2 L2.4 14.8 L15 13.6 Z"
        fill={`url(#${id}s)`}
        stroke="#7c859a"
        strokeOpacity="0.5"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path d="M20 2 L20 29 M2.4 14.8 L28 23.2 M37.6 14.8 L12 23.2" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.8" />
    </svg>
  );
};

// Puffy heart charm with a soft sheen.
export const PuffyHeart = ({ tone = "cream", className = "" }) => {
  const id = useId();
  const [light, base, shade] = COATINGS[tone] ?? COATINGS.cream;
  return (
    <svg viewBox="0 0 40 36" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`${id}h`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={base} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
      </defs>
      <path
        d="M20 33 C8 25 2 18 2 11 C2 5.5 6.5 2 11.5 2 C15.5 2 18.5 4.5 20 7.5 C21.5 4.5 24.5 2 28.5 2 C33.5 2 38 5.5 38 11 C38 18 32 25 20 33 Z"
        fill={`url(#${id}h)`}
      />
      <ellipse cx="11" cy="9" rx="4" ry="2.4" fill="#fff" opacity="0.7" transform="rotate(-25 11 9)" />
    </svg>
  );
};
