import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logoImg from "../../assets/images/Logo.png";
import { studioConfig } from "../../data/studioData";
import "./Navbar.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuToggleRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuToggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    mobileMenuToggleRef.current?.focus();
  };

  return (
    <>
      <header className={`navbar-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          {/* Brand Logo */}
          <Link to="/" className="navbar-brand" aria-label="ERAVIQ Home">
            <img src={logoImg} alt="ERAVIQ" className="navbar-logo-img" />
            {/* <span className="navbar-brand-name">ERAVIQ</span> */}
            <span className="navbar-brand-badge">STUDIO</span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="navbar-desktop-nav" aria-label="Main Navigation">
            <ul className="navbar-links">
              {studioConfig.navLinks.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path !== "/projects"}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Action Button */}
          <div className="navbar-action">
            <Link to="/contact" className="navbar-cta-btn">
              <span>Start a Project</span>
              <ArrowUpRight size={16} className="btn-icon" />
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              ref={mobileMenuToggleRef}
              className="navbar-mobile-toggle"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <button
        type="button"
        className={`navbar-mobile-backdrop${mobileMenuOpen ? " open" : ""}`}
        aria-label="Close navigation menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        tabIndex={mobileMenuOpen ? 0 : -1}
        onClick={closeMobileMenu}
      />

      <nav
        className={`navbar-mobile-drawer${mobileMenuOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
      >
        <button
          type="button"
          className="mobile-drawer-close"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div className="mobile-drawer-glow" aria-hidden="true" />

        <div className="mobile-drawer-content">
          <ul className="mobile-drawer-links">
            {studioConfig.navLinks.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path !== "/projects"}
                  className={({ isActive }) =>
                    `mobile-link ${isActive ? "active" : ""}`
                  }
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <Link
              to="/contact"
              className="mobile-drawer-cta"
              onClick={closeMobileMenu}
            >
              <span>Start a Project</span>
              <ArrowUpRight size={18} />
            </Link>
            <p className="mobile-studio-tagline">{studioConfig.tagline}</p>
          </div>
        </div>
      </nav>
    </>
  );
}
