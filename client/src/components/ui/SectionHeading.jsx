import { Fragment } from "react";
import Reveal from "./Reveal";

// Section title in the condensed display face. Words slide up from a mask;
// `note` is a hand-written aside.
const SectionHeading = ({ id, title, intro, note, tone = "dark", className = "" }) => (
  <Reveal className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
    <div className="relative">
      {note && (
        <span
          aria-hidden="true"
          className="note absolute -top-7 left-1 -rotate-6 whitespace-nowrap text-3xl md:-top-9 md:text-4xl"
        >
          {note}
        </span>
      )}
      <h2
        id={id}
        className={`display text-[3.4rem] sm:text-7xl lg:text-[7.5rem] ${tone === "light" ? "text-six" : "text-ink"}`}
      >
        {title.split(" ").map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {i > 0 && " "}
            <span className="word" style={{ "--i": i }}>
              <span>{word}</span>
            </span>
          </Fragment>
        ))}
      </h2>
    </div>
    {intro && (
      <p
        className={`max-w-sm text-base leading-relaxed md:pb-3 md:text-right md:text-lg ${
          tone === "light" ? "text-six/70" : "text-ink/65"
        }`}
      >
        {intro}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
