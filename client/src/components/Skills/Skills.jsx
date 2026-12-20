import { Techs } from "../../Data/Techs";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const GROUPS = [
  { type: "programming languages", label: "Languages" },
  { type: "framework", label: "Frameworks" },
  { type: "database & backend", label: "Databases and backend" },
  { type: "others", label: "Tools and deployment" },
];

const Skills = () => (
  <section id="skills" name="skills" aria-labelledby="skills-title" className="bg-six py-24 md:py-32">
    <div className="page-x">
      <SectionHeading
        id="skills-title"
        title="Skills"
        intro="The tools I use from the first mockup to the production server."
      />

      <div className="mt-16 border-t border-black/15">
        {GROUPS.map(({ type, label }, i) => (
          <Reveal
            key={type}
            delay={i * 60}
            className="grid gap-6 border-b border-black/15 py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <h3 className="text-lg font-semibold md:col-span-3 md:pt-4">{label}</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-5 md:col-span-9">
              {Techs.filter((t) => t.type === type).map(({ id, title, child, style }) => (
                <li key={id} className="group flex w-[6.5rem] flex-col items-center gap-3 text-center">
                  <span
                    className={`grid h-16 w-16 place-items-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-8deg] [&_svg]:h-7 [&_svg]:w-7 ${style}`}
                    aria-hidden="true"
                  >
                    {child}
                  </span>
                  <span className="text-sm font-medium capitalize">{title}</span>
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
