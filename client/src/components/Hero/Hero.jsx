import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import personal from "../../assets/Images/personal.jpg";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";
import Marquee from "../ui/Marquee";

const ROLES = [
  "Full-stack developer",
  2000,
  "Frontend developer",
  2000,
  "API and integrations",
  2000,
  "Docker and VPS deployment",
  2000,
];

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

// Circular text badge around the portrait.
const RingText = () => (
  <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
    <defs>
      <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
    </defs>
    <circle cx="100" cy="100" r="100" className="fill-third" />
    <text className="fill-black font-display text-[17px]" letterSpacing="5.4">
      <textPath href="#ring">Web developer ✦ Oran, Algeria ✦</textPath>
    </text>
  </svg>
);

const Hero = () => {
  const reduced = useReducedMotion();
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section id="home" name="home" aria-labelledby="hero-title" className="relative bg-six">
      <div className="page-x grid min-h-[100svh] items-center gap-12 pb-16 pt-28 lg:grid-cols-12 lg:gap-8 lg:pt-24">
        {/* Text */}
        <div className="lg:col-span-7">
          <p className="hero-line mb-5 text-lg text-black/70" style={{ "--delay": "0ms" }}>
            Hi, I&apos;m
          </p>
          <h1
            id="hero-title"
            className="font-display text-[clamp(3.25rem,19vw,7rem)] leading-[0.92] text-primary lg:text-[clamp(4.5rem,8.4vw,8.25rem)]"
          >
            <span className="hero-line block" style={{ "--delay": "80ms" }}>
              Chami
            </span>
            <span className="hero-line block" style={{ "--delay": "180ms" }}>
              Meriem
            </span>
          </h1>

          <p
            className="hero-line mt-8 max-w-xl text-lg leading-relaxed text-black/80 md:text-xl"
            style={{ "--delay": "320ms" }}
          >
            I build web applications end to end: the interface in React and Next.js, the APIs
            and databases behind it, and the Docker setup that keeps it running in production.
          </p>

          <p
            className="hero-line mt-5 flex h-7 items-center gap-3 text-base font-semibold"
            style={{ "--delay": "420ms" }}
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
            {reduced ? (
              <span>Full-stack developer</span>
            ) : (
              <TypeAnimation sequence={ROLES} speed={55} repeat={Infinity} />
            )}
          </p>

          <div className="hero-line mt-9 flex flex-wrap gap-3" style={{ "--delay": "520ms" }}>
            <Link to="projects" href="#projects" {...scrollProps} className={buttonClasses("solid")}>
              See my projects
            </Link>
            <Link to="contact" href="#contact" {...scrollProps} className={buttonClasses("outline")}>
              Contact me
            </Link>
          </div>
        </div>

        {/* Portrait: arch frame rising out of the lime half-sun */}
        <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:col-span-5 lg:max-w-[26rem]">
          <div className="relative aspect-[4/5]">
            <div
              aria-hidden="true"
              className="hero-sun absolute inset-x-[-12%] bottom-0 h-1/2 rounded-t-full bg-[linear-gradient(135deg,#f6ffd1_0%,#e9f79e_45%,#cfe86a_100%)]"
            />
            <div className="hero-arch absolute inset-x-[8%] bottom-0 top-0 overflow-hidden rounded-t-full border-[6px] border-white bg-second shadow-[0_0_0_1px_rgba(0,0,0,0.12)]">
              <img
                src={personal}
                alt="Portrait of Chami Meriem"
                width="400"
                height="400"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -left-2 top-[8%] h-28 w-28 sm:h-32 sm:w-32">
              <div className="spin-slow h-full w-full">
                <RingText />
              </div>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 fill-primary"
              >
                <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black py-4 text-third md:py-5">
        <Marquee items={STACK} />
      </div>
    </section>
  );
};

export default Hero;
