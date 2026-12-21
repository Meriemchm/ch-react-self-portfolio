import { useEffect, useRef, useState } from "react";
import useOnScreen from "../../hooks/useOnScreen";
import useReducedMotion from "../../hooks/useReducedMotion";
import Reveal from "../ui/Reveal";

const ARC_TEXT =
  "Full-stack apps ✦ client websites ✦ REST APIs ✦ dashboards ✦ Docker deployments ✦ AI experiments ✦ ";

// The arc is the top of this circle (in viewBox units); it crosses the box
// from (20, 180) to (980, 180).
const RADIUS = 1020;
const CIRCLE = `M 20 180 A ${RADIUS} ${RADIUS} 0 0 1 980 1980 A ${RADIUS} ${RADIUS} 0 0 1 20 180`;

// Section intro: a line of text running along an arc above a centred
// heading. The text slides along the curve for a few seconds, then rests,
// unless reduced motion is on: the whole circle turns with a CSS transform
// (.arc-drift), which the GPU handles.
// Do not animate startOffset instead, it re-lays out every letter per frame.
const ArcHeading = ({ id }) => {
  const reduced = useReducedMotion();
  const textRef = useRef(null);
  const arcRef = useRef(null);
  const onScreen = useOnScreen(arcRef);
  // Angle covered by one repetition of the text, so it comes to rest on
  // the same words it would show without the animation.
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled || !textRef.current) return;
      const period = textRef.current.getComputedTextLength() / 2;
      setAngle((period / RADIUS) * (180 / Math.PI));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Reveal className="text-center">
      <div
        ref={arcRef}
        className="mx-auto mb-4 aspect-[1000/190] w-full max-w-5xl overflow-hidden [clip-path:inset(0_2%)] sm:mb-0 lg:-mb-4"
        aria-hidden="true"
      >
        <svg
          viewBox="0 8 1000 190"
          className={`block w-full overflow-visible ${!reduced && angle > 0 ? "arc-drift" : ""} ${onScreen ? "" : "is-paused"}`}
          style={{ "--arc-angle": `${-angle}deg` }}
        >
          <path id="projects-arc" d={CIRCLE} fill="none" />
          <text ref={textRef} className="note fill-ink text-[42px]">
            <textPath href="#projects-arc">{ARC_TEXT.repeat(2)}</textPath>
          </text>
        </svg>
      </div>
      <h2 id={id} className="display mx-auto max-w-3xl text-[2.5rem] sm:text-5xl lg:text-6xl">
        Here are some of the <span className="script ml-[0.12em]">projects</span> I’ve brought to life…
      </h2>
      <p className="mx-auto mt-5 max-w-lg leading-relaxed text-ink/60">
        Client websites, full-stack platforms and APIs. Open any project for screenshots and links.
      </p>
    </Reveal>
  );
};

export default ArcHeading;
