import { Suspense, lazy, useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { MenuItem } from "../../Data/MenuItem";
import { Projects as ProjectData } from "../../Data/Projects";
import SectionHeading from "../ui/SectionHeading";
import ArcHeading from "./ArcHeading";
import ProjectFolder from "./ProjectFolder";
import ProjectIndex from "./ProjectIndex";

// The dialog brings the carousel library with it, so it is loaded after the page.
const loadDialog = () => import("./ProjectDialog");
const ProjectDialog = lazy(loadDialog);

// Display order follows Data/MenuItem.jsx.
const ordered = MenuItem.map(({ title }) => ProjectData.find((p) => p.title === title)).filter(Boolean);
const featured = ordered
  .filter((p) => p.featured)
  // The e-commerce platform leads the selection.
  .sort((a, b) => (b.category.includes("e-commerce") ? 1 : 0) - (a.category.includes("e-commerce") ? 1 : 0));
const others = ordered.filter((p) => !p.featured);

const Projects = () => {
  const [selected, setSelected] = useState(null);

  // Fetch the dialog once the page has loaded, so the first click is instant.
  useEffect(() => {
    const preload = () => loadDialog().catch(() => {});
    if (document.readyState === "complete") {
      preload();
      return undefined;
    }
    window.addEventListener("load", preload, { once: true });
    return () => window.removeEventListener("load", preload);
  }, []);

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

      {selected && (
        <Suspense fallback={null}>
          <ProjectDialog project={selected} onClose={() => setSelected(null)} />
        </Suspense>
      )}
    </section>
  );
};

export default Projects;
