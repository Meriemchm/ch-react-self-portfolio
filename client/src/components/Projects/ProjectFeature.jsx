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
        className={`group relative block overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white text-left shadow-[10px_10px_0_0_#6439BF] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:rotate-[-1deg] hover:shadow-[14px_14px_0_0_#FF6A4D] lg:col-span-7 ${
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
        <p className="inline-block -rotate-2 rounded-md border-2 border-coral px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-coral">
          {category}
        </p>
        <h3 className="display mt-4 text-6xl capitalize md:text-7xl">{title}</h3>
        <p className="mt-5 leading-relaxed text-ink/75">{description}</p>
        <div className="mt-6">
          <TechBadges techs={techs} />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="rounded-full px-4 py-2 text-sm font-semibold underline decoration-coral decoration-2 underline-offset-4 hover:text-primary"
          >
            Screenshots ({src.length})
          </button>
        </div>
      </div>
    </Reveal>
  );
};

export default ProjectFeature;
