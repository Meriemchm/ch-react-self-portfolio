import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "../ui/Reveal";

// Slight resting tilt of each folder, cycled; it is multiplied on entry.
const TILTS = [-1.2, 1, -0.6, 1.2, -1, 0.6];
// Folder colours alternate between the two accents.
const TONES = ["bg-lime", "bg-sky"];

// The remaining projects shown as folders: a tab with the category and a
// white sheet holding the screenshot. They fly up into place and
// straighten on hover.
const ProjectIndex = ({ projects, onOpen }) => (
  <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {projects.map((project, i) => {
      const tilt = TILTS[i % TILTS.length];
      const tone = TONES[i % TONES.length];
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
            className="group block w-full text-left transition-transform duration-500 ease-out [transform:rotate(var(--tilt))] hover:[transform:rotate(0deg)_translateY(-10px)] focus-visible:[transform:rotate(0deg)_translateY(-10px)]"
            style={{ "--tilt": `${tilt}deg` }}
          >
            {/* Folder tab */}
            <span className={`relative inline-block max-w-[85%] truncate rounded-t-2xl px-4 pb-3 pt-2 text-xs font-medium ${tone}`}>
              {project.category}
            </span>

            <span
              className={`-mt-1.5 block rounded-3xl rounded-tl-none p-2.5 shadow-soft transition-shadow duration-500 group-hover:shadow-lift ${tone}`}
            >
              <span className="block rounded-[1.1rem] bg-white p-4 pb-5">
                <span className="flex items-center justify-between text-xs text-ink/45">
                  <span>Project file</span>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="mt-3 block overflow-hidden rounded-xl bg-paper">
                  <img
                    src={project.src[0]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </span>
                <span className="display mt-5 block text-3xl capitalize">{project.title}</span>
                <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">{project.description}</span>
                <span className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-ink/50">{project.techs.slice(0, 3).join(" / ")}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                    <FiArrowUpRight aria-hidden="true" />
                  </span>
                </span>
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
