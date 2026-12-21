import Reveal from "../ui/Reveal";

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
    className={`pointer-events-none absolute z-20 hidden w-24 sm:block md:w-28 ${at}`}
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

// The remaining projects: the screenshot fills the card and a white note,
// taped on top, carries the category, title, stack and a short description.
const ProjectIndex = ({ projects, onOpen }) => (
  <ul className="grid gap-8 md:grid-cols-2">
    {projects.map((project, i) => (
      <Reveal
        as="li"
        key={project.id}
        variant="doc"
        delay={(i % 2) * 140}
        style={{ "--from-rot": `${TILTS[i % TILTS.length]}deg` }}
      >
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="group relative grid w-full place-items-center overflow-hidden rounded-3xl border border-ink/[0.07] bg-paper px-5 py-16 text-left sm:aspect-[16/11] sm:p-8"
        >
          {/* Screenshot as the backdrop */}
          <img
            src={project.src[0]}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-105 object-cover object-top opacity-80 blur-[2px] lite:blur-none lite:transition-none transition-[transform,filter,opacity] duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:blur-0"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />

          {/* Taped note */}
          <Reveal as="span" className="reveal-static-lite relative z-10 block w-full max-w-sm">
            <span className="relative block bg-white px-6 pb-6 pt-7 text-center shadow-lift transition-transform duration-500 group-hover:-translate-y-1.5 sm:px-8">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-sky/50 backdrop-blur-sm lite:backdrop-blur-none"
              />
              <span className="note block text-lg text-navy">{project.category}</span>
              <span className="display mt-2 block text-3xl capitalize leading-tight md:text-4xl">{project.title}</span>
              <span className="mt-3 block text-xs font-semibold text-ink/70">
                {project.techs.slice(0, 3).join(" · ")}
              </span>
              <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/60">{project.description}</span>
            </span>
            {SCRIBBLES[i % SCRIBBLES.length] && <Scribble at={SCRIBBLES[i % SCRIBBLES.length]} />}
          </Reveal>
          <span className="sr-only">Open details of {project.title}</span>
        </button>
      </Reveal>
    ))}
  </ul>
);

export default ProjectIndex;
