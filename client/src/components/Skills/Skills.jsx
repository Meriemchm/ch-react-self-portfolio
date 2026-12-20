import { useRef, useState } from "react";
import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Display order of the groups (folder tabs).
const ORDER = ["frontend", "backend", "languages", "devops", "ai"];
const groups = ORDER.map((id) => SkillGroups.find((g) => g.id === id)).filter(
  Boolean,
);

// Paper pills with a tilt and horizontal offset, cycled. They stay paper
// coloured everywhere, with no colour change on hover or on touch.
const PILLS = [
  { rot: -3, x: "sm:ml-0" },
  { rot: 2, x: "sm:ml-10" },
  { rot: -1.5, x: "sm:ml-4" },
  { rot: 3, x: "sm:ml-14" },
  { rot: -2.5, x: "sm:ml-2" },
];

// Skill groups as a folder: one tab per group (WAI-ARIA tabs pattern with
// arrow, Home and End keys); the open group's skills are stacked, tilted
// pills like colour swatches.
const SkillFolder = () => {
  const [index, setIndex] = useState(0);
  const tabs = useRef([]);
  const group = groups[index];
  if (!group) return null;

  const select = (i) => {
    const next = (i + groups.length) % groups.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };
  const onKeyDown = (e) => {
    const keys = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: groups.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <Reveal className="mt-16">
      <div
        role="tablist"
        aria-label="Skill groups"
        className="no-scrollbar relative z-[2] flex items-end overflow-x-auto"
      >
        {groups.map((g, i) => {
          const selected = i === index;
          return (
            <button
              key={g.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`skill-tab-${g.id}`}
              aria-selected={selected}
              aria-controls="skill-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
              className={`folder-tab -mr-1 shrink-0 whitespace-nowrap px-6 text-sm font-medium transition-[padding,color] duration-300 sm:px-8 ${
                selected
                  ? "pb-4 pt-3"
                  : "pb-2.5 pt-2 text-ink/55 hover:pb-3.5 hover:text-ink"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <span aria-hidden="true" className="folder-sheet hidden lg:block" />
        <div
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${group.id}`}
          className="panel relative !rounded-tl-none grid gap-10 border border-ink/[0.07] bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14"
        >
          <div key={`text-${group.id}`} className="folder-in lg:col-span-5">
            <span className="display text-sm text-navy">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="display mt-2 text-4xl md:text-6xl">{group.label}</h3>
            <p className="note mt-2 text-2xl text-navy">{group.note}</p>
            <p className="mt-6 text-sm text-ink/55">
              {group.items.length} tools
            </p>
          </div>

          <ul
            key={`pills-${group.id}`}
            className="flex flex-col py-4 lg:col-span-7"
          >
            {group.items.map(({ title, icon: Icon }, i) => {
              const pill = PILLS[i % PILLS.length];
              return (
                <li
                  key={title}
                  className={`pill-in group relative mt-1.5 first:mt-0 ${pill.x}`}
                  style={{
                    "--rot": `${pill.rot}deg`,
                    "--i": i,
                    zIndex: group.items.length - i,
                  }}
                >
                  <span className="relative flex w-full max-w-md items-center justify-between gap-4 overflow-hidden rounded-full bg-paper px-6 py-3.5 shadow-soft ring-1 ring-inset ring-navy/10 text-navy transition-transform duration-300 [transform:rotate(var(--rot))] group-hover:[transform:rotate(0deg)_scale(1.03)] md:py-4">
                    <span className="relative text-base font-semibold md:text-lg">
                      {title}
                    </span>
                    <Icon
                      aria-hidden="true"
                      size={20}
                      className="relative shrink-0 opacity-80"
                    />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Reveal>
  );
};

const Skills = () => (
  <section
    id="skills"
    name="skills"
    aria-labelledby="skills-title"
    className="section"
  >
    <div className="page-x">
      <SectionHeading
        id="skills-title"
        title="Skills"
        note="my toolbox"
        intro="From the first Figma mockup to the API, the database and the production server."
      />

      <SkillFolder />
    </div>
  </section>
);

export default Skills;
