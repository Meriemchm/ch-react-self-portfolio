import { useState } from "react";
import { Link } from "react-scroll";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Projects } from "../../Data/Projects";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";

const find = (title) => Projects.find((p) => p.title === title);

// What I do, each shown with one real project. On wide screens the cards
// form an accordion: the hovered or focused card widens.
const AREAS = [
  {
    id: "fullstack",
    label: "Full-stack apps",
    text: "Web apps with their APIs and databases, built with Next.js, NestJS and Express and shipped with Docker.",
    project: find("e-commerce"),
    tone: "bg-lime",
  },
  {
    id: "websites",
    label: "Client websites",
    text: "Fast, polished showcase sites for agencies, studios and small businesses.",
    project: find("Pygmalion Agency"),
    tone: "bg-sky",
  },
  {
    id: "ai",
    label: "AI & data",
    text: "A Master’s in AI: computer vision, deep learning and data preprocessing.",
    project: find("AI. Studio"),
    tone: "bg-white",
  },
].filter((area) => area.project);

const Hero = () => {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(AREAS[0]?.id);
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section id="home" name="home" aria-labelledby="hero-title" className="pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="page-x">
        <p className="hero-line kicker" style={{ "--delay": "0ms" }}>
          Full-stack developer in Oran, Algeria
        </p>
        <h1
          id="hero-title"
          className="hero-line display mt-5 max-w-[17ch] text-[clamp(2.6rem,5.4vw,4.5rem)] lg:max-w-none"
          style={{ "--delay": "90ms" }}
        >
          Hi, I’m Chami Meriem.
          <br />I build <span className="mark">clean, scalable</span> web apps.
        </h1>

        <div
          className="hero-line mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          style={{ "--delay": "200ms" }}
        >
          <p className="max-w-md leading-relaxed text-ink/65 md:text-lg">
            From the first Figma mockup to the API, the database and the production server.
            10+ projects delivered over 4+ years.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to="contact"
              href="#contact"
              {...scrollProps}
              className={buttonClasses("solid", "group py-2 pl-6 pr-2")}
            >
              Contact me
              <span className="arrow-dot group-hover:translate-x-0.5">
                <FiArrowRight aria-hidden="true" />
              </span>
            </Link>
            <a href="/CHAMI_Meriem_CV.pdf" target="_blank" rel="noopener noreferrer" className={buttonClasses("outline")}>
              Download CV
            </a>
          </div>
        </div>

        <ul
          className="hero-line mt-10 flex flex-col gap-3 md:h-[30rem] md:flex-row md:gap-4"
          style={{ "--delay": "300ms" }}
        >
          {AREAS.map(({ id, label, text, project, tone }) => (
            <li
              key={id}
              data-active={active === id}
              onMouseEnter={() => setActive(id)}
              onFocus={() => setActive(id)}
              className={`group relative min-h-[22rem] overflow-hidden rounded-[1.5rem] border border-ink/[0.06] md:min-h-0 md:rounded-block md:transition-[flex-grow] md:duration-700 md:ease-[cubic-bezier(0.22,1,0.36,1)] ${tone} ${
                active === id ? "md:flex-[3.2]" : "md:flex-1"
              }`}
            >
              {/* Collapsed label, read bottom to top */}
              <span
                aria-hidden="true"
                className="absolute bottom-7 left-6 hidden rotate-180 text-2xl font-medium tracking-tight transition-opacity duration-300 [writing-mode:vertical-rl] md:block md:group-data-[active=true]:opacity-0"
              >
                {label}
              </span>

              <div className="relative z-10 flex flex-col p-6 transition-opacity duration-500 md:p-8 md:opacity-0 md:group-data-[active=true]:opacity-100 md:group-data-[active=true]:delay-200">
                <h2 className="display text-3xl md:text-4xl">{label}</h2>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/70 md:text-base">{text}</p>
                <Link
                  to="projects"
                  href="#projects"
                  {...scrollProps}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium"
                >
                  <span className="link capitalize">See {project.title}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>

              <img
                src={project.src[0]}
                alt=""
                className="absolute -bottom-6 -right-8 w-[78%] max-w-[34rem] rounded-2xl border border-ink/10 object-cover object-top shadow-lift transition-[transform,opacity] duration-700 md:w-[62%] md:translate-y-8 md:opacity-0 md:group-data-[active=true]:translate-y-0 md:group-data-[active=true]:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
