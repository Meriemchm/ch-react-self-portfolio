import { Link } from "react-scroll";
import { FiArrowUpRight } from "react-icons/fi";
import { ServicesData } from "../../Data/ServicesData";
import useReducedMotion from "../../hooks/useReducedMotion";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Cards sit at different heights on a wavy line, each with its title on a
// pill that overlaps the top edge.
const OFFSETS = ["lg:mt-0", "lg:mt-16", "lg:mt-6", "lg:mt-24"];
const PILLS = ["bg-sky-soft text-cobalt", "bg-cobalt text-white"];

const Services = () => {
  const reduced = useReducedMotion();
  return (
    <section id="services" name="services" aria-labelledby="services-title" className="section">
      <div className="page-x">
        <SectionHeading
          id="services-title"
          title="Services"
          note="for your project"
          intro="What I can build for you as a freelancer."
        />

        <Reveal as="div" className="relative mt-20">
          {/* Wavy line behind the cards, drawn on reveal */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -left-[4%] -top-16 hidden h-[calc(100%+8rem)] w-[108%] lg:block"
          >
            <path
              className="draw-path"
              pathLength="1"
              d="M0 120 C 140 -30, 300 20, 290 150 S 180 470, 420 440 S 640 60, 650 30 S 760 -20, 860 200 S 980 520, 1120 420 S 1230 200, 1200 90"
              fill="none"
              stroke="#B9CEEA"
              strokeWidth="10"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          </svg>

          <ul className="relative grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {ServicesData.map(({ id, src, title, description }, i) => (
              <Reveal as="li" key={id} delay={i * 110} className={OFFSETS[i % OFFSETS.length]}>
                <div className="card card-hover relative flex h-full flex-col px-6 pb-6 pt-10">
                  <h3
                    className={`absolute -top-4 left-5 right-5 truncate rounded-full px-4 py-2 text-center text-sm font-medium shadow-soft ${
                      PILLS[i % PILLS.length]
                    }`}
                  >
                    {title.trim()}
                  </h3>
                  <span className="icon-dot h-11 w-11 [&_svg]:h-5 [&_svg]:w-5">{src}</span>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/70">{description}</p>
                  <Link
                    to="contact"
                    href="#contact"
                    smooth={!reduced}
                    duration={600}
                    offset={-88}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium"
                  >
                    <span className="link">Ask about it</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
