import { ServicesData } from "../../Data/ServicesData";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const FILLS = ["bg-third", "bg-second", "bg-white", "bg-[#FFD9CF]"];

const Services = () => (
  <section
    id="services"
    name="services"
    aria-labelledby="services-title"
    className="scallop-top bg-five py-24 md:py-32"
    style={{ "--scallop-color": "#F3E9DA" }}
  >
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
            className={`group relative flex min-h-[19rem] flex-col justify-between rounded-[1.75rem] border-2 border-ink p-7 shadow-sticker transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:rotate-[-1.5deg] hover:shadow-[8px_8px_0_0_#1E1433] ${FILLS[i % FILLS.length]}`}
          >
            <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-six transition-transform duration-500 group-hover:rotate-[-20deg] group-hover:scale-110 [&_svg]:h-6 [&_svg]:w-6">
              {src}
            </span>
            <div>
              <h3 className="display text-[2rem]">{title.trim()}</h3>
              <p className="mt-3 leading-relaxed text-ink/75">{description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
