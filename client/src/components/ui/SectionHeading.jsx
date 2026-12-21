import { Fragment } from "react";
import Reveal from "./Reveal";

// Section title: a light sans headline whose words slide up from a mask,
// with an optional script continuation (`note`).
const SectionHeading = ({ id, title, intro, note, kicker, className = "" }) => {
  const words = title.split(" ");
  return (
    <Reveal className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
      <div>
        {kicker && <p className="kicker mb-4">{kicker}</p>}
        <h2 id={id} className="display text-[2.75rem] text-ink sm:text-6xl lg:text-7xl">
          {words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              {i > 0 && " "}
              <span className="word" style={{ "--i": i }}>
                <span>{word}</span>
              </span>
            </Fragment>
          ))}
          {note && (
            <>
              {" "}
              <span className="word word-script" style={{ "--i": words.length }}>
                <span className="script text-navy">{note}</span>
              </span>
            </>
          )}
        </h2>
      </div>
      {intro && <p className="max-w-sm text-base leading-relaxed text-ink/60 md:pb-2 md:text-right">{intro}</p>}
    </Reveal>
  );
};

export default SectionHeading;
