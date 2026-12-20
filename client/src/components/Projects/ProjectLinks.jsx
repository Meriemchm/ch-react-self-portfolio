import { AiFillGithub } from "react-icons/ai";
import { FiArrowUpRight } from "react-icons/fi";
import { getProjectLinks } from "./getProjectLinks";

const ProjectLinks = ({ project }) => {
  const { code, demo } = getProjectLinks(project);
  if (!code.length && !demo.length) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {demo.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-black"
          >
            {label}
            <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
      {code.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black px-4 py-2 text-sm font-semibold transition-colors duration-300 hover:bg-black hover:text-white"
          >
            <AiFillGithub aria-hidden="true" size={18} />
            {label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default ProjectLinks;
