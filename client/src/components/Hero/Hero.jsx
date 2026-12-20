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

const Hero = () => {
  const reduced = useReducedMotion();
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section
      id="home"
      name="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-six"
    >
      <div className="page-x relative z-10 flex flex-1 flex-col items-center pb-[13.5rem] pt-32 text-center sm:pb-[16rem] md:pt-36 lg:pb-[17.5rem]">
        <p className="hero-line text-lg text-black/70" style={{ "--delay": "0ms" }}>
          Hi, I&apos;m
        </p>
        <h1
          id="hero-title"
          className="hero-line mt-3 font-display text-[clamp(3.4rem,17vw,5.5rem)] leading-[0.95] text-primary md:whitespace-nowrap md:text-[clamp(4.5rem,9.4vw,8.5rem)]"
          style={{ "--delay": "80ms" }}
        >
          Chami Meriem
        </h1>

        <p
          className="hero-line mt-7 max-w-2xl text-lg leading-relaxed text-black/75 md:text-xl"
          style={{ "--delay": "240ms" }}
        >
          I build web applications end to end: the interface in React and Next.js, the APIs and
          databases behind it, and the Docker setup that keeps it running in production.
        </p>

        <p
          className="hero-line mt-4 flex h-7 items-center justify-center gap-3 text-base font-semibold"
          style={{ "--delay": "340ms" }}
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
          {reduced ? (
            <span>Full-stack developer</span>
          ) : (
            <TypeAnimation sequence={ROLES} speed={55} repeat={Infinity} />
          )}
        </p>

        <div className="hero-line mt-8 flex flex-wrap justify-center gap-3" style={{ "--delay": "440ms" }}>
          <Link to="projects" href="#projects" {...scrollProps} className={buttonClasses("solid")}>
            See my projects
          </Link>
          <Link to="contact" href="#contact" {...scrollProps} className={buttonClasses("outline")}>
            Contact me
          </Link>
        </div>
      </div>

      {/* Lime half-sun with the portrait rising out of it */}
      <div
        aria-hidden="true"
        className="hero-sun absolute bottom-0 left-1/2 h-[10rem] w-[20rem] -translate-x-1/2 rounded-t-full bg-[linear-gradient(135deg,#f6ffd1_0%,#e9f79e_45%,#cfe86a_100%)] sm:h-[12.5rem] sm:w-[25rem] lg:h-[14rem] lg:w-[28rem]"
      />
      <div className="hero-arch absolute bottom-6 left-1/2 z-10 -ml-[4.75rem] h-[9.5rem] w-[9.5rem] overflow-hidden rounded-full border-[5px] border-white bg-second shadow-[0_0_0_1px_rgba(0,0,0,0.1)] sm:-ml-[5.75rem] sm:h-[11.5rem] sm:w-[11.5rem] lg:bottom-8 lg:-ml-[6.5rem] lg:h-[13rem] lg:w-[13rem]">
        <img
          src={personal}
          alt="Portrait of Chami Meriem"
          width="400"
          height="400"
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
};

const Stack = () => (
  <div className="bg-black py-4 text-third md:py-5">
    <Marquee items={STACK} />
  </div>
);

const HeroWithStack = () => (
  <>
    <Hero />
    <Stack />
  </>
);

export default HeroWithStack;
