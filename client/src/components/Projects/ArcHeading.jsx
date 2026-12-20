import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotion";
import Reveal from "../ui/Reveal";

const ARC_TEXT =
  "Full-stack apps ✦ client websites ✦ REST APIs ✦ dashboards ✦ Docker deployments ✦ AI experiments ✦ ";

// Section intro: a line of text running along an arc above a centred
// heading. The text drifts along the curve unless reduced motion is on.
const ArcHeading = ({ id }) => {
  const reduced = useReducedMotion();
  const textRef = useRef(null);
  // Length of one repetition of the text, so the loop is seamless.
  const [period, setPeriod] = useState(0);

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && textRef.current) setPeriod(textRef.current.getComputedTextLength() / 3);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Reveal className="text-center">
      <svg viewBox="0 0 1000 190" className="mx-auto mb-4 w-full max-w-5xl overflow-visible sm:mb-0 lg:-mb-4" aria-hidden="true">
        <path id="projects-arc" d="M 20 180 Q 500 -60 980 180" fill="none" />
        <text ref={textRef} className="note fill-ink text-[42px]">
          <textPath href="#projects-arc" startOffset="0">
            {ARC_TEXT.repeat(3)}
            {!reduced && period > 0 && (
              <animate attributeName="startOffset" from="0" to={-period} dur="40s" repeatCount="indefinite" />
            )}
          </textPath>
        </text>
      </svg>
      <h2 id={id} className="display mx-auto max-w-3xl text-[2.5rem] sm:text-5xl lg:text-6xl">
        Here are some of the <span className="note">projects</span> I’ve brought to life…
      </h2>
      <p className="mx-auto mt-5 max-w-lg leading-relaxed text-ink/60">
        Client websites, full-stack platforms and APIs. Open any project for screenshots and links.
      </p>
    </Reveal>
  );
};

export default ArcHeading;
