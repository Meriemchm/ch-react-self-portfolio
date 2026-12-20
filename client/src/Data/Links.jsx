import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { TbBrandFiverr } from "react-icons/tb";

export const EMAIL = "chamimeriem0223@gmail.com";

export const Links = [
  {
    id: 1,
    label: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/meriem-chami-361213283/",
  },
  {
    id: 2,
    label: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Meriemchm",
  },
  {
    id: 5,
    label: "Fiverr",
    icon: TbBrandFiverr,
    href: "https://fr.fiverr.com/meriem_chami?public_mode=true",
  },
  {
    id: 3,
    label: "Email",
    icon: HiOutlineMail,
    href: `mailto:${EMAIL}`,
  },
];
