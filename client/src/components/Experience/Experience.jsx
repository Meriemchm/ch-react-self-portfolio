import { Education, Experience as Jobs } from "../../Data/Experience";
import Marquee from "../ui/Marquee";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechBadges from "../ui/TechBadges";

const STACK = [
  "React",
  "Next.js",
  "NestJS",
  "Express",
  "REST APIs",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Docker",
  "Linux",
  "VPS hosting",
  "Tailwind CSS",
];

const Experience = () => (
  <section
    id="experience"
    name="experience"
    aria-labelledby="experience-title"
    className="overflow-hidden bg-ink pb-24 text-six md:pb-32"
  >
    <div className="-rotate-1 scale-[1.02] border-y-2 border-ink bg-third py-3 text-ink md:py-4">
      <Marquee items={STACK} />
    </div>

    <div className="page-x pt-20 md:pt-28">
      <SectionHeading
        id="experience-title"
        tone="light"
        title="Experience"
        note="where I've worked"
        intro="Frontend and backend work, API integrations, and the deployments that put them online."
      />

      <Reveal as="div" className="relative mt-16 md:mt-20">
        {/* Timeline rail */}
        <span
          aria-hidden="true"
          className="draw-y absolute bottom-0 left-[7px] top-2 w-0.5 bg-six/20 md:left-[calc(25%+7px)]"
        />
        <ol className="flex flex-col gap-14 md:gap-16">
          {Jobs.map(({ id, role, company, location, period, points, tags }, i) => (
            <Reveal as="li" key={id} delay={i * 120} className="relative grid gap-4 pl-10 md:grid-cols-4 md:gap-8 md:pl-0">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-ink ring-2 md:left-[25%] ${
                  i === 0 ? "bg-coral ring-coral/40" : "bg-third ring-third/30"
                }`}
              />
              <div className="md:pr-10 md:text-right">
                <p className="font-semibold text-third">{period}</p>
                <p className="mt-1 text-sm text-six/55">{location}</p>
              </div>
              <div className="md:col-span-3 md:pl-12">
                <h3 className="display text-4xl md:text-6xl">{role}</h3>
                <p className="mt-2 text-lg font-medium text-second md:text-xl">{company}</p>
                <ul className="mt-5 max-w-3xl space-y-3 leading-relaxed text-six/80">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-3 shrink-0 rounded-full bg-coral" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <TechBadges techs={tags} tone="light" />
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-24 grid gap-8 md:grid-cols-4">
        <h3 className="display text-5xl md:text-6xl">Education</h3>
        <ol className="grid gap-4 sm:grid-cols-2 md:col-span-3">
          {Education.map(({ id, title, school, period }, i) => (
            <li
              key={id}
              className="rounded-2xl border-2 border-six/15 p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-third"
              style={{ "--i": i }}
            >
              <p className="text-sm font-semibold text-third">{period}</p>
              <p className="mt-2 text-lg font-semibold leading-snug">{title}</p>
              <p className="mt-1 text-sm text-six/60">{school}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);

export default Experience;
