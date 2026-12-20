import { useId } from "react";

// Small silver binder clip: thin wire handles folded up over a soft metal
// body. Decorative only (aria-hidden); size it with a width class.
export const BinderClip = ({ className = "" }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 48 34" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" x2="1">
          <stop offset="0" stopColor="#b9c0cf" />
          <stop offset="0.35" stopColor="#f7f8fb" />
          <stop offset="0.7" stopColor="#d9dde7" />
          <stop offset="1" stopColor="#a7afc0" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" x2="1">
          <stop offset="0" stopColor="#9aa3b8" />
          <stop offset="0.5" stopColor="#eef0f5" />
          <stop offset="1" stopColor="#8a93a8" />
        </linearGradient>
      </defs>
      {/* Wire handles: outer and inner loop */}
      <path
        d="M9 19 L13.5 4.5 Q14.3 2 17 2 L31 2 Q33.7 2 34.5 4.5 L39 19"
        fill="none"
        stroke={`url(#${id}w)`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M13 19 L16.6 7.5 Q17.2 6 19 6 L29 6 Q30.8 6 31.4 7.5 L35 19"
        fill="none"
        stroke={`url(#${id}w)`}
        strokeWidth="1.3"
        strokeOpacity="0.8"
        strokeLinejoin="round"
      />
      {/* Body with its rolled spine */}
      <path d="M8 18 H40 L45.5 30 Q46 32.5 43.5 32.5 H4.5 Q2 32.5 2.5 30 Z" fill={`url(#${id}b)`} />
      <rect x="7" y="16.5" width="34" height="4.5" rx="2.25" fill={`url(#${id}w)`} />
      <path d="M5 30 H43" stroke="#6f7890" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
};
