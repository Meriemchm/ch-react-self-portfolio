const TechBadges = ({ techs, tone = "dark" }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
    {techs.map((tech) => (
      <li key={tech} className={tone === "light" ? "chip-dark" : "chip"}>
        {tech.trim()}
      </li>
    ))}
  </ul>
);

export default TechBadges;
