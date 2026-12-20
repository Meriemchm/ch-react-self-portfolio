import { useEffect, useState } from "react";
import { Link, scroller } from "react-scroll";
import { Navlink } from "../../Data/Navlink";
import useReducedMotion from "../../hooks/useReducedMotion";
import { buttonClasses } from "../ui/buttonStyles";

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
    <header className="fixed inset-x-0 top-0 z-[60] px-3 pt-3 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        className={`relative z-10 mx-auto flex h-16 max-w-page items-center justify-between rounded-full pl-3 pr-2 transition-[background-color,box-shadow] duration-500 md:pl-4 ${
          scrolled || open
            ? "bg-white/85 shadow-[0_0_0_1px_rgba(0,0,0,0.08)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <Link
          to="home"
          href="#home"
          {...scrollProps}
          offset={0}
          onClick={() => setOpen(false)}
          className="flex items-center gap-2"
          aria-label="Chami Meriem, back to top"
        >
          <img src="/icon.png" alt="" width="44" height="44" className="h-11 w-11" />
          <span className="hidden font-display text-lg sm:inline">Chami Meriem</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map(({ id, link }) => (
            <li key={id}>
              <Link
                to={link}
                href={`#${link}`}
                spy
                {...scrollProps}
                activeClass="!bg-second !text-black"
                className="block rounded-full px-4 py-2 text-[15px] font-medium capitalize text-black/70 transition-colors duration-300 hover:text-black"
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
          className={buttonClasses("solid", "hidden !py-2.5 lg:inline-flex")}
        >
          Contact me
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative grid h-12 w-12 place-items-center rounded-full bg-black text-white lg:hidden"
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
          className="fixed inset-0 flex flex-col justify-between bg-second px-6 pb-10 pt-28 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {Navlink.map(({ id, link }, i) => (
              <li key={id} className="menu-item-in" style={{ "--delay": `${i * 60}ms` }}>
                <a
                  href={`#${link}`}
                  onClick={(e) => goTo(e, link)}
                  className="block py-2 font-display text-4xl capitalize sm:text-5xl"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-black/60">Full-stack web developer, Oran, Algeria</p>
        </div>
      )}
    </header>
  );
};

export default Navbar;
