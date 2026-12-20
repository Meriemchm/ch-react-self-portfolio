const TechBadges = ({ techs }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
    {techs.map((tech) => (
      <li key={tech} className="chip">
        {tech.trim()}
      </li>
    ))}
  </ul>
);

export default TechBadges;
