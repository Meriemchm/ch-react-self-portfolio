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
        className={`card card-hover group relative block overflow-hidden bg-sky p-3 text-left md:p-5 lg:col-span-7 ${
          reversed ? "lg:order-2" : ""
        }`}
        aria-label={`View details of ${title}`}
      >
        <img
          src={cover}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full rounded-2xl object-cover object-top"
        />
        {hover && (
          <img
            src={hover}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-2xl object-cover object-top opacity-0 md:inset-5 md:h-[calc(100%-2.5rem)] md:w-[calc(100%-2.5rem)] transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
      </button>

      <div className="lg:col-span-5">
        <p className="badge">
          {category}
        </p>
        <h3 className="display mt-4 text-5xl capitalize md:text-6xl">{title}</h3>
        <p className="mt-5 leading-relaxed text-ink/70">{description}</p>
        <div className="mt-6">
          <TechBadges techs={techs} />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="link px-4 py-2 text-sm font-semibold"
          >
            Screenshots ({src.length})
          </button>
        </div>
      </div>
    </Reveal>
  );
};

export default ProjectFeature;
