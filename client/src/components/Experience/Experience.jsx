import Marquee from "../ui/Marquee";
// The timeline and Education are switched off below. To show them again,
// restore these imports and uncomment the blocks:
// import { Education, Experience as Jobs } from "../../Data/Experience";
// import Reveal from "../ui/Reveal";
// import SectionHeading from "../ui/SectionHeading";
// import TechBadges from "../ui/TechBadges";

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
  // Only the scrolling stack band is shown for now.
  <section id="experience" name="experience" aria-label="Tech stack" className="overflow-hidden pb-12 md:pb-20">
    <div className="border-y border-ink/10 py-4 text-ink md:py-6">
      <Marquee items={STACK} />
    </div>

    <div className="page-x">
      {/* <SectionHeading
        id="experience-title"
        title="Experience"
        note="where I’ve worked"
        intro="Frontend and backend work, API integrations, and the deployments that put them online."
      /> */}

   

      {/* <Reveal className="mt-24 grid gap-8 md:grid-cols-4">
        <h3 className="display text-4xl md:text-5xl">Education</h3>
        <ol className="grid gap-4 sm:grid-cols-2 md:col-span-3">
          {Education.map(({ id, title, school, period }) => (
            <li key={id} className="card card-hover p-6">
              <span className="badge">{period}</span>
              <p className="mt-4 text-lg font-medium leading-snug">{title}</p>
              <p className="mt-1 text-sm text-ink/55">{school}</p>
            </li>
          ))}
        </ol>
      </Reveal> */}
    </div>
  </section>
);

export default Experience;
