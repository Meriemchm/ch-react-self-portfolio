import { useEffect, useState } from "react";
import { Link, scroller } from "react-scroll";
import { Navlink } from "../../Data/Navlink";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";
import logo from "../../assets/Images/logo.png";

const SCROLL_OFFSET = -88;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const scrollProps = { smooth: !reduced, duration: 600, offset: SCROLL_OFFSET };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Mobile menu links scroll only after the menu has closed and the body
  // scroll lock has been released; scrolling while locked does nothing.
  useEffect(() => {
    if (open || !pendingTarget) return;
    scroller.scrollTo(pendingTarget, { smooth: !reduced, duration: 600, offset: SCROLL_OFFSET });
    setPendingTarget(null);
  }, [open, pendingTarget, reduced]);

  const goTo = (e, link) => {
    e.preventDefault();
    setPendingTarget(link);
    setOpen(false);
  };

  const sections = Navlink.filter(({ link }) => link !== "contact");

  return (
    <header className="fixed inset-x-0 top-0 z-[60] w-full px-3 pt-3 sm:px-6 md:pt-4 lg:px-10">
      <nav
        aria-label="Main"
        className={`relative z-10 mx-auto flex h-16 w-full max-w-[74rem] items-center justify-between rounded-full pl-3 pr-2 transition-[background-color,box-shadow] duration-500 md:pl-4 ${
          scrolled || open
            ? "border border-ink/10 bg-white/80 shadow-[0_10px_30px_-15px_rgba(30,20,51,0.35)] backdrop-blur-md lite:bg-white lite:backdrop-blur-none"
            : "border border-transparent bg-transparent"
        }`}
      >
        <Link
          to="home"
          href="#home"
          {...scrollProps}
          offset={0}
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-2"
          aria-label="Chami Meriem, back to top"
        >
          <img src={logo} alt="" width="205" height="117" className="h-8 w-auto md:h-9" />
          {/* <span className="hidden text-lg font-semibold tracking-tight sm:inline">Chami Meriem</span> */}
   
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map(({ id, link }) => (
            <li key={id}>
              <Link
                to={link}
                href={`#${link}`}
                spy
                {...scrollProps}
                activeClass="!bg-ink !text-white"
                className="flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium capitalize text-ink/65 transition-colors duration-300 hover:text-ink"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="contact"
          href="#contact"
          {...scrollProps}
          className={buttonClasses("solid", "hidden min-h-11 !py-2.5 lg:inline-flex")}
        >
          Contact me
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative grid h-12 w-12 place-items-center rounded-full bg-lime text-ink ring-1 ring-ink/10 lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 flex flex-col justify-between no-scrollbar overflow-y-auto bg-paper px-6 pb-6 pt-24 lg:hidden"
        >
          {/* As large as the screen width and height allow for six links */}
          <ul className="flex flex-col gap-1">
            {Navlink.map(({ id, link }, i) => (
              <li key={id} className="menu-item-in" style={{ "--delay": `${i * 60}ms` }}>
                <a
                  href={`#${link}`}
                  onClick={(e) => goTo(e, link)}
                  className="display block py-1.5 text-[clamp(2.25rem,min(15.5vw,(100svh-17rem)/6.12),6rem)] capitalize"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <p className="script mt-3 whitespace-nowrap text-[min(8.6vw,3rem)] leading-tight">Full-stack developer, Oran</p>
        </div>
      )}
    </header>
  );
};

export default Navbar;
