import { ServicesData } from "../../Data/ServicesData";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const Services = () => (
  <section id="services" name="services" aria-labelledby="services-title" className="bg-white py-24 md:py-32">
    <div className="page-x">
      <SectionHeading
        id="services-title"
        title="Services"
        intro="What I can build for you as a freelancer."
      />

      <ul className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-black bg-black md:grid-cols-2">
        {ServicesData.map(({ id, src, title, description }, i) => (
          <Reveal
            as="li"
            key={id}
            delay={(i % 2) * 100}
            className="group relative flex min-h-[15rem] flex-col justify-between gap-10 bg-white p-8 transition-colors duration-500 hover:bg-third md:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-second transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110">
              {src}
            </span>
            <div>
              <h3 className="font-display text-2xl leading-tight md:text-3xl">{title.trim()}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-black/70">{description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
