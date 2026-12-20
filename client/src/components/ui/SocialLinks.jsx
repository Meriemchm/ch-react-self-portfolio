import { Links } from "../../Data/Links";

const tones = {
  dark: "border-black/80 text-black hover:bg-black hover:text-white",
  light: "border-white/60 text-white hover:bg-third hover:text-black hover:border-third",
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
          className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-300 ${tones[tone]}`}
        >
          <Icon size={20} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
