import { useId } from "react";

// Stationery for the hero cards: clips and pins in brass and chrome, and small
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

// Metal finishes for wire and plate pieces: [shadow, body, highlight].
const METALS = {
  silver: ["#5f656f", "#e6e9ee", "#ffffff"],
  gold: ["#9a7a3e", "#e8cf92", "#fff7df"],
};

// A bent wire drawn as a dark core under a bright body and a thin highlight.
const Wire = ({ d, metal = "gold", width = 3.2 }) => {
  const [shadow, body, hi] = METALS[metal];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={shadow} strokeWidth={width} />
      <path d={d} stroke={body} strokeWidth={width * 0.55} />
      <path d={d} stroke={hi} strokeWidth={width * 0.2} transform="translate(-0.4 -0.4)" />
    </g>
  );
};

// Vertical brass gradient for flat metal plates.
const BrassFill = ({ id }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#fff4d6" />
    <stop offset="0.35" stopColor="#e9d398" />
    <stop offset="0.7" stopColor="#c9a861" />
    <stop offset="0.85" stopColor="#f5e4b4" />
    <stop offset="1" stopColor="#a8884a" />
  </linearGradient>
);

// Paper clip bent into a star.
export const StarPaperClip = ({ className = "" }) => (
  <svg viewBox="0 0 60 58" aria-hidden="true" className={className}>
    <Wire
      metal="silver"
      width={3}
      d="M30 4 L37.1 21.3 L55.7 22.7 L41.4 34.7 L45.9 52.8 L30 43 L14.1 52.8 L18.6 34.7 L4.3 22.7 L22.9 21.3 Z"
    />
    <Wire metal="silver" width={3} d="M30 4 C27 8 26 12 26 18 L26 30 A4 4 0 0 0 34 30 L34 16 C34 12 33 10 31.5 8.5" />
  </svg>
);

// Flat brass clipboard clip with a hanging hole.
export const ClipboardClip = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 80 46" aria-hidden="true" className={className}>
      <defs>
        <BrassFill id={`${id}b`} />
      </defs>
      {/* Hinge pins */}
      <rect x="18" y="19" width="44" height="4" rx="2" fill="#b9bec6" stroke="#7c828c" strokeWidth="0.5" />
      {/* Tab with its hole cut out */}
      <path
        d="M27 24 V7 Q27 2 32 2 H48 Q53 2 53 7 V24 Z M40 6 A3.2 3.2 0 1 0 40 12.4 A3.2 3.2 0 1 0 40 6 Z"
        fill={`url(#${id}b)`}
        fillRule="evenodd"
        stroke="#a8884a"
        strokeWidth="0.6"
      />
      {/* Clamping plate with a rolled lip */}
      <path d="M5 23 H75 Q78 23 78 26 V40 Q78 44 74 44 H6 Q2 44 2 40 V26 Q2 23 5 23 Z" fill={`url(#${id}b)`} stroke="#a8884a" strokeWidth="0.6" />
      <path d="M3 37 H77" stroke="#a8884a" strokeOpacity="0.6" strokeWidth="0.8" />
      <path d="M8 26.5 H72" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
};

// Small brass T clip: a bar on top and a round-ended stem.
export const TClip = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 40 44" aria-hidden="true" className={className}>
      <defs>
        <BrassFill id={`${id}b`} />
      </defs>
      <path d="M15 11 H25 V27 Q31 29 31 35 A11 8 0 0 1 9 35 Q9 29 15 27 Z" fill={`url(#${id}b)`} stroke="#a8884a" strokeWidth="0.6" />
      <rect x="2" y="3" width="36" height="9" rx="2" fill={`url(#${id}b)`} stroke="#a8884a" strokeWidth="0.6" />
      <path d="M5 5.5 H35" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
};

// Gold wire binder clip: an open wire frame with folded-up handles.
export const WireBinderClip = ({ className = "" }) => (
  <svg viewBox="0 0 50 62" aria-hidden="true" className={className}>
    <Wire d="M15 33 C17 26 19 20 20 14 A5.5 5.5 0 1 1 30 14 C31 20 33 26 35 33" />
    <Wire d="M19 33 L22.5 20 A3 3 0 1 1 27.5 20 L31 33" width={2.6} />
    <Wire d="M8 58 V36 Q8 33 11 33 H39 Q42 33 42 36 V58 Z M13 58 L19 33 M37 58 L31 33" />
  </svg>
);

// Classic gold paper clip.
export const PaperClip = ({ className = "" }) => (
  <svg viewBox="0 0 22 64" aria-hidden="true" className={className}>
    <Wire d="M8 18 V48 A3.5 3.5 0 0 0 15 48 V9 A6.5 6.5 0 0 0 2 9 V52 A9 9 0 0 0 20 52 V20" width={2.8} />
  </svg>
);

// Gold safety pin, closed.
export const SafetyPin = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 70 24" aria-hidden="true" className={className}>
      <defs>
        <BrassFill id={`${id}b`} />
      </defs>
      <Wire d="M12 17 H56" width={2.4} />
      <Wire d="M12 8 L58 11" width={2.4} />
      <Wire d="M12 8 A4.5 4.5 0 1 0 12 17" width={2.4} />
      <rect x="52" y="6" width="15" height="13" rx="4" fill={`url(#${id}b)`} stroke="#a8884a" strokeWidth="0.6" />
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
