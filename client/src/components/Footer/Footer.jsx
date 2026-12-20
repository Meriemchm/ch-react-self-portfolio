import { Link } from "react-scroll";
import { Navlink } from "../../Data/Navlink";
import useReducedMotion from "../../hooks/useReducedMotion";
import SocialLinks from "../ui/SocialLinks";

const Footer = () => {
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-black pt-20 text-white">
      <div className="page-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="max-w-sm text-2xl leading-snug">
              Full-stack web developer based in Oran, Algeria. Open to freelance projects and new roles.
            </p>
            <SocialLinks tone="light" className="mt-8" />
          </div>
          <nav aria-label="Footer" className="md:col-span-6 md:justify-self-end">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3">
              {Navlink.map(({ id, link }) => (
                <li key={id}>
                  <Link
                    to={link}
                    href={`#${link}`}
                    smooth={!reduced}
                    duration={600}
                    offset={-88}
                    className="capitalize text-white/70 transition-colors hover:text-third"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-white/55 sm:flex-row sm:justify-between">
          <p>© {year} Chami Meriem</p>
          <Link to="home" href="#home" smooth={!reduced} duration={800} className="hover:text-third">
            Back to top
          </Link>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="select-none whitespace-nowrap text-center font-display leading-[0.8] text-third text-[12.4vw] translate-y-[12%]"
      >
        Chami Meriem
      </p>
    </footer>
  );
};

export default Footer;
