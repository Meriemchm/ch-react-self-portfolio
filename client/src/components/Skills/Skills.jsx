import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const Skills = () => (
  <section id="skills" name="skills" aria-labelledby="skills-title" className="section">
    <div className="page-x">
      <SectionHeading
        id="skills-title"
        title="Skills"
        note="my toolbox"
        intro="From the first Figma mockup to the API, the database and the production server."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SkillGroups.map(({ id, label, note, items }, g) => (
          <Reveal
            key={id}
            delay={g * 90}
            className={`card card-hover p-6 md:p-7 ${id === "backend" ? "lg:row-span-2" : ""}`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="display text-2xl md:text-3xl">{label}</h3>
              <span className="note text-xl text-ink/55">{note}</span>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {items.map(({ title, icon: Icon }, i) => (
                <li key={title} className="pop" style={{ "--i": i }}>
                  <span className="chip group py-1 pl-1 pr-3.5 transition-colors duration-300 hover:text-ink">
                    <span className="icon-dot h-7 w-7 group-hover:bg-lime">
                      <Icon aria-hidden="true" size={14} />
                    </span>
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
