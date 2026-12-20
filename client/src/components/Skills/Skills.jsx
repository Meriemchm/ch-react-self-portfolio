import { useRef, useState } from "react";
import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Display order of the groups (folder tabs).
const ORDER = ["frontend", "backend", "languages", "devops", "ai"];
const groups = ORDER.map((id) => SkillGroups.find((g) => g.id === id)).filter(Boolean);

// Swatch-like pills: colour, tilt and horizontal offset, cycled.
const PILLS = [
  { tone: "bg-navy text-white", rot: -3, x: "sm:ml-0" },
  { tone: "bg-lime text-ink", rot: 2, x: "sm:ml-10" },
  { tone: "bg-sky text-ink", rot: -1.5, x: "sm:ml-4" },
  { tone: "bg-ink text-white", rot: 3, x: "sm:ml-14" },
  { tone: "bg-white text-ink ring-1 ring-inset ring-ink/10", rot: -2.5, x: "sm:ml-2" },
];

// How a project goes from idea to production, with the tools used at each step.
const FLOW = [
  { step: "Design", tools: "Figma" },
  { step: "Frontend", tools: "React, Next.js" },
  { step: "API", tools: "NestJS, Express" },
  { step: "Data", tools: "PostgreSQL, MongoDB" },
  { step: "Ship", tools: "Docker, VPS" },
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
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: groups.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <Reveal className="mt-16">
      <div role="tablist" aria-label="Skill groups" className="flex items-end gap-1 overflow-x-auto px-3 sm:px-6">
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
              className={`shrink-0 whitespace-nowrap rounded-t-2xl border border-b-0 border-ink/[0.07] px-4 text-sm font-medium transition-[padding,background-color,color] duration-300 sm:px-6 ${
                selected ? "bg-white pb-4 pt-3" : "bg-paper pb-2.5 pt-2 text-ink/55 hover:pb-3.5 hover:text-ink"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      <div
        id="skill-panel"
        role="tabpanel"
        aria-labelledby={`skill-tab-${group.id}`}
        className="panel grid gap-10 border border-ink/[0.07] bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14"
      >
        <div key={`text-${group.id}`} className="folder-in lg:col-span-5">
          <span className="display text-sm text-navy">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="display mt-2 text-4xl md:text-6xl">{group.label}</h3>
          <p className="note mt-2 text-2xl text-navy">{group.note}</p>
          <p className="mt-6 text-sm text-ink/55">{group.items.length} tools</p>
        </div>

        <ul key={`pills-${group.id}`} className="flex flex-col py-4 lg:col-span-7">
          {group.items.map(({ title, icon: Icon }, i) => {
            const pill = PILLS[i % PILLS.length];
            return (
              <li
                key={title}
                className={`pill-in relative mt-1.5 first:mt-0 ${pill.x}`}
                style={{ "--rot": `${pill.rot}deg`, "--i": i, zIndex: group.items.length - i }}
              >
                <span
                  className={`flex w-full max-w-md items-center justify-between gap-4 rounded-full px-6 py-3.5 shadow-soft transition-transform duration-300 [transform:rotate(var(--rot))] hover:[transform:rotate(0deg)_scale(1.03)] md:py-4 ${pill.tone}`}
                >
                  <span className="text-base font-semibold md:text-lg">{title}</span>
                  <Icon aria-hidden="true" size={20} className="shrink-0 opacity-80" />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
};

const Skills = () => (
  <section id="skills" name="skills" aria-labelledby="skills-title" className="section">
    <div className="page-x">
      <SectionHeading
        id="skills-title"
        title="Skills"
        note="my toolbox"
        intro="From the first Figma mockup to the API, the database and the production server."
      />

      <SkillFolder />

      {/* How the tools fit together */}
      <Reveal className="panel relative mt-6 overflow-hidden border border-ink/[0.07] bg-white p-6 md:p-8">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#fffdf5_0%,rgba(149,177,238,0.35)_100%)]"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <h3 className="display text-2xl md:text-3xl lg:col-span-3">
            From mockup <span className="note text-navy">to production</span>
          </h3>
          <ol className="relative grid gap-6 sm:grid-cols-5 sm:gap-3 lg:col-span-9">
            {/* Thin connector line, like the services line */}
            <span
              aria-hidden="true"
              className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-sky sm:left-0 sm:right-0 sm:top-[5px] sm:h-px sm:w-full"
            />
            {FLOW.map(({ step, tools }) => (
              <li key={step} className="relative pl-7 sm:pl-0 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 h-3 w-3 rounded-full border border-navy bg-white sm:top-0"
                />
                <span className="block font-medium">{step}</span>
                <span className="mt-1 block text-sm text-ink/60">{tools}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Skills;
