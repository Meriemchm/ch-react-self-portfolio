import { useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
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

const Experience = () => {
  const [paused, setPaused] = useState(false);

  // Stops every looping animation of the page (.motion-paused in index.css).
  const togglePause = () => {
    document.documentElement.classList.toggle("motion-paused", !paused);
    setPaused(!paused);
  };

  // Only the scrolling stack band is shown for now.
  return (
  <section id="experience" name="experience" aria-label="Tech stack" className="overflow-hidden pb-12 md:pb-20">
    <div className="py-4 text-ink md:py-6">
      <Marquee items={STACK} />
    </div>

    <div className="page-x">
      {/* Sits in the section's bottom padding, so it adds no height */}
      <div className="-mb-11 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Play animations" : "Pause animations"}
          title={paused ? "Play animations" : "Pause animations"}
          className="grid h-11 w-11 place-items-center rounded-full text-ink/65 transition-colors duration-300 hover:bg-lime hover:text-ink focus-visible:rounded-full"
        >
          {paused ? <FiPlay aria-hidden="true" size={16} /> : <FiPause aria-hidden="true" size={16} />}
        </button>
      </div>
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
};

export default Experience;
