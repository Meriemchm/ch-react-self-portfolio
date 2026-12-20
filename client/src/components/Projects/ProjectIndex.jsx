import Reveal from "../ui/Reveal";

// Slight resting tilt of each stamp, cycled; it is multiplied on entry.
const TILTS = [-1.5, 1.2, -0.8, 1.5, -1.2, 0.8];

// The remaining projects shown as postage stamps: perforated white edge,
// the screenshot, then the title and a number. They fly up into place and
// straighten on hover.
const ProjectIndex = ({ projects, onOpen }) => (
  <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {projects.map((project, i) => {
      const tilt = TILTS[i % TILTS.length];
      return (
        <Reveal
          as="li"
          key={project.id}
          variant="doc"
          delay={(i % 3) * 130}
          style={{ "--from-rot": `${tilt * 6}deg` }}
        >
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="stamp group block w-full text-left transition-transform duration-500 ease-out [transform:rotate(var(--tilt))] hover:[transform:rotate(0deg)_translateY(-10px)] focus-visible:[transform:rotate(0deg)_translateY(-10px)]"
            style={{ "--tilt": `${tilt}deg` }}
          >
            <span className="block overflow-hidden border border-ink/10 bg-sky-soft">
              <img
                src={project.src[0]}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </span>
            <span className="mt-3 flex items-end justify-between gap-3 px-1">
              <span className="min-w-0">
                <span className="block truncate text-xs text-ink/50">{project.category}</span>
                <span className="note block truncate text-[1.75rem] capitalize leading-tight text-cobalt">
                  {project.title}
                </span>
              </span>
              <span className="display shrink-0 pb-1 text-lg text-cobalt">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="sr-only">Open details of {project.title}</span>
          </button>
        </Reveal>
      );
    })}
  </ul>
);

export default ProjectIndex;
