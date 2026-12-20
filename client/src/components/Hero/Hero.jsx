import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { Projects } from "../../Data/Projects";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";
import {
  ClipboardClip,
  MetalStar,
  PaperClip,
  PuffyHeart,
  SafetyPin,
  SewButton,
  StarPaperClip,
  TClip,
  WireBinderClip,
} from "../ui/Stationery";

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


// Stationery dressing per card: a different clip on the top edge and one
// small charm or pin on a corner. Cards 0 and 4 only show from md up.
const DRESSING = [
  {
    clip: <WireBinderClip />,
    clipAt: "-top-[2.2rem] left-1/2 w-10 -translate-x-1/2 md:-top-[2.7rem] md:w-12",
    charm: <MetalStar />,
    at: "-bottom-3 -left-3 w-7 md:w-9",
  },
  {
    clip: <StarPaperClip />,
    clipAt: "-top-[1.35rem] left-1/2 w-12 -translate-x-1/2 rotate-[8deg] md:-top-[1.6rem] md:w-14",
    charm: <SewButton tone="sky" />,
    at: "-right-3 -top-3 w-7 md:w-9",
  },
  {
    clip: <ClipboardClip />,
    clipAt: "-top-[2.1rem] left-1/2 w-20 -translate-x-1/2 md:-top-[2.5rem] md:w-24",
    charm: <PuffyHeart tone="cream" />,
    at: "-bottom-3 -left-4 w-8 md:w-10",
  },
  {
    clip: <TClip />,
    clipAt: "-top-[0.8rem] left-1/2 w-9 -translate-x-1/2 md:-top-[1rem] md:w-11",
    charm: <SafetyPin />,
    at: "-bottom-1 -right-5 w-12 rotate-[-28deg] md:w-16",
  },
  {
    clip: <PaperClip />,
    clipAt: "-top-[1.3rem] left-[30%] w-5 rotate-[-6deg] md:-top-[1.6rem] md:w-6",
    charm: <MetalStar />,
    at: "-right-3 -top-3 w-7 md:w-9",
  },
];

// Clip and charm drop in after the card rises.
const Dropped = ({ className, i, children }) => (
  <span className={`absolute z-10 ${className}`}>
    <span className="fastener-in block [filter:drop-shadow(0_3px_3px_rgba(17,17,17,0.16))]" style={{ "--i": i }}>
      {children}
    </span>
  </span>
);

const CardDressing = ({ i }) => {
  const { clip, clipAt, charm, at } = DRESSING[i];
  return (
    <>
      <Dropped i={i} className={clipAt}>
        <span className="block [&>svg]:w-full">{clip}</span>
      </Dropped>
      <Dropped i={i + 1} className={at}>
        <span className="block [&>svg]:w-full">{charm}</span>
      </Dropped>
    </>
  );
};

const Hero = () => {
  const reduced = useReducedMotion();
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section
      id="home"
      name="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-32 md:pt-40"
    >
      <div className="page-x relative z-10 flex flex-col items-center text-center">
        {/* <p
          className="hero-line badge badge-dot"
          style={{ "--delay": "0ms" }}
        >
          Full-stack developer in Oran, Algeria
        </p> */}

        <h1 id="hero-title" className="mt-7 max-w-5xl">
          <span
            className="hero-line display block text-[clamp(2.75rem,7.5vw,6rem)] text-navy"
            style={{ "--delay": "80ms" }}
          >
            Hey, I’m Chami Meriem.
          </span>
          <span
            className="hero-line note block min-h-[1.1em] text-[clamp(2.75rem,7.5vw,6rem)] leading-[1.05] text-ink"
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
              className={buttonClasses("solid", "px-7 py-3.5")}
            >
              Contact me
            </Link>
            <Link to="about" href="#about" {...scrollProps} className={buttonClasses("outline", "border-transparent")}>
              About me
            </Link>
          </div>

          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="text-sm leading-snug text-ink/65">
              <span className="block tracking-[0.15em] text-navy" role="img" aria-label="Highly rated, five stars">
                ★★★★★
              </span>
              <span className="font-medium text-ink">10+ projects delivered</span>, 4+ years of experience
            </span>
          </div>
        </div>
      </div>

      {/* Arch with project screenshots rising out of it */}
      <div className="relative mt-16 h-[13rem] sm:h-[17rem] md:mt-20 md:h-[20rem]" aria-hidden="true">
        <div className="absolute left-1/2 top-10 w-[150vw] -translate-x-1/2 sm:top-14 md:top-16 md:w-[min(1500px,118vw)]">
          <div className="hero-arch aspect-[2/1] rounded-t-full bg-[linear-gradient(180deg,#95b1ee_0%,#c7d6f6_45%,#fffdf5_92%)]" />
        </div>

        <ul className="absolute inset-x-0 top-0 flex justify-center gap-3 px-4 sm:gap-5">
          {cards.map((p, i) => (
            <li
              key={p.id}
              className={`hero-card shrink-0 ${i === 0 || i === 4 ? "hidden md:block" : ""}`}
              style={{ "--i": i }}
            >
              <div
                className="relative"
                style={{ transform: `translateY(${FAN[i].y}px) rotate(${FAN[i].rot}deg)` }}
              >
                <div className="relative w-[11rem] overflow-hidden rounded-2xl border border-ink/10 bg-white p-1 shadow-[0_30px_60px_-25px_rgba(17,17,17,0.45)] sm:w-[15rem] md:w-[16rem] lg:w-[19rem]">
                  <img
                    src={p.src[0]}
                    alt=""
                    className="aspect-[4/3] w-full rounded-xl object-cover object-top"
                  />
                </div>
                <CardDressing i={i} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
