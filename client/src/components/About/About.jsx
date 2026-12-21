import { useRef } from "react";
import personal from "../../assets/Images/personal.jpg";
import vector from "../../assets/Icons/vector.svg";
import circle from "../../assets/Icons/circle.svg";
import useOnScreen from "../../hooks/useOnScreen";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SocialLinks from "../ui/SocialLinks";

const About = () => {
  const circleRef = useRef(null);
  const circleOnScreen = useOnScreen(circleRef);
  return (
  <section id="about" name="about" aria-labelledby="about-title" className="section">
    <div className="page-x">
      <div className="stamp stamp-lg relative px-6 py-14 sm:px-12 sm:py-16 md:px-16 md:py-24">
        <span aria-hidden="true" className="stamp-clip">
          <span className="glow -right-24 -top-24 h-96 w-96 [--glow:rgb(149_177_238/0.3)]" />
          <span className="glow -bottom-32 left-1/4 h-80 w-80 [--glow:rgb(231_241_168/0.4)]" />
        </span>
        <div className="relative z-10 flex flex-col-reverse items-center gap-14 md:flex-row md:justify-between md:gap-10">
          {/* Text */}
          <Reveal className="flex max-w-xl flex-col items-start">
            <p className="kicker">About me</p>
            <h2 id="about-title" className="display mt-4 text-5xl md:text-7xl">
              <span className="word word-script" style={{ "--i": 0 }}>
                <span className="script text-navy">Hello,</span>
              </span>{" "}
              <span className="word" style={{ "--i": 1 }}>
                <span>I’m Chami</span>
              </span>{" "}
              <span className="word" style={{ "--i": 2 }}>
                <span>Meriem</span>
              </span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink/75 md:text-lg">
              Passionate about computer science, I hold a Master’s degree in Artificial Intelligence.
              I enjoy designing efficient and innovative solutions. Thanks to my freelance experience,
              I am autonomous, detail-oriented, and fully committed to every project, with a constant
              focus on delivering high-quality work and continuously learning.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/CHAMI_Meriem_CV.pdf" target="_blank" rel="noopener noreferrer">
                Download my CV
              </Button>
              <SocialLinks />
            </div>
          </Reveal>

          {/* Photo with decorations */}
          <Reveal delay={150} className="group relative w-[min(72vw,20rem)] md:w-[22rem] lg:w-[24rem]">
            <img
              ref={circleRef}
              src={circle}
              alt=""
              aria-hidden="true"
              className={`spin-slow pointer-events-none absolute -left-[8%] top-[4%] z-0 w-[112%] max-w-none opacity-25 ${circleOnScreen ? "" : "is-paused"}`}
            />
            <div className="relative z-10 rounded-full bg-white p-1 shadow-lift transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <img
                src={personal}
                alt="Portrait of Chami Meriem"
                width="400"
                height="400"
                loading="lazy"
                className="aspect-square w-full rounded-full object-cover"
              />
            </div>
   
            {/* <span className="absolute bottom-[6%] left-[2%] z-20 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-soft">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky" />
              Oran, Algeria
            </span> */}
          </Reveal>
        </div>

        <img
          src={vector}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-0 hidden"
        />
      </div>
    </div>
  </section>
  );
};

export default About;
