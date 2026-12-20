import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "../ui/Reveal";

// Resting tilt and entry tilt of each "document", cycled.
const TILTS = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];
const PAPERS = ["bg-white", "bg-[#FFFDF6]", "bg-white"];

// The remaining projects shown as paper documents: a taped screenshot,
// a stamped category and a short file header. They fly up into place.
const ProjectIndex = ({ projects, onOpen }) => (
  <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
    {projects.map((project, i) => {
      const tilt = TILTS[i % TILTS.length];
      return (
        <Reveal
          as="li"
          key={project.id}
          variant="doc"
          delay={(i % 3) * 130}
          style={{ "--from-rot": `${tilt * 4}deg` }}
        >
          <button
            type="button"
            onClick={() => onOpen(project)}
            className={`group relative block w-full rounded-md border-2 border-ink p-4 pb-5 text-left shadow-paper transition-[transform,box-shadow] duration-500 ease-out [transform:rotate(var(--tilt))] hover:shadow-[10px_14px_0_0_#1E1433] hover:[transform:rotate(0deg)_translateY(-12px)] focus-visible:[transform:rotate(0deg)_translateY(-12px)] ${
              PAPERS[i % PAPERS.length]
            }`}
            style={{ "--tilt": `${tilt}deg` }}
          >
            {/* Ruled header like a file sheet */}
            <span className="flex items-center justify-between border-b-2 border-dashed border-ink/20 pb-3 text-xs font-semibold uppercase tracking-wider text-ink/50">
              <span>Project file</span>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>

            {/* Taped screenshot */}
            <span className="relative mt-5 block">
              <span className="tape" style={{ "--tape-rot": `${-tilt * 1.5}deg` }} aria-hidden="true" />
              <img
                src={project.src[0]}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-sm border border-ink/15 object-cover object-top grayscale-[35%] transition-[filter] duration-500 group-hover:grayscale-0"
              />
              {/* Category stamp */}
              <span
                className="absolute -bottom-4 right-3 rotate-[-6deg] rounded-md border-2 border-coral bg-six/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-coral"
                aria-hidden="true"
              >
                {project.category}
              </span>
            </span>

            <span className="display mt-7 block text-[2.4rem] capitalize leading-[0.9]">{project.title}</span>
            <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/65">
              {project.description}
            </span>
            <span className="mt-4 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-ink/55">{project.techs.slice(0, 3).join(" / ")}</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-coral">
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
