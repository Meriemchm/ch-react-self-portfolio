import { useRef, useState } from "react";
import Reveal from "../ui/Reveal";
import TechBadges from "../ui/TechBadges";
import ProjectLinks from "./ProjectLinks";

// Panel colour per tab, cycled; the active tab takes the panel's colour.
const TONES = ["bg-sky-soft", "bg-sky", "bg-white"];

// Featured projects as a folder: one tab per project, the open tab's
// content in the panel below. Follows the WAI-ARIA tabs pattern
// (arrow keys, Home and End move between tabs).
const ProjectFolder = ({ projects, onOpen }) => {
  const [index, setIndex] = useState(0);
  const tabs = useRef([]);
  const project = projects[index];
  if (!project) return null;
  const { title, category, description, techs, src } = project;
  const tone = TONES[index % TONES.length];

  const select = (i) => {
    const next = (i + projects.length) % projects.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: projects.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <Reveal>
      <div role="tablist" aria-label="Featured projects" className="flex items-end gap-1 overflow-x-auto px-3 sm:px-6">
        {projects.map((p, i) => {
          const selected = i === index;
          return (
            <button
              key={p.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`folder-tab-${p.id}`}
              aria-selected={selected}
              aria-controls="folder-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
              className={`shrink-0 whitespace-nowrap rounded-t-2xl border border-b-0 border-ink/[0.07] px-4 text-sm font-medium capitalize transition-[padding,background-color] duration-300 sm:px-6 ${
                TONES[i % TONES.length]
              } ${selected ? "pb-4 pt-3" : "pb-2.5 pt-2 opacity-70 hover:pb-3.5 hover:opacity-100"}`}
            >
              {p.title}
            </button>
          );
        })}
      </div>

      <div
        id="folder-panel"
        role="tabpanel"
        aria-labelledby={`folder-tab-${project.id}`}
        className={`panel grid gap-10 border border-ink/[0.07] p-6 shadow-soft transition-colors duration-500 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14 ${tone}`}
      >
        {/* Re-keyed so the content fades in on every tab change */}
        <div key={`text-${project.id}`} className="folder-in lg:col-span-5">
          <p className="kicker">{category}</p>
          <h3 className="display mt-3 text-4xl capitalize md:text-6xl">{title}</h3>
          <p className="mt-5 leading-relaxed text-ink/75">{description}</p>
          <div className="mt-6">
            <TechBadges techs={techs} />
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <ProjectLinks project={project} />
            <button type="button" onClick={() => onOpen(project)} className="link px-4 py-2 text-sm font-medium">
              Screenshots ({src.length})
            </button>
          </div>
        </div>

        <button
          key={`image-${project.id}`}
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`View screenshots of ${title}`}
          className="folder-in group block rounded-3xl border border-ink/10 bg-white p-1 shadow-lift transition-transform duration-500 hover:-rotate-1 lg:col-span-7 lg:rotate-1"
        >
          <img
            src={src[0]}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-2xl object-cover object-top"
          />
        </button>
      </div>
    </Reveal>
  );
};

export default ProjectFolder;
