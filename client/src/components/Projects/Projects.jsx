import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { MenuItem } from "../../Data/MenuItem";
import { Projects as ProjectData } from "../../Data/Projects";
import SectionHeading from "../ui/SectionHeading";
import ProjectDialog from "./ProjectDialog";
import ArcHeading from "./ArcHeading";
import ProjectFolder from "./ProjectFolder";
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
      className="section"
    >
      <div className="page-x">
        <ArcHeading id="projects-title" />

        <div className="mt-14 md:mt-20">
          <ProjectFolder projects={featured} onOpen={setSelected} />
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
          <span className="link">
            More on my GitHub
          </span>
        </a>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Projects;
