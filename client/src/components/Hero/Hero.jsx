import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";

const ROLES = [
  "Full-Stack Developer",
  2000,
  "Master’s Degree in Artificial Intelligence",
  3000,
  "Frontend Developer",
  2000,
];

// Small stat used on both sides of the hero (desktop only).
const Stat = ({ value, label, align = "left" }) => (
  <div className={align === "right" ? "text-right" : ""}>
    <p className="font-display text-4xl leading-none text-black">{value}</p>
    <p className="mt-2 text-sm text-black/55">{label}</p>
  </div>
);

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
      {/* Half-sun background, with a thin outline ring for depth */}
      <div aria-hidden="true" className="hero-sun absolute bottom-0 left-1/2 w-[min(660px,88vw,66svh)] -translate-x-1/2">
        <div className="absolute -inset-x-8 -top-8 bottom-0 rounded-t-full border border-b-0 border-[#cfe86a] sm:-inset-x-12 sm:-top-12" />
        <div className="aspect-[2/1] rounded-t-full bg-[linear-gradient(135deg,#f6ffd1_0%,#e9f79e_45%,#cfe86a_100%)] shadow-[inset_0_24px_48px_-24px_rgba(255,255,255,0.9)]" />
      </div>

      {/* Left side */}
      <div className="hero-side absolute left-12 top-1/2 z-10 hidden max-w-[16rem] -translate-y-1/2 flex-col gap-8 border-l border-black/15 pl-6 xl:left-16 xl:flex">
        <p className="text-[15px] italic leading-relaxed text-black/70">
          “Building clean, scalable and modern applications with a strong focus on performance
          and user experience.”
        </p>
        <Stat value="4+ Years" label="Experience" />
      </div>

      {/* Right side */}
      <div className="hero-side absolute right-12 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-8 border-r border-black/15 pr-6 xl:right-16 xl:flex">
        <div className="text-right">
          <p className="text-xl tracking-[0.2em] text-primary" role="img" aria-label="Five stars">
            ★★★★★
          </p>
          <p className="mt-2 text-sm text-black/55">Highly Rated</p>
        </div>
        <Stat value="10+" label="Projects Delivered" align="right" />
      </div>

      {/* Centre */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center gap-8 px-5 pb-[calc(min(660px,88vw,66svh)/2_+_4.5rem)] pt-28 text-center">
        <div className="flex flex-col font-display">
          <p
            className="hero-line self-start text-base capitalize text-black/70 md:text-lg"
            style={{ "--delay": "0ms" }}
          >
            Hey I’m,
          </p>
          <h1
            id="hero-title"
            className="hero-line text-[clamp(2.6rem,12vw,6.5rem)] font-extrabold uppercase leading-[0.95] text-primary"
            style={{ "--delay": "100ms" }}
          >
            Chami <span className="block sm:inline">Meriem</span>
          </h1>
        </div>

        <p
          className="hero-line min-h-5 text-xs uppercase tracking-[0.25em] text-black/55 md:text-sm"
          style={{ "--delay": "260ms" }}
        >
          {reduced ? "Full-Stack Developer" : <TypeAnimation sequence={ROLES} speed={60} repeat={Infinity} />}
        </p>

        <div
          className="hero-line flex flex-wrap justify-center gap-2 rounded-full border border-black/10 bg-white/70 p-2 shadow-[0_8px_30px_-12px_rgba(100,57,191,0.35)] backdrop-blur-md"
          style={{ "--delay": "380ms" }}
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
          className="hero-line grid grid-flow-col grid-rows-2 gap-x-10 gap-y-1 text-center xl:hidden"
          style={{ "--delay": "480ms" }}
        >
          <dt className="order-2 text-xs text-black/55">Experience</dt>
          <dd className="order-1 font-display text-2xl">4+ Years</dd>
          <dt className="order-4 text-xs text-black/55">Projects Delivered</dt>
          <dd className="order-3 font-display text-2xl">10+</dd>
        </dl>
      </div>
    </section>
  );
};

export default Hero;
