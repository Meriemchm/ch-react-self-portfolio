import { Links } from "../../Data/Links";

const tones = {
  dark: "border-ink/10 bg-white text-ink hover:border-cobalt hover:bg-cobalt hover:text-white",
  light: "border-white/30 text-white hover:border-white hover:bg-white hover:text-cobalt",
};

const SocialLinks = ({ tone = "dark", className = "" }) => (
  <ul className={`flex flex-wrap gap-2.5 ${className}`}>
    {Links.map(({ id, label, icon: Icon, href }) => (
      <li key={id}>
        <a
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`grid h-11 w-11 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-0.5 ${tones[tone]}`}
        >
          <Icon size={19} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
