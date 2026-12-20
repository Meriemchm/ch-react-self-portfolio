import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import ImageCarousel from "../ui/ImageCarousel";
import TechBadges from "../ui/TechBadges";
import ProjectLinks from "./ProjectLinks";

// Modal with the full details of a project. Uses the native <dialog>
// element for focus trapping, Escape handling and the inert background.
const ProjectDialog = ({ project, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return undefined;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (dialog.open) dialog.close();
    };
  }, [project]);

  if (!project) return null;
  const { title, category, description, techs, src } = project;

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="project-dialog m-auto w-[min(100%-1.5rem,60rem)] max-h-[92svh] overflow-y-auto rounded-[1.75rem] border-2 border-ink bg-six p-0 text-ink shadow-[12px_12px_0_0_#6439BF]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-dashed border-ink/15 bg-six/95 px-6 py-4 backdrop-blur md:px-8">
        <p className="-rotate-2 rounded-md border-2 border-coral px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-coral">{category}</p>
        <button
          type="button"
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink transition-[transform,background-color] hover:rotate-90 hover:bg-coral"
        >
          <FiX aria-hidden="true" size={20} />
          <span className="sr-only">Close project details</span>
        </button>
      </div>
      <div className="px-6 pb-8 pt-6 md:px-8">
        <h3 id="project-dialog-title" className="display text-5xl capitalize md:text-7xl">
          {title}
        </h3>
        <div className="mt-6">
          <ImageCarousel images={src} title={title} />
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-ink/80">{description}</p>
        <div className="mt-6">
          <TechBadges techs={techs} />
        </div>
        <div className="mt-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  );
};

export default ProjectDialog;
