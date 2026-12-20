import { Education, Experience as Jobs } from "../../Data/Experience";
import Marquee from "../ui/Marquee";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechBadges from "../ui/TechBadges";

const STACK = [
  "React",
  "Next.js",
  "Express",
  "REST APIs",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Docker",
  "VPS hosting",
  "Tailwind CSS",
];

const Experience = () => (
  <section
    id="experience"
    name="experience"
    aria-labelledby="experience-title"
    className="bg-black pb-24 text-white md:pb-32"
  >
    <div className="border-b border-white/15 py-4 text-third md:py-5">
      <Marquee items={STACK} />
    </div>
    <div className="page-x pt-20 md:pt-28">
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

      <Reveal className="mt-20 grid gap-8 md:grid-cols-12">
        <h3 className="font-display text-3xl md:col-span-3">Education</h3>
        <ol className="grid gap-6 sm:grid-cols-3 md:col-span-9">
          {Education.map(({ id, title, school, period }) => (
            <li key={id} className="border-t border-white/25 pt-4">
              <p className="text-sm font-semibold text-third">{period}</p>
              <p className="mt-2 font-semibold">{title}</p>
              <p className="mt-1 text-sm text-white/60">{school}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);

export default Experience;
