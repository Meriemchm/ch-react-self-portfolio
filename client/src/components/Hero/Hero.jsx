import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { Projects } from "../../Data/Projects";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";

const ROLES = [
  "Full-stack developer.",
  2200,
  "Frontend developer.",
  2200,
  "Master’s in AI.",
  2200,
];

// Screenshots shown as cards rising out of the arch, from left to right.
const CARD_TITLES = ["flexflow", "Pygmalion Agency", "e-commerce", "The Good Spot", "AI. Studio"];
const cards = CARD_TITLES.map((t) => Projects.find((p) => p.title === t)).filter(Boolean);
const FAN = [
  { rot: -6, y: 48 },
  { rot: -3, y: 14 },
  { rot: 0, y: 0 },
  { rot: 3, y: 14 },
  { rot: 6, y: 48 },
];

const Hero = () => {
  const reduced = useReducedMotion();
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section
      id="home"
      name="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-six pt-32 md:pt-40"
    >
      <div className="page-x relative z-10 flex flex-col items-center text-center">
        <p
          className="hero-line inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-sm text-ink/70 backdrop-blur"
          style={{ "--delay": "0ms" }}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
          Full-stack developer in Oran, Algeria
        </p>

        <h1 id="hero-title" className="mt-7 max-w-5xl">
          <span
            className="hero-line display block text-[clamp(2.75rem,8vw,6.25rem)] text-ink"
            style={{ "--delay": "80ms" }}
          >
            Hey, I’m Chami Meriem.
          </span>
          <span
            className="hero-line note block min-h-[1.1em] text-[clamp(2.75rem,8vw,6.25rem)] text-primary"
            style={{ "--delay": "180ms" }}
          >
            {reduced ? "Full-stack developer." : <TypeAnimation sequence={ROLES} speed={50} repeat={Infinity} />}
          </span>
        </h1>

        <p
          className="hero-line mt-6 max-w-xl text-base leading-relaxed text-ink/65 md:text-lg"
          style={{ "--delay": "280ms" }}
        >
          “Building clean, scalable and modern applications with a strong focus on performance and
          user experience.”
        </p>

        <div
          className="hero-line mt-9 flex flex-col items-center gap-6 sm:flex-row sm:gap-8"
          style={{ "--delay": "380ms" }}
        >
          <div className="flex items-center gap-2">
            <Link
              to="contact"
              href="#contact"
              {...scrollProps}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-six shadow-[0_10px_30px_-10px_rgba(30,20,51,0.6)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-primary"
            >
              Contact me
            </Link>
            <Link to="about" href="#about" {...scrollProps} className={buttonClasses("outline", "border-transparent !shadow-none")}>
              About me
            </Link>
          </div>

          <div className="flex items-center gap-3 text-left">
            <span className="text-sm leading-snug text-ink/65">
              <span className="block tracking-[0.15em] text-primary" role="img" aria-label="Highly rated, five stars">
                ★★★★★
              </span>
              <span className="font-semibold text-ink">10+ projects delivered</span>, 4+ years of experience
            </span>
          </div>
        </div>
      </div>

      {/* Arch with project screenshots rising out of it */}
      <div className="relative mt-16 h-[13rem] sm:h-[17rem] md:mt-20 md:h-[20rem]" aria-hidden="true">
        <div className="absolute left-1/2 top-10 w-[150vw] -translate-x-1/2 sm:top-14 md:top-16 md:w-[min(1500px,118vw)]">
          <div className="hero-arch aspect-[2/1] rounded-t-full bg-[radial-gradient(120%_70%_at_50%_0%,#7d55d6_0%,#6439BF_35%,#3d2385_100%)]" />
        </div>

        <ul className="absolute inset-x-0 top-0 flex justify-center gap-3 px-4 sm:gap-5">
          {cards.map((p, i) => (
            <li
              key={p.id}
              className={`hero-card shrink-0 ${i === 0 || i === 4 ? "hidden md:block" : ""}`}
              style={{ "--i": i }}
            >
              <div
                className="w-[11rem] overflow-hidden rounded-2xl border-4 border-six bg-white shadow-[0_30px_60px_-25px_rgba(30,20,51,0.55)] sm:w-[15rem] md:w-[16rem] lg:w-[19rem]"
                style={{ transform: `translateY(${FAN[i].y}px) rotate(${FAN[i].rot}deg)` }}
              >
                <img
                  src={p.src[0]}
                  alt=""
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
