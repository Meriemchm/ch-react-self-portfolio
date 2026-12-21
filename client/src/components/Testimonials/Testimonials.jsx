import { FiArrowUpRight } from "react-icons/fi";
import { Links } from "../../Data/Links";
import { RATING, Testimonials as Reviews } from "../../Data/Testimonials";
import paperClip from "../../assets/Images/clips/paper-clip.webp";
import safetyPin from "../../assets/Images/clips/safety-pin.webp";
import tClip from "../../assets/Images/clips/t-clip.webp";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import PushPin from "./PushPin";

const fiverr = Links.find(({ label }) => label === "Fiverr").href;

// How each note is laid down, cycled: tilt of the note, colour and tilt of the
// sheet behind it, and what holds the two together.
const STYLES = [
  { tilt: -3, back: "bg-white [transform:rotate(6deg)]", pin: true },
  {
    tilt: 1.5,
    back: "bg-[#c7d6f6] [transform:rotate(-9deg)_scale(0.97)]",
    holes: true,
    clip: safetyPin,
    at: "-top-7 right-[12%] w-24 -rotate-12",
  },
  { tilt: 2, back: "bg-[#eff5cb] [transform:rotate(-6deg)]", clip: paperClip, at: "-top-6 left-[16%] w-7 rotate-3" },
  { tilt: -1.5, back: "bg-white [transform:rotate(5deg)]", clip: tClip, at: "-top-9 left-1/2 w-20 -translate-x-1/2" },
];

const QUOTE = "note pointer-events-none absolute select-none text-[7rem] leading-none text-sky";

const Note = ({ review, look }) => (
  <figure
    className="group relative mx-auto h-full w-full max-w-[27rem] transition-transform duration-500 ease-out [transform:rotate(var(--tilt))] hover:[transform:rotate(0deg)]"
    style={{ "--tilt": `${look.tilt}deg` }}
  >
    {/* Sheet behind */}
    <span aria-hidden="true" className={`absolute inset-0 border border-ink/[0.06] shadow-soft ${look.back}`} />
    {/* Front sheet */}
    <span
      aria-hidden="true"
      className={`absolute inset-0 border border-ink/[0.07] bg-white ${look.holes ? "note-holes" : "shadow-lift"}`}
    />

    <div className="relative flex h-full min-h-[20rem] flex-col items-center justify-between px-8 pb-9 pt-14 text-center sm:px-12">
      <span aria-hidden="true" className={`${QUOTE} -left-3 top-6 sm:-left-5`}>
        “
      </span>
      <span aria-hidden="true" className={`${QUOTE} -bottom-10 right-2 sm:-right-4`}>
        ”
      </span>

      <p className="rounded-full bg-ink px-3.5 py-1 text-sm font-medium text-white">
        <span aria-hidden="true">★ {review.stars}</span>
        <span className="sr-only">Rated {review.stars} out of 5</span>
      </p>
      <blockquote className="my-6 text-lg leading-relaxed text-ink/80">
        <p>{review.text}</p>
      </blockquote>
      <figcaption>
        <span className="block font-semibold text-navy">{review.name}</span>
        <span className="mt-0.5 block text-sm text-ink/60">
          Client, {review.country}
          {review.original && " · translated from French"}
        </span>
      </figcaption>
    </div>

    {look.pin ? (
      <PushPin className="absolute -top-9 left-1/2 w-14 -translate-x-1/2" />
    ) : (
      <img src={look.clip} alt="" loading="lazy" decoding="async" className={`pointer-events-none absolute ${look.at}`} />
    )}
  </figure>
);

// Client reviews as paper notes, two sheets each, held by a pin or a clip.
const Testimonials = () => (
  <section id="testimonials" name="testimonials" aria-labelledby="testimonials-title" className="section">
    <div className="page-x">
      <SectionHeading
        id="testimonials-title"
        title="Testimonials"
        note="kind words"
        intro={`Rated ${RATING.score} out of 5 by clients on Fiverr, across ${RATING.count} reviews.`}
      />

      <ul className="mt-24 grid gap-x-10 gap-y-24 md:grid-cols-2">
        {Reviews.map((review, i) => (
          <Reveal
            as="li"
            key={review.id}
            variant="doc"
            delay={(i % 2) * 140}
            className={i % 2 ? "md:mt-14 md:-mb-14" : ""}
            style={{ "--from-rot": i % 2 ? "6deg" : "-6deg" }}
          >
            <Note review={review} look={STYLES[i % STYLES.length]} />
          </Reveal>
        ))}
      </ul>

      <a
        href={fiverr}
        target="_blank"
        rel="noreferrer"
        className="mt-20 inline-flex min-h-11 items-center gap-2 text-lg font-semibold md:mt-28"
      >
        <span className="link">Read all reviews on Fiverr</span>
        <FiArrowUpRight aria-hidden="true" />
      </a>
    </div>
  </section>
);

export default Testimonials;
