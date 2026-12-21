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

  // The close event fires late: StrictMode closes and reopens the dialog on
  // mount, so ignore the event when the dialog is open again.
  const handleClose = () => {
    if (ref.current && !ref.current.open) onClose();
  };

  if (!project) return null;
  const { title, category, description, techs, src } = project;

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={handleClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="project-dialog no-scrollbar m-auto w-[min(100%-1.5rem,60rem)] max-h-[92svh] overflow-y-auto rounded-3xl border border-ink/10 bg-white p-0 text-ink shadow-[0_40px_120px_-40px_rgba(23,22,28,0.5)]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-ink/10 bg-white/95 px-6 py-4 backdrop-blur lite:bg-white lite:backdrop-blur-none md:px-8">
        <p className="badge">{category}</p>
        <button
          type="button"
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,color] hover:rotate-90 hover:bg-lime"
        >
          <FiX aria-hidden="true" size={20} />
          <span className="sr-only">Close project details</span>
        </button>
      </div>
      <div className="px-6 pb-8 pt-6 md:px-8">
        <h3 id="project-dialog-title" className="display text-4xl capitalize md:text-6xl">
          {title}
        </h3>
        <div className="mt-6">
          <ImageCarousel images={src} title={title} />
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-ink/70">{description}</p>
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
