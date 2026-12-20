import { ServicesData } from "../../Data/ServicesData";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const Services = () => (
  <section id="services" name="services" aria-labelledby="services-title" className="section bg-second">
    <div className="page-x">
      <SectionHeading
        id="services-title"
        title="Services"
        note="for your project"
        intro="What I can build for you as a freelancer."
      />

      <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ServicesData.map(({ id, src, title, description }, i) => (
          <Reveal
            as="li"
            key={id}
            delay={i * 100}
            className="card card-hover group flex min-h-[19rem] flex-col justify-between p-7"
          >
            <span className="icon-dot h-14 w-14 group-hover:bg-primary group-hover:text-white [&_svg]:h-6 [&_svg]:w-6">
              {src}
            </span>
            <div>
              <h3 className="display text-[2rem]">{title.trim()}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
