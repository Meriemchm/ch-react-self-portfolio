import { useRef, useState } from "react";
import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Display order of the groups (folder tabs).
const ORDER = ["frontend", "backend", "languages", "devops", "ai"];
const groups = ORDER.map((id) => SkillGroups.find((g) => g.id === id)).filter(Boolean);

// Swatch-like pills: colour, tilt and horizontal offset, cycled. Like the
// Services stamps, every pill rests in one muted sky tint and reveals its own
// colour on hover: a tonal ramp from navy to paper with lime as the single
// warm accent. Touch screens (no hover) show the colours straight away.
const PILLS = [
  { fill: "bg-[linear-gradient(120deg,#364c84,#5b74b3)]", text: "text-white [@media(hover:hover)]:text-navy [@media(hover:hover)]:group-hover:text-white", rot: -3, x: "sm:ml-0" },
  { fill: "bg-[linear-gradient(120deg,#e7f1a8,#f4f8d6)]", text: "text-navy", rot: 2, x: "sm:ml-10" },
  { fill: "bg-[linear-gradient(120deg,#95b1ee,#b9cbf5)]", text: "text-navy", rot: -1.5, x: "sm:ml-4" },
  { fill: "bg-[linear-gradient(120deg,#dde6fb,#eef3fd)]", text: "text-navy", rot: 3, x: "sm:ml-14" },
  { fill: "bg-white", text: "text-navy", rot: -2.5, x: "sm:ml-2" },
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
      <div role="tablist" aria-label="Skill groups" className="no-scrollbar flex items-end gap-1 overflow-x-auto px-3 sm:px-6">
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
                className={`pill-in group relative mt-1.5 first:mt-0 ${pill.x}`}
                style={{ "--rot": `${pill.rot}deg`, "--i": i, zIndex: group.items.length - i }}
              >
                <span
                  className={`relative flex w-full max-w-md items-center justify-between gap-4 overflow-hidden rounded-full bg-[#e9effc] px-6 py-3.5 shadow-soft ring-1 ring-inset ring-navy/10 transition-[transform,color] duration-300 [transform:rotate(var(--rot))] group-hover:[transform:rotate(0deg)_scale(1.03)] md:py-4 ${pill.text}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 ${pill.fill}`}
                  />
                  <span className="relative text-base font-semibold md:text-lg">{title}</span>
                  <Icon aria-hidden="true" size={20} className="relative shrink-0 opacity-80" />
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

    </div>
  </section>
);

export default Skills;
