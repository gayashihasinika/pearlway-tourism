import { useState, useEffect } from "react";
import { Menu, X, Compass } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    "home",
    "about",
    "services",
    "destinations",
    "packages",
    "fleet",
    "gallery",
    "contact",
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md shadow-sky-900/5"
          : "bg-gradient-to-b from-sky-950/80 to-sky-900/40 backdrop-blur-sm"
      }`}
    >
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <span
            className={`grid place-items-center w-9 h-9 rounded-full transition-colors ${
              scrolled ? "bg-sky-600" : "bg-white/15 backdrop-blur-sm"
            }`}
          >
            <Compass
              size={18}
              className={`transition-transform duration-500 group-hover:rotate-45 ${
                scrolled ? "text-white" : "text-sky-100"
              }`}
            />
          </span>
          <h1
            className={`text-xl font-bold tracking-tight transition-colors ${
              scrolled ? "text-sky-900" : "text-white"
            }`}
          >
            Pearlway
            <span className={scrolled ? "text-sky-500" : "text-sky-300"}> Tours</span>
          </h1>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className={`relative px-4 py-2 text-sm font-medium capitalize rounded-full transition-colors group ${
                  scrolled
                    ? "text-sky-950 hover:text-sky-600"
                    : "text-sky-50 hover:text-white"
                }`}
              >
                {link}
                <span
                  className={`absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    scrolled ? "bg-sky-500" : "bg-sky-300"
                  }`}
                />
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href="#contact"
              className={`text-sm font-semibold px-5 py-2 rounded-full shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 ${
                scrolled
                  ? "bg-sky-600 text-white hover:bg-sky-700"
                  : "bg-white text-sky-900 hover:bg-sky-50"
              }`}
            >
              Book now
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className={`md:hidden grid place-items-center w-10 h-10 rounded-full transition-colors ${
            scrolled ? "text-sky-900 hover:bg-sky-50" : "text-white hover:bg-white/10"
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-sky-100 shadow-lg`}
      >
        <div className="flex flex-col px-6 py-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="py-3 text-sky-950 font-medium capitalize border-b border-sky-50 last:border-0 hover:text-sky-600 hover:pl-2 transition-all"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 text-center text-sm font-semibold px-5 py-3 rounded-full bg-sky-600 text-white hover:bg-sky-700 transition-colors"
          >
            Book now
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;