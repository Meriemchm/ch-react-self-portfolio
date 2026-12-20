import { Links } from "../../Data/Links";

const tones = {
  dark: "border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white",
  light: "border-white/20 text-white hover:border-white hover:bg-white hover:text-ink",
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
          className={`grid h-11 w-11 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-0.5 ${tones[tone]}`}
        >
          <Icon size={20} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
