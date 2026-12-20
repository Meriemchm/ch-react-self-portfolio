import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "../ui/Reveal";

// Slight resting tilt of each document, cycled; it doubles on entry.
const TILTS = [-1.5, 1.2, -0.8, 1.5, -1.2, 0.8];

// The remaining projects shown as documents: a file header, the
// screenshot and a category badge. They fly up into place and straighten
// on hover.
const ProjectIndex = ({ projects, onOpen }) => (
  <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
            className="card group relative block w-full p-4 pb-5 text-left transition-[transform,box-shadow,border-color] duration-500 ease-out [transform:rotate(var(--tilt))] hover:border-primary/30 hover:shadow-lift hover:[transform:rotate(0deg)_translateY(-10px)] focus-visible:[transform:rotate(0deg)_translateY(-10px)]"
            style={{ "--tilt": `${tilt}deg` }}
          >
            {/* File header */}
            <span className="flex items-center justify-between border-b border-dashed border-ink/15 pb-3 text-xs font-medium text-ink/45">
              <span>Project file</span>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>

            <span className="relative mt-4 block overflow-hidden rounded-xl bg-mist">
              <img
                src={project.src[0]}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </span>

            <span className="badge mt-5">{project.category}</span>
            <span className="display mt-3 block text-[2.2rem] capitalize leading-[0.95]">{project.title}</span>
            <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/65">{project.description}</span>
            <span className="mt-4 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-ink/50">{project.techs.slice(0, 3).join(" / ")}</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,color,border-color] duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <FiArrowUpRight aria-hidden="true" />
              </span>
            </span>
            <span className="sr-only">Open details of {project.title}</span>
          </button>
        </Reveal>
      );
    })}
  </ul>
);

export default ProjectIndex;
