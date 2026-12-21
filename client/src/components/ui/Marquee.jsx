import { useRef } from "react";
import useOnScreen from "../../hooks/useOnScreen";

// Infinite horizontal text band. The list is rendered twice so the CSS
// animation can loop at -50%; the copy is hidden from assistive tech. The
// line height and padding keep italic descenders (g, y, p) inside the clip.
const Marquee = ({ items, className = "" }) => {
  const ref = useRef(null);
  const onScreen = useOnScreen(ref);
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="note px-6 text-2xl leading-[1.4] md:px-10 md:text-5xl md:leading-[1.4]">{item}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current text-sky md:h-8 md:w-8" aria-hidden="true">
            <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={ref} className={`marquee overflow-hidden py-2 ${className}`}>
      <div className={`marquee-track flex w-max ${onScreen ? "" : "is-paused"}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};

export default Marquee;
