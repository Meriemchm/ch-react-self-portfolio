import { Link } from "react-scroll";
import { Navlink } from "../../Data/Navlink";
import useReducedMotion from "../../hooks/useReducedMotion";
import SocialLinks from "../ui/SocialLinks";

const Footer = () => {
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden pt-12 md:pt-20">
      <div className="page-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="script mb-3 text-4xl" aria-hidden="true">Thanks for scrolling.</p>
            <p className="max-w-sm text-xl leading-snug text-ink/75">
              Full-stack web developer based in Oran, Algeria. Open to freelance projects and new roles.
            </p>
            <SocialLinks className="mt-8" />
          </div>
          <nav aria-label="Footer" className="md:col-span-6 md:justify-self-end">
            <ul className="grid grid-cols-2 gap-x-12">
              {Navlink.map(({ id, link }) => (
                <li key={id}>
                  <Link
                    to={link}
                    href={`#${link}`}
                    smooth={!reduced}
                    duration={600}
                    offset={-88}
                    className="inline-flex min-h-11 min-w-11 items-center capitalize text-ink/60 transition-colors hover:text-ink"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-ink/10 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Chami Meriem</p>
          <Link to="home" href="#home" smooth={!reduced} duration={800} className="inline-flex min-h-11 w-fit items-center transition-colors hover:text-ink text-navy">
            Back to top
          </Link>
        </div>
      </div>

      {/* <p
        aria-hidden="true"
        className="display select-none whitespace-nowrap text-center text-sky/50 text-[13.5vw] translate-y-[18%]"
      >
        Chami Meriem
      </p> */}
    </footer>
  );
};

export default Footer;
