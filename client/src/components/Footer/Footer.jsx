import { Link } from "react-scroll";
import { Navlink } from "../../Data/Navlink";
import useReducedMotion from "../../hooks/useReducedMotion";
import SocialLinks from "../ui/SocialLinks";

const Footer = () => {
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-ink pt-20 text-white">
      <div className="page-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="note mb-3 text-4xl text-second" aria-hidden="true">Thanks for scrolling.</p>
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
                    className="capitalize text-white/65 transition-colors hover:text-white"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <p>© {year} Chami Meriem</p>
          <Link to="home" href="#home" smooth={!reduced} duration={800} className="transition-colors hover:text-white">
            Back to top
          </Link>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="display select-none whitespace-nowrap text-center text-primary text-[13.5vw] translate-y-[18%]"
      >
        Chami Meriem
      </p>
    </footer>
  );
};

export default Footer;
