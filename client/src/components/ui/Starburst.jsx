// Sticker-style starburst. `points` sets the number of spikes. Pass a
// position class (relative/absolute) in className.
const starPath = (points, outer = 50, inner = 41) => {
  const step = Math.PI / points;
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = i * step - Math.PI / 2;
    d += `${i === 0 ? "M" : "L"}${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  }
  return `${d}Z`;
};

const Starburst = ({ points = 16, className = "", fill = "fill-third", children, spin = false }) => (
  <div className={`grid place-items-center ${className}`}>
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`absolute inset-0 h-full w-full ${spin ? "spin-slow" : ""}`}>
      <path d={starPath(points)} className={fill} />
    </svg>
    {children && <div className="relative text-center">{children}</div>}
  </div>
);

export default Starburst;
