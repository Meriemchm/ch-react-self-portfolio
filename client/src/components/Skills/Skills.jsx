import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Skill groups as a stack of numbered rows that shift left and right,
// each with a coloured number tab.
const TABS = ["bg-sky-soft", "bg-sky"];

const Skills = () => (
  <section id="skills" name="skills" aria-labelledby="skills-title" className="section">
    <div className="page-x">
      <SectionHeading
        id="skills-title"
        title="Skills"
        note="my toolbox"
        intro="From the first Figma mockup to the API, the database and the production server."
      />

      <ol className="mx-auto mt-16 flex max-w-5xl flex-col gap-3">
        {SkillGroups.map(({ id, label, note, items }, g) => (
          <Reveal
            as="li"
            key={id}
            delay={g * 90}
            className={g % 2 === 0 ? "md:mr-10" : "md:ml-10"}
          >
            <div className="card card-hover flex flex-col overflow-hidden md:flex-row">
              <div
                className={`flex items-center gap-4 px-6 py-4 md:w-64 md:shrink-0 md:flex-col md:items-start md:justify-center md:gap-1 md:py-6 ${
                  TABS[g % TABS.length]
                }`}
              >
                <span className="display text-3xl text-cobalt md:text-4xl">{String(g + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-lg font-medium leading-tight">{label}</span>
                  <span className="note text-lg text-ink/60">{note}</span>
                </span>
              </div>
              <ul className="flex flex-1 flex-wrap content-center gap-2.5 p-5 md:p-6">
                {items.map(({ title, icon: Icon }, i) => (
                  <li key={title} className="pop" style={{ "--i": i }}>
                    <span className="chip group py-1 pl-1 pr-3.5">
                      <span className="icon-dot h-7 w-7 group-hover:bg-cobalt group-hover:text-white">
                        <Icon aria-hidden="true" size={14} />
                      </span>
                      {title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Skills;
