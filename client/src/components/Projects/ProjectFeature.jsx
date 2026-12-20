import Reveal from "../ui/Reveal";
import TechBadges from "../ui/TechBadges";
import ProjectLinks from "./ProjectLinks";

// Large alternating row for a highlighted project.
const ProjectFeature = ({ project, reversed, onOpen }) => {
  const { title, category, description, techs, src } = project;
  const [cover, hover] = src;

  return (
    <Reveal as="article" className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className={`group relative block overflow-hidden rounded-[2rem] border border-black bg-white text-left shadow-[10px_10px_0_0_#e7d8fd] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[14px_14px_0_0_#6439BF] lg:col-span-7 ${
          reversed ? "lg:order-2" : ""
        }`}
        aria-label={`View details of ${title}`}
      >
        <img
          src={cover}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {hover && (
          <img
            src={hover}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
      </button>

      <div className="lg:col-span-5">
        <p className="text-sm font-semibold text-primary">{category}</p>
        <h3 className="mt-2 font-display text-4xl capitalize leading-none md:text-5xl">{title}</h3>
        <p className="mt-5 leading-relaxed text-black/75">{description}</p>
        <div className="mt-6">
          <TechBadges techs={techs} />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="rounded-full px-4 py-2 text-sm font-semibold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
          >
            Screenshots ({src.length})
          </button>
        </div>
      </div>
    </Reveal>
  );
};

export default ProjectFeature;
