import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";
import CountUp from "../ui/CountUp";
import Starburst from "../ui/Starburst";

const ROLES = [
  "Full-Stack Developer",
  2000,
  "Master’s Degree in Artificial Intelligence",
  3000,
  "Frontend Developer",
  2000,
  "NestJS & Next.js",
  2000,
];

// Splits the name into letters that bounce up one after another.
const Letters = ({ text, offset = 0 }) =>
  [...text].map((char, i) => (
    <span key={i} className="hero-letter" style={{ "--i": i + offset }} aria-hidden="true">
      {char}
    </span>
  ));

const Hero = () => {
  const reduced = useReducedMotion();
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section
      id="home"
      name="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-six"
    >
      {/* Half-sun background, with a dashed outline ring for depth */}
      <div
        aria-hidden="true"
        className="hero-sun absolute bottom-0 left-1/2 w-[min(660px,88vw,66svh)] -translate-x-1/2"
      >
        <div className="absolute -inset-x-8 -top-8 bottom-0 rounded-t-full border-2 border-b-0 border-dashed border-primary/25 sm:-inset-x-12 sm:-top-12" />
        <div className="aspect-[2/1] rounded-t-full bg-[linear-gradient(135deg,#f6ffd1_0%,#e9f79e_45%,#cfe86a_100%)] shadow-[inset_0_24px_48px_-24px_rgba(255,255,255,0.9)]" />
      </div>

      {/* Left side */}
      <div className="hero-side absolute left-12 top-1/2 z-10 hidden max-w-[16rem] -translate-y-1/2 flex-col gap-8 border-l-2 border-ink/15 pl-6 xl:left-16 xl:flex">
        <p className="text-[15px] leading-relaxed text-ink/70">
          “Building clean, scalable and modern applications with a strong focus on performance
          and user experience.”
        </p>
        <div>
          <p className="display text-6xl text-ink">
            <CountUp to={4} suffix="+" /> <span className="text-4xl">years</span>
          </p>
          <p className="mt-1 text-sm text-ink/55">Experience</p>
        </div>
      </div>

      {/* Right side */}
      <div className="hero-side absolute right-12 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-8 border-r-2 border-ink/15 pr-6 text-right xl:right-16 xl:flex">
        <div>
          <p className="text-xl tracking-[0.2em] text-coral" role="img" aria-label="Five stars">
            ★★★★★
          </p>
          <p className="mt-1 text-sm text-ink/55">Highly Rated</p>
        </div>
        <div>
          <p className="display text-6xl text-ink">
            <CountUp to={10} suffix="+" />
          </p>
          <p className="mt-1 text-sm text-ink/55">Projects Delivered</p>
        </div>
      </div>

      {/* Centre */}
      <div className="relative z-10 flex max-w-5xl flex-col items-center gap-7 px-5 pb-[calc(min(660px,88vw,66svh)/2_+_4rem)] pt-28 text-center">
        <div className="relative flex flex-col">
          <p
            className="hero-line note -mb-2 self-start -rotate-6 text-4xl md:-mb-4 md:text-6xl"
            style={{ "--delay": "0ms" }}
          >
            Hey I’m,
          </p>
          <h1
            id="hero-title"
            aria-label="Chami Meriem"
            className="display text-[clamp(4.2rem,21vw,7rem)] text-primary sm:text-[clamp(5rem,13.5vw,11.5rem)]"
          >
            <span className="block sm:inline">
              <Letters text="Chami" />
            </span>{" "}
            <span className="block sm:inline">
              <Letters text="Meriem" offset={5} />
            </span>
          </h1>
          <Starburst
            spin
            points={18}
            className="wiggle absolute -right-6 -top-10 h-24 w-24 sm:-right-14 sm:-top-12 sm:h-28 sm:w-28"
            fill="fill-coral"
          >
            <span className="block px-2 text-[11px] font-bold uppercase leading-tight text-ink sm:text-xs">
              Full-stack
              <br />
              dev
            </span>
          </Starburst>
        </div>

        <p
          className="hero-line min-h-5 text-xs font-medium uppercase tracking-[0.25em] text-ink/60 md:text-sm"
          style={{ "--delay": "650ms" }}
        >
          {reduced ? "Full-Stack Developer" : <TypeAnimation sequence={ROLES} speed={60} repeat={Infinity} />}
        </p>

        <div
          className="hero-line flex flex-wrap justify-center gap-2 rounded-full border-2 border-ink bg-white/80 p-2 shadow-sticker backdrop-blur-md"
          style={{ "--delay": "750ms" }}
        >
          <Link to="contact" href="#contact" {...scrollProps} className={buttonClasses("accent")}>
            Contact Me
          </Link>
          <Link
            to="about"
            href="#about"
            {...scrollProps}
            className={buttonClasses("outline", "border-transparent")}
          >
            About Me
          </Link>
        </div>

        {/* Stats for mobile and tablet (the side columns appear from xl) */}
        <dl
          className="hero-line grid grid-flow-col grid-rows-2 gap-x-10 text-center xl:hidden"
          style={{ "--delay": "850ms" }}
        >
          <dt className="order-2 text-xs text-ink/55">Experience</dt>
          <dd className="display order-1 text-4xl">4+ years</dd>
          <dt className="order-4 text-xs text-ink/55">Projects Delivered</dt>
          <dd className="display order-3 text-4xl">10+</dd>
        </dl>
      </div>
    </section>
  );
};

export default Hero;
