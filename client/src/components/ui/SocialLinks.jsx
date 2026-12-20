import { Links } from "../../Data/Links";

const SocialLinks = ({ className = "" }) => (
  <ul className={`flex flex-wrap gap-2.5 ${className}`}>
    {Links.map(({ id, label, icon: Icon, href }) => (
      <li key={id}>
        <a
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-lime"
        >
          <Icon size={19} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
