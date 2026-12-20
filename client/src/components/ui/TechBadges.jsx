const TechBadges = ({ techs, tone = "dark" }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
    {techs.map((tech) => (
      <li
        key={tech}
        className={`rounded-full border px-3 py-1 text-xs font-semibold md:text-sm ${
          tone === "light"
            ? "border-white/30 text-white/90"
            : "border-black/20 bg-white text-black/80"
        }`}
      >
        {tech.trim()}
      </li>
    ))}
  </ul>
);

export default TechBadges;
