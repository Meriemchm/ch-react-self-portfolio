import { Link } from "react-scroll";
import { FiArrowUpRight } from "react-icons/fi";
import { ServicesData } from "../../Data/ServicesData";
import useReducedMotion from "../../hooks/useReducedMotion";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Services as postage stamps at different heights on a wavy line: a blue
// picture area with the icon, the title and a number like a stamp value.
const OFFSETS = ["lg:mt-0", "lg:mt-16", "lg:mt-6", "lg:mt-24"];
// Resting tilt of each stamp, cycled; it straightens on hover.
const TILTS = [-1.5, 1.2, -1, 1.5];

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

        <Reveal as="div" className="reveal-static-lite relative mt-20">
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
              stroke="#95B1EE"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
          </svg>

          <ul className="relative grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {ServicesData.map(({ id, src, title, description, image }, i) => (
              <Reveal as="li" key={id} delay={i * 110} className={OFFSETS[i % OFFSETS.length]}>
                <div
                  className="stamp group flex h-full flex-col transition-transform duration-500 ease-out [transform:rotate(var(--tilt))] hover:[transform:rotate(0deg)_translateY(-8px)]"
                  style={{ "--tilt": `${TILTS[i % TILTS.length]}deg` }}
                >
                  {/* Picture area, in the blue of a stamp print */}
                  <span className="relative block aspect-[4/3] overflow-hidden border border-ink/10 bg-sky/60">
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top mix-blend-multiply grayscale lite:mix-blend-normal lite:grayscale-0 lite:transition-none transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:mix-blend-normal"
                    />
                    {/* Icon badge, like the value printed on a stamp */}
                    <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-white text-navy shadow-soft [&_svg]:h-4 [&_svg]:w-4">
                      {src}
                    </span>
                  </span>
                  <span className="mt-3 flex items-end justify-between gap-3 px-1">
                    <h3 className="note text-[1.6rem] leading-tight text-navy">{title.trim()}</h3>
                    <span className="display shrink-0 pb-1 text-lg text-navy">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <p className="mt-2 flex-1 px-1 text-sm leading-relaxed text-ink/65">{description}</p>
                  <Link
                    to="contact"
                    href="#contact"
                    smooth={!reduced}
                    duration={600}
                    offset={-88}
                    className="mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 px-1 text-sm font-medium"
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
