import { Links } from "../../Data/Links";

const tones = {
  dark: "border-ink text-ink hover:bg-ink hover:text-six hover:-rotate-6",
  light: "border-six/50 text-six hover:bg-third hover:text-ink hover:border-third hover:-rotate-6",
};

const SocialLinks = ({ tone = "dark", className = "" }) => (
  <ul className={`flex flex-wrap gap-3 ${className}`}>
    {Links.map(({ id, label, icon: Icon, href }) => (
      <li key={id}>
        <a
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-[transform,background-color,color] duration-300 ${tones[tone]}`}
        >
          <Icon size={20} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
