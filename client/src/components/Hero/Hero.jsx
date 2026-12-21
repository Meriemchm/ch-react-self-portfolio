import { useEffect, useRef, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import useOnScreen from "../../hooks/useOnScreen";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";
import flexflow from "../../assets/Images/hero/flexflow.webp";
import pygmalion from "../../assets/Images/hero/pygmalion-1.webp";
import adminDash from "../../assets/Images/hero/admin-dash.webp";
import theGoodSpot from "../../assets/Images/hero/thegoodspot-1.webp";
import aiStudio from "../../assets/Images/hero/ai-studio.webp";
import paperClip from "../../assets/Images/clips/paper-clip.webp";
import safetyPin from "../../assets/Images/clips/safety-pin.webp";
import tClip from "../../assets/Images/clips/t-clip.webp";
import wireBinder from "../../assets/Images/clips/wire-binder.webp";

const ROLE = "Full-stack developer.";
// Typed once, ending on the main role.
const ROLES = [ROLE, 1200, "Frontend developer.", 1200, "Master’s in AI.", 1200, ROLE, 800];

// Screenshots shown as cards rising out of the arch, from left to right.
// Small 4:3 crops (608x456) of the project screenshots, to keep the hero light.
const cards = [flexflow, pygmalion, adminDash, theGoodSpot, aiStudio];
const FAN = [
  { rot: -6, y: 48 },
  { rot: -3, y: 14 },
  { rot: 0, y: 0 },
  { rot: 3, y: 14 },
  { rot: 6, y: 48 },
];


// Silver stationery pinning the cards: a clip on the top edge (none on card 1), and a safety pin
// on the centre card. Cards 0 and 4 only show from md up.
const CLIPS = [
  { src: wireBinder, at: "-top-[2.1rem] left-[30%] w-10 -rotate-[24deg] md:-top-[2.5rem] md:w-12" },
  {},
  {
    src: wireBinder,
    at: "-top-[2.1rem] left-1/2 w-10 -translate-x-1/2 md:-top-[2.5rem] md:w-12",
    pin: "-bottom-4 -left-6 w-14 -rotate-12 md:w-16",
  },
  { src: paperClip, at: "-top-[1rem] left-[28%] w-5 -rotate-6 md:-top-[1.2rem] md:w-6" },
  { src: tClip, at: "-top-[2.35rem] left-1/2 w-14 -translate-x-1/2 md:-top-[2.7rem] md:w-16" },
];

// A piece of stationery that drops in after the card rises.
const Fastener = ({ src, at, i }) => (
  <span className={`clip-wiggle absolute z-10 ${at}`}>
    <img
      src={src}
      alt=""
      className="fastener-in block w-full [filter:drop-shadow(0_3px_3px_rgba(17,17,17,0.22))]"
      style={{ "--i": i }}
    />
  </span>
);

const Hero = () => {
  const reduced = useReducedMotion();
  const titleRef = useRef(null);
  // The typing effect plays once. It also ends when the title is scrolled away.
  const [typed, setTyped] = useState(false);
  const titleOnScreen = useOnScreen(titleRef);
  const typing = !typed && !reduced;
  useEffect(() => {
    if (!titleOnScreen) setTyped(true);
  }, [titleOnScreen]);
  const scrollProps = { smooth: !reduced, duration: 600, offset: -88 };

  return (
    <section
      id="home"
      name="home"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pt-32 md:pt-40"
    >
      <div className="page-x relative z-10 flex flex-col items-center text-center">
        {/* <p
          className="hero-line badge badge-dot"
          style={{ "--delay": "0ms" }}
        >
          Full-stack developer in Oran, Algeria
        </p> */}

        <h1 ref={titleRef} id="hero-title" className="mt-7 max-w-5xl">
          <span
            className="hero-line display block text-[clamp(2.75rem,7.5vw,6rem)] text-navy"
            style={{ "--delay": "80ms" }}
          >
            Chami Meriem.
          </span>
          <span
            className="hero-line script mt-2 block min-h-[1.15em] text-[clamp(1.9rem,min(10vw,1rem+6vw),6rem)] leading-[1.15] text-ink"
            style={{ "--delay": "180ms" }}
          >
            {typing ? (
              <>
                {/* Screen readers get the role once, not letter by letter */}
                <span className="sr-only">{ROLE}</span>
                <span aria-hidden="true">
                  <TypeAnimation sequence={[...ROLES, () => setTyped(true)]} speed={50} />
                </span>
              </>
            ) : (
              ROLE
            )}
          </span>
        </h1>

        <p
          className="hero-line mt-6 max-w-xl text-base leading-relaxed text-ink/65 md:text-lg"
          style={{ "--delay": "280ms" }}
        >
          “Building clean and modern applications with a strong focus on performance and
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
              className={buttonClasses("solid", "whitespace-nowrap px-7 py-3.5")}
            >
              Contact me
            </Link>
            <Link to="projects" href="#projects" {...scrollProps} className={buttonClasses("outline", "whitespace-nowrap border-transparent")}>
              See my work
            </Link>
          </div>

          {/* <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="text-sm leading-snug text-ink/65">
              <span className="block tracking-[0.15em] text-navy" role="img" aria-label="Highly rated, five stars">
                ★★★★★
              </span>
              <span className="font-medium text-ink">10+ projects delivered</span>, 4+ years of experience
            </span>
          </div> */}
        </div>
      </div>

      {/* Arch with project screenshots rising out of it */}
      <div className="relative mt-16 h-[13rem] sm:h-[17rem] md:mt-20 md:h-[20rem]" aria-hidden="true">
        {/* The arch is clipped to this box; the cards' shadows are not */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-10 w-[150vw] -translate-x-1/2 sm:top-14 md:top-16 md:w-[min(1500px,118vw)]">
            <div className="hero-arch aspect-[2/1] rounded-t-full bg-[linear-gradient(180deg,#95b1ee_0%,#c7d6f6_45%,#fffdf5_92%)]" />
          </div>
        </div>
        {/* Fades the arch into the paper so the band below never cuts it off */}
        <div className="absolute inset-x-0 -bottom-px h-24 bg-gradient-to-b from-paper/0 to-paper md:h-32" />

        <ul className="absolute inset-x-0 top-0 flex justify-center gap-3 px-4 sm:gap-5">
          {cards.map((src, i) => (
            <li
              key={src}
              className={`hero-card shrink-0 ${i === 0 || i === 4 ? "hidden md:block" : ""}`}
              style={{ "--i": i }}
            >
              <div
                className="hero-tilt relative"
                style={{ "--y": `${FAN[i].y}px`, "--rot": `${FAN[i].rot}deg` }}
              >
                <div className="relative w-[11rem] overflow-hidden rounded-2xl border border-ink/10 bg-white p-1 shadow-[0_30px_60px_-25px_rgba(17,17,17,0.45)] sm:w-[15rem] md:w-[16rem] lg:w-[19rem]">
                  <img
                    src={src}
                    alt=""
                    className="aspect-[4/3] w-full rounded-xl object-cover object-top"
                  />
                </div>
                {CLIPS[i].src && <Fastener src={CLIPS[i].src} at={CLIPS[i].at} i={i} />}
                {CLIPS[i].pin && <Fastener src={safetyPin} at={CLIPS[i].pin} i={i + 1} />}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
