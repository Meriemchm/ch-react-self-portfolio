import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Bento layout: how wide each group's card is on large screens (6 columns).
const SPANS = {
  frontend: "lg:col-span-4",
  languages: "lg:col-span-2",
  backend: "lg:col-span-4",
  ai: "lg:col-span-2",
  devops: "md:col-span-2 lg:col-span-2",
};
// Display order of the groups in the grid.
const ORDER = ["frontend", "languages", "backend", "ai", "devops"];
const groups = ORDER.map((id) => SkillGroups.find((g) => g.id === id)).filter(Boolean);

// How a project goes from idea to production, with the tools used at each step.
const FLOW = [
  { step: "Design", tools: "Figma" },
  { step: "Frontend", tools: "React, Next.js" },
  { step: "API", tools: "NestJS, Express" },
  { step: "Data", tools: "PostgreSQL, MongoDB" },
  { step: "Ship", tools: "Docker, VPS" },
];

const SkillCard = ({ group, index }) => (
  <Reveal delay={index * 80} className={`card flex flex-col p-6 md:p-7 ${SPANS[group.id] ?? "lg:col-span-2"}`}>
    <div>
      <span className="display text-sm text-navy">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="display mt-1 text-2xl md:text-3xl">{group.label}</h3>
      <p className="note mt-1 text-lg text-ink/50">{group.note}</p>
    </div>
    <ul className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:[grid-template-columns:repeat(auto-fill,minmax(6.5rem,1fr))]">
      {group.items.map(({ title, icon: Icon }, i) => (
        <li key={title} className="pop" style={{ "--i": i }}>
          <span className="group flex h-full flex-col items-center justify-center gap-2 rounded-2xl bg-paper px-2 py-4 text-center ring-1 ring-inset ring-ink/[0.06] transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5 hover:bg-navy hover:text-white">
            <Icon aria-hidden="true" size={22} className="text-ink/80 transition-colors group-hover:text-white" />
            <span className="text-xs font-medium leading-tight">{title}</span>
          </span>
        </li>
      ))}
    </ul>
  </Reveal>
);

const Skills = () => (
  <section id="skills" name="skills" aria-labelledby="skills-title" className="section">
    <div className="page-x">
      <SectionHeading
        id="skills-title"
        title="Skills"
        note="my toolbox"
        intro="From the first Figma mockup to the API, the database and the production server."
      />

      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {groups.map((group, i) => (
          <SkillCard key={group.id} group={group} index={i} />
        ))}

        {/* How the tools fit together */}
        <Reveal
          delay={groups.length * 80}
          className="panel relative overflow-hidden border border-ink/[0.07] bg-white p-6 md:col-span-2 md:p-8 lg:col-span-4"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,#fffdf5_0%,rgba(149,177,238,0.35)_100%)]"
          />
          <div className="relative flex h-full flex-col justify-between gap-10">
            <h3 className="display text-2xl md:text-3xl">
              From mockup <span className="note text-navy">to production</span>
            </h3>
            <ol className="relative grid gap-6 sm:grid-cols-5 sm:gap-3">
              {/* Thin connector line, like the services line */}
              <span aria-hidden="true" className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-sky sm:left-0 sm:right-0 sm:top-[5px] sm:h-px sm:w-full" />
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
    </div>
  </section>
);

export default Skills;
