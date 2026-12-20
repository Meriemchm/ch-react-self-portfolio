import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { MenuItem } from "../../Data/MenuItem";
import { Projects as ProjectData } from "../../Data/Projects";
import SectionHeading from "../ui/SectionHeading";
import ProjectDialog from "./ProjectDialog";
import ProjectFeature from "./ProjectFeature";
import ProjectIndex from "./ProjectIndex";

// Display order follows Data/MenuItem.jsx.
const ordered = MenuItem.map(({ title }) => ProjectData.find((p) => p.title === title)).filter(Boolean);
const featured = ordered
  .filter((p) => p.featured)
  // The e-commerce platform leads the selection.
  .sort((a, b) => (b.category.includes("e-commerce") ? 1 : 0) - (a.category.includes("e-commerce") ? 1 : 0));
const others = ordered.filter((p) => !p.featured);

const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="projects"
      name="projects"
      aria-labelledby="projects-title"
      className="bg-six py-24 md:py-32"
    >
      <div className="page-x">
        <SectionHeading
          id="projects-title"
          title="Projects"
          note="selected work"
          intro="Client websites, full-stack platforms and APIs. Open any project for screenshots and links."
        />

        <div className="mt-16 flex flex-col gap-24 md:mt-20 md:gap-32">
          {featured.map((project, i) => (
            <ProjectFeature key={project.id} project={project} reversed={i % 2 === 1} onOpen={setSelected} />
          ))}
        </div>

        <div className="mt-28 md:mt-40">
          <SectionHeading title="More projects" note="from the archive" />
          <div className="mt-16">
            <ProjectIndex projects={others} onOpen={setSelected} />
          </div>
        </div>

        <a
          href="https://github.com/Meriemchm"
          target="_blank"
          rel="noreferrer"
          className="group mt-20 inline-flex items-center gap-3 text-lg font-semibold"
        >
          <FaGithub size={28} aria-hidden="true" />
          <span className="underline decoration-coral decoration-2 underline-offset-4 group-hover:text-primary">
            More on my GitHub
          </span>
        </a>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Projects;
