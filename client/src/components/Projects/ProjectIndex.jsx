import { useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

// Editorial list of the remaining projects. On devices with a fine
// pointer, a preview of the hovered project follows the cursor.
const ProjectIndex = ({ projects, onOpen }) => {
  const listRef = useRef(null);
  const [active, setActive] = useState(null);

  const onMove = (e) => {
    const list = listRef.current;
    if (!list) return;
    const rect = list.getBoundingClientRect();
    list.style.setProperty("--px", `${e.clientX - rect.left}px`);
    list.style.setProperty("--py", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={listRef} className="relative" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
      <ul className="border-t border-black">
        {projects.map((project) => (
          <li key={project.id} className="border-b border-black">
            <button
              type="button"
              onClick={() => onOpen(project)}
              onMouseEnter={() => setActive(project)}
              onFocus={() => setActive(null)}
              className="group grid w-full grid-cols-[4.5rem_1fr_auto] items-center gap-4 px-1 py-5 text-left transition-colors duration-300 hover:bg-second sm:grid-cols-[1fr_auto] md:grid-cols-12 md:gap-6 md:px-4 md:py-7"
            >
              <img
                src={project.src[0]}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-lg border border-black/10 object-cover object-top sm:hidden"
              />
              <span className="md:col-span-5">
                <span className="block font-display text-2xl capitalize leading-tight transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                  {project.title}
                </span>
                <span className="mt-1 block text-sm text-black/60 md:hidden">{project.category}</span>
              </span>
              <span className="hidden text-sm text-black/65 md:col-span-3 md:block">{project.category}</span>
              <span className="hidden text-sm text-black/65 md:col-span-3 md:block">
                {project.techs.slice(0, 3).join(", ")}
              </span>
              <span className="grid h-10 w-10 place-items-center justify-self-end rounded-full border border-black transition-colors duration-300 group-hover:bg-black group-hover:text-white md:col-span-1">
                <FiArrowUpRight aria-hidden="true" />
                <span className="sr-only">View details</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Cursor preview (decorative, desktop pointers only) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden w-72 overflow-hidden rounded-2xl border border-black shadow-[8px_8px_0_0_#e9f79e] transition-[opacity,transform] duration-300 [@media(hover:hover)_and_(pointer:fine)]:lg:block ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate(calc(var(--px, 0px) + 24px), calc(var(--py, 0px) - 50%)) rotate(${
            active ? "-3deg" : "0deg"
          }) scale(${active ? 1 : 0.9})`,
        }}
      >
        {active && <img src={active.src[0]} alt="" className="aspect-[16/10] w-full object-cover object-top" />}
      </div>
    </div>
  );
};

export default ProjectIndex;
