import { Education } from "../../Data/Experience";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SocialLinks from "../ui/SocialLinks";

const About = () => (
  <section
    id="about"
    name="about"
    aria-labelledby="about-title"
    className="scallop-top bg-second py-24 md:py-32"
    style={{ "--scallop-color": "#e7d8fd" }}
  >
    <div className="page-x">
      <SectionHeading
        id="about-title"
        title="About"
        intro="A developer with a Master's in Artificial Intelligence, freelancing since 2023 and now working in a team."
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <p className="max-w-2xl text-2xl leading-snug md:text-[1.75rem] md:leading-snug">
            Passionate about computer science, I hold a Master&apos;s degree in Artificial
            Intelligence. I enjoy designing efficient and innovative solutions.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/75">
            Thanks to my freelance experience, I am autonomous, detail-oriented, and fully
            committed to every project, with a constant focus on delivering high-quality work
            and continuously learning.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button href="/CHAMI_Meriem_CV.pdf" target="_blank" rel="noopener noreferrer">
              Download my CV (PDF)
            </Button>
            <SocialLinks />
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5">
          <h3 className="mb-6 text-lg font-semibold">Education</h3>
          <ol className="border-t border-black/15">
            {Education.map(({ id, title, school, period }) => (
              <li key={id} className="grid gap-1 border-b border-black/15 py-5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <span className="text-sm font-semibold text-primary">{period}</span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-sm text-black/65">{school}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
