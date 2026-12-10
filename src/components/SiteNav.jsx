import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Menu, X } from "./Icons.jsx";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isWorkPage = location.pathname === "/work";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleLogoClick = (e) => {
    closeMenu();
    if (!isWorkPage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
    }
  };

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    closeMenu();
    if (!isWorkPage) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
      return;
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <nav className={`nav ${scrolled || isWorkPage ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <Link to="/" className="wordmark" onClick={handleLogoClick}>
          <span className="wordmark-badge" aria-hidden="true">
            TP
          </span>
          Tushal Panara
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link
            to="/work"
            onClick={closeMenu}
            className={isWorkPage ? "nav-link-active" : undefined}
            aria-current={isWorkPage ? "page" : undefined}
          >
            Work
          </Link>
          <a href="/#services" onClick={(e) => handleSectionClick(e, "services")}>
            Services
          </a>
          <a href="/#about" onClick={(e) => handleSectionClick(e, "about")}>
            About
          </a>
          <a href="/#contact" onClick={(e) => handleSectionClick(e, "contact")}>
            Contact
          </a>
          <a
            href="/#contact"
            className="nav-cta"
            onClick={(e) => handleSectionClick(e, "contact")}
          >
            Let&apos;s Talk <ArrowRight size={15} />
          </a>
        </div>

        <button
          type="button"
          className="menu-button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
