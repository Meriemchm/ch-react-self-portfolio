import {
  SiC,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiWordpress,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbApi, TbArrowsShuffle, TbBrain, TbChartDots, TbDatabase } from "react-icons/tb";

// Source: CHAMI_Meriem_CV (Feb 2026 version) and earlier portfolio skills.
export const SkillGroups = [
  {
    id: "languages",
    label: "Languages",
    note: "the basics",
    items: [
      { title: "JavaScript", icon: SiJavascript },
      { title: "Python", icon: SiPython },
      { title: "Java", icon: FaJava },
      { title: "C", icon: SiC },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    note: "what you see",
    items: [
      { title: "React", icon: SiReact },
      { title: "Next.js", icon: SiNextdotjs },
      { title: "Tailwind CSS", icon: SiTailwindcss },
      { title: "Figma", icon: SiFigma },
      { title: "WordPress", icon: SiWordpress },
    ],
  },
  {
    id: "backend",
    label: "Backend & data",
    note: "what makes it work",
    items: [
      { title: "NestJS", icon: SiNestjs },
      { title: "Express", icon: SiExpress },
      { title: "REST APIs", icon: TbApi },
      { title: "PostgreSQL", icon: SiPostgresql },
      { title: "MySQL", icon: SiMysql },
      { title: "MongoDB", icon: SiMongodb },
      { title: "SQL & NoSQL", icon: TbDatabase },
    ],
  },
  {
    id: "devops",
    label: "Deployment & tools",
    note: "keeping it online",
    items: [
      { title: "Docker", icon: SiDocker },
      { title: "Linux", icon: SiLinux },
      { title: "Git & GitHub", icon: SiGit },
      { title: "Agile", icon: TbArrowsShuffle },
    ],
  },
  {
    id: "ai",
    label: "AI & data",
    note: "Master's in AI",
    items: [
      { title: "Machine learning", icon: TbChartDots },
      { title: "Deep learning", icon: TbBrain },
      { title: "Data preprocessing", icon: TbDatabase },
    ],
  },
];
