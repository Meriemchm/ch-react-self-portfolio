import { SkillGroups } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Rotations used for the stickers, cycled so the board looks hand-placed.
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5, 0];

const Skills = () => (
  <section id="skills" name="skills" aria-labelledby="skills-title" className="grid-paper bg-six py-24 md:py-32">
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
            className={`relative rounded-[1.75rem] border-2 border-ink bg-white p-6 shadow-sticker md:p-7 ${
              id === "backend" ? "lg:row-span-2" : ""
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="display text-3xl">{label}</h3>
              <span className="note text-2xl text-primary">{note}</span>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {items.map(({ title, icon: Icon }, i) => (
                <li
                  key={title}
                  className="pop"
                  style={{ "--i": i }}
                >
                  <span
                    className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-six py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-[transform,background-color] duration-300 hover:!rotate-0 hover:bg-third"
                    style={{ transform: `rotate(${TILTS[(i + g) % TILTS.length]}deg)` }}
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-six transition-colors duration-300 group-hover:bg-primary">
                      <Icon aria-hidden="true" size={16} />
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
