import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "../ui/buttonStyles";
import Reveal from "../ui/Reveal";

// Phones show this many projects first, then a "show more" button.
const PHONE_LIMIT = 3;

// Slight entry tilt of each card, cycled.
const TILTS = [-3, 2.5, -2, 3, -2.5, 2];

// Scribble placement per card, cycled so it looks hand-placed: some cards
// have it straight, some rotated on another corner, some not at all (null).
const SCRIBBLES = [
  "-bottom-5 -left-6",
  null,
  "-right-8 -top-3 rotate-[35deg]",
  "-bottom-6 -right-7 -rotate-[20deg]",
  null,
  "-left-16 bottom-8 rotate-[75deg]",
];

// Scribble drawn across the edge of the note (draws itself on reveal).
const Scribble = ({ at }) => (
  <svg
    viewBox="0 0 120 60"
    aria-hidden="true"
    className={`pointer-events-none absolute z-20 hidden w-28 lg:block ${at}`}
  >
    <path
      className="draw-path"
      pathLength="1"
      d="M4 40 C 20 10, 34 10, 30 34 S 46 58, 58 34 S 80 8, 84 30 S 100 50, 116 22"
      fill="none"
      stroke="#111111"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

// The remaining projects: the screenshot fills the card and a white note, taped
// on top, carries the category, title, stack and a short description. On phones and
// tablets the note is smaller, sits along the bottom and leaves the description out, so
// the screenshot stays visible.
const ProjectIndex = ({ projects, onOpen }) => {
  const [expanded, setExpanded] = useState(false);
  const firstExtra = useRef(null);

  // The button disappears once used: move the focus to the first new project.
  useEffect(() => {
    if (expanded) firstExtra.current?.focus({ preventScroll: true });
  }, [expanded]);

  return (
    <>
      <ul className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            as="li"
            key={project.id}
            variant="doc"
            delay={(i % 2) * 140}
            className={i >= PHONE_LIMIT && !expanded ? "max-md:hidden" : ""}
            style={{ "--from-rot": `${TILTS[i % TILTS.length]}deg` }}
          >
            <button
              ref={i === PHONE_LIMIT ? firstExtra : undefined}
              type="button"
              onClick={() => onOpen(project)}
              className="group relative flex aspect-[5/4] w-full items-end justify-center overflow-hidden rounded-3xl border border-ink/10 bg-paper p-4 text-left sm:aspect-[16/11] lg:items-center lg:p-8"
            >
              {/* Screenshot as the backdrop */}
              <img
                src={project.src[0]}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top transition-[transform,filter,opacity] duration-700 lite:transition-none lg:scale-105 lg:opacity-80 lg:blur-[2px] lg:group-hover:scale-110 lg:group-hover:opacity-100 lg:group-hover:blur-0 lg:lite:blur-none"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />

              {/* Taped note */}
              <Reveal as="span" className="reveal-static-lite relative z-10 block w-full max-w-xs lg:max-w-sm">
                <span className="relative block bg-white px-5 pb-4 pt-5 text-center shadow-lift transition-transform duration-500 group-hover:-translate-y-1.5 lg:px-8 lg:pb-6 lg:pt-7">
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-sky/50 backdrop-blur-sm lite:backdrop-blur-none"
                  />
                  <span className="note block text-lg leading-tight text-navy lg:leading-7">{project.category}</span>
                  <span className="display mt-1 block text-2xl capitalize leading-tight lg:mt-2 lg:text-4xl lg:leading-tight">{project.title}</span>
                  <span className="mt-2 block text-xs font-semibold text-ink/70 lg:mt-3">
                    {project.techs.slice(0, 3).join(" · ")}
                  </span>
                  <span className="mt-3 hidden text-sm leading-relaxed text-ink/60 lg:line-clamp-2">{project.description}</span>
                </span>
                {SCRIBBLES[i % SCRIBBLES.length] && <Scribble at={SCRIBBLES[i % SCRIBBLES.length]} />}
              </Reveal>
              <span className="sr-only">Open details of {project.title}</span>
            </button>
          </Reveal>
        ))}
      </ul>
      {!expanded && projects.length > PHONE_LIMIT && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={buttonClasses("outline", "mt-8 w-full md:hidden")}
        >
          Show {projects.length - PHONE_LIMIT} more projects
        </button>
      )}
    </>
  );
};

export default ProjectIndex;
