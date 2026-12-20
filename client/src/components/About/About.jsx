import personal from "../../assets/Images/personal.jpg";
import vector from "../../assets/Icons/vector.svg";
import circle from "../../assets/Icons/circle.svg";
import plus from "../../assets/Icons/plus.svg";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SocialLinks from "../ui/SocialLinks";

const About = () => (
  <section
    id="about"
    name="about"
    aria-labelledby="about-title"
    className="relative flex w-full items-center overflow-hidden bg-second py-24 md:min-h-screen md:py-28"
  >
    <div className="page-x relative z-10 flex flex-col-reverse items-center gap-14 md:flex-row md:justify-evenly md:gap-10">
      {/* Text */}
      <Reveal className="flex max-w-xl flex-col items-start gap-2">
        <SocialLinks />
        <p className="pt-8 text-3xl font-semibold uppercase tracking-wide text-primary md:text-4xl">
          Hello,
        </p>
        <h2 id="about-title" className="font-display text-4xl leading-tight md:text-6xl">
          i&apos;m Chami Meriem
        </h2>
        <span aria-hidden="true" className="my-5 h-1 w-16 rounded-full bg-primary" />
        <p className="max-w-md text-base leading-relaxed text-black/80 md:text-lg">
          Passionate about computer science, I hold a Master’s degree in Artificial Intelligence.
          I enjoy designing efficient and innovative solutions. Thanks to my freelance experience,
          I am autonomous, detail-oriented, and fully committed to every project, with a constant
          focus on delivering high-quality work and continuously learning.
        </p>
        <Button
          href="/CHAMI_Meriem_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8"
        >
          Download My CV
        </Button>
      </Reveal>

      {/* Photo with decorations */}
      <Reveal delay={150} className="group relative w-[min(78vw,22rem)] md:w-[24rem] lg:w-[26rem]">
        <img
          src={circle}
          alt=""
          aria-hidden="true"
          className="about-blob pointer-events-none absolute -left-[8%] top-[4%] z-0 w-[112%] max-w-none"
        />
        <div className="relative z-10 rounded-full bg-white/50 p-2 shadow-[0_30px_60px_-30px_rgba(100,57,191,0.6)] backdrop-blur-sm transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <img
            src={personal}
            alt="Portrait of Chami Meriem"
            width="400"
            height="400"
            loading="lazy"
            className="aspect-square w-full rounded-full object-cover"
          />
        </div>
        <img
          src={plus}
          alt=""
          aria-hidden="true"
          className="about-plus pointer-events-none absolute -right-2 top-0 z-20 w-10"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[8%] left-[2%] z-20 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)]"
        >
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
          Oran, Algeria
        </span>
      </Reveal>
    </div>

    <img
      src={vector}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 z-0 w-[min(731px,90vw)]"
    />
  </section>
);

export default About;
