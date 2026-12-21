import { AiFillGithub } from "react-icons/ai";
import { FiArrowUpRight } from "react-icons/fi";
import { buttonClasses } from "../ui/buttonStyles";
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
            className={buttonClasses("solid", "min-h-11 !px-4 !py-2 !text-sm")}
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
            className={buttonClasses("outline", "min-h-11 !px-4 !py-2 !text-sm")}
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
