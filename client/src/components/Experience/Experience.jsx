import { Experience as Jobs } from "../../Data/Experience";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechBadges from "../ui/TechBadges";

const Experience = () => (
  <section
    id="experience"
    name="experience"
    aria-labelledby="experience-title"
    className="bg-black py-24 text-white md:py-32"
  >
    <div className="page-x">
      <SectionHeading
        id="experience-title"
        tone="light"
        title="Experience"
        intro="Frontend and backend work, API integrations, and the deployments that put them online."
      />

      <ol className="mt-16 border-t border-white/15">
        {Jobs.map(({ id, role, company, location, period, points, tags }, i) => (
          <Reveal
            as="li"
            key={id}
            delay={i * 80}
            className="group grid gap-6 border-b border-white/15 py-10 md:grid-cols-12 md:gap-8 md:py-12"
          >
            <div className="md:col-span-3">
              <p className="font-semibold text-third">{period}</p>
              <p className="mt-1 text-sm text-white/55">{location}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="font-display text-2xl leading-tight md:text-4xl">
                {role}
                <span className="mt-1 block font-sans text-lg font-medium text-white/70 md:text-xl">
                  {company}
                </span>
              </h3>
              <ul className="mt-6 max-w-3xl space-y-3 text-base leading-relaxed text-white/80">
                {points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-second" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <TechBadges techs={tags} tone="light" />
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
