import { useId } from "react";

// Soft scrapbook stationery for the hero cards: pastel coated clips and small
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

// Bulldog clip with a glossy coloured coating: a ring lever above a wide plate.
export const CoatedClip = ({ tone = "sky", className = "" }) => {
  const id = useId();
  const [light, base, shade] = COATINGS[tone] ?? COATINGS.sky;
  return (
    <svg viewBox="0 0 68 52" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={base} />
          <stop offset="1" stopColor={shade} />
        </linearGradient>
      </defs>
      {/* Ring lever with its neck */}
      <path
        d="M27 30 L29 22 A11 11 0 1 1 39 22 L41 30 Z M34 7.5 A5 5 0 1 0 34 17.5 A5 5 0 1 0 34 7.5 Z"
        fill={`url(#${id}c)`}
        fillRule="evenodd"
      />
      <path d="M27.5 9.5 A9 9 0 0 1 34 4.6" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
      {/* Hinge */}
      <rect x="16" y="26" width="36" height="7" rx="3.5" fill={shade} />
      {/* Plate */}
      <rect x="4" y="29" width="60" height="20" rx="7" fill={`url(#${id}c)`} />
      <rect x="9" y="32" width="50" height="3" rx="1.5" fill="#fff" opacity="0.55" />
      <path d="M8 45.5 H60" stroke={shade} strokeOpacity="0.6" strokeWidth="1" />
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
