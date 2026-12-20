import { Fragment } from "react";
import Reveal from "./Reveal";

// Section title: a sans headline whose words slide up from a mask, with an
// optional italic serif continuation (`note`) in the brand colour.
const SectionHeading = ({ id, title, intro, note, tone = "dark", className = "" }) => {
  const words = title.split(" ");
  return (
    <Reveal className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
      <h2
        id={id}
        className={`display text-[3rem] sm:text-6xl lg:text-[5.5rem] ${tone === "light" ? "text-white" : "text-ink"}`}
      >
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
            <span className="word" style={{ "--i": words.length }}>
              <span className={`note ${tone === "light" ? "text-second" : "text-primary"}`}>{note}</span>
            </span>
          </>
        )}
      </h2>
      {intro && (
        <p
          className={`max-w-sm text-base leading-relaxed md:pb-2 md:text-right md:text-lg ${
            tone === "light" ? "text-white/65" : "text-ink/60"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
