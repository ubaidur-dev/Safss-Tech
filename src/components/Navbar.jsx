import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { WhatsAppIcon } from "./icons";

const WA_LINK = "https://wa.me/923362219184";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    function onScroll() {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 24) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      lastScrollY.current = currentY;
      ticking.current = false;
    }

    function handleScroll() {
      if (!ticking.current) {
        requestAnimationFrame(onScroll);
        ticking.current = true;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) => (isActive ? "active" : undefined);

  return (
    <>
      <header className={`nav${navHidden ? " nav-hide" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="brand">
            <img className="brand-mark" src="/img/logo-nowtag.png" alt="SAFSS Tech logo" />
          </Link>
          <nav className="navlinks">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/services" className={navLinkClass}>Services</NavLink>
            <NavLink to="/expertise" className={navLinkClass}>Expertise</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>
          <div className="nav-cta">
            <Link to="/contact" className="btn btn-ghost">Get In Touch</Link>
            <a href={WA_LINK} className="btn btn-primary">
              <WhatsAppIcon />
              WhatsApp Us
            </a>
          </div>
          <button
            className={`nav-toggle${menuOpen ? " active" : ""}`}
            aria-label="Menu"
            onClick={toggleMenu}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <button
        className={`mobile-menu-bar${navHidden ? " nav-hide" : ""}${menuOpen ? " active" : ""}`}
        aria-label="Menu"
        onClick={toggleMenu}
      >
        <span className="mobile-menu-bar-icon"><span></span><span></span><span></span></span>
        Menu
      </button>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" className={navLinkClass} onClick={closeMenu}>About</NavLink>
        <NavLink to="/services" className={navLinkClass} onClick={closeMenu}>Services</NavLink>
        <NavLink to="/expertise" className={navLinkClass} onClick={closeMenu}>Expertise</NavLink>
        <NavLink to="/contact" className={navLinkClass} onClick={closeMenu}>Contact</NavLink>
        <div className="mobile-menu-ctas">
          <Link to="/contact" className="btn btn-ghost" onClick={closeMenu}>Get In Touch</Link>
          <a href={WA_LINK} className="btn btn-primary" onClick={closeMenu}>
            <WhatsAppIcon />
            WhatsApp Us
          </a>
        </div>
      </div>
    </>
  );
}
