// Navy push pin seen from slightly above, stuck in the top of a note.
const PushPin = ({ className = "" }) => (
  <svg viewBox="0 0 60 84" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id="pin-body" x1="0" x2="1">
        <stop offset="0" stopColor="#6f87c4" />
        <stop offset="0.35" stopColor="#4a63a3" />
        <stop offset="1" stopColor="#26375f" />
      </linearGradient>
      <linearGradient id="pin-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#95b1ee" />
        <stop offset="1" stopColor="#364c84" />
      </linearGradient>
    </defs>
    <ellipse cx="36" cy="77" rx="17" ry="4" fill="#111111" opacity="0.14" />
    <path d="M29 62h2.4l-1 17z" fill="#8b8f99" />
    <path d="M6 54c0-8 10-13 24-13s24 5 24 13-10 13-24 13S6 62 6 54z" fill="url(#pin-body)" />
    <ellipse cx="30" cy="51" rx="21" ry="9" fill="url(#pin-top)" opacity="0.55" />
    <path d="M19 17h22l3 32c-4 4-24 4-28 0z" fill="url(#pin-body)" />
    <path d="M13 12c0 7 7 11 17 11s17-4 17-11z" fill="url(#pin-body)" />
    <ellipse cx="30" cy="12" rx="17" ry="8.5" fill="url(#pin-top)" />
    <ellipse cx="24" cy="9.5" rx="6" ry="2.5" fill="#ffffff" opacity="0.45" />
  </svg>
);

export default PushPin;
