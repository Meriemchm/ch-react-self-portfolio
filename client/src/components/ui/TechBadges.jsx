const TechBadges = ({ techs, tone = "dark" }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
    {techs.map((tech) => (
      <li
        key={tech}
        className={`rounded-full border px-3 py-1 text-xs font-semibold md:text-sm ${
          tone === "light"
            ? "border-six/25 text-six/85"
            : "border-ink/20 bg-white text-ink/80"
        }`}
      >
        {tech.trim()}
      </li>
    ))}
  </ul>
);

export default TechBadges;
