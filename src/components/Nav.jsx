import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data";

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location]);

  // Escape closes whichever menu is open so keyboard users are never trapped.
  useEffect(() => {
    if (!mobileOpen && !dropdownOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, dropdownOpen]);

  const handleDropdownBlur = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.relatedTarget)) {
      setDropdownOpen(false);
    }
  };

  const isProjectsActive = location.pathname.startsWith("/projects");

  return (
    <>
      <nav className="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            {profile.shortName}
          </Link>

          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                Home
              </NavLink>
            </li>
            <li
              ref={dropdownRef}
              className={`nav-dropdown${dropdownOpen ? " open" : ""}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              onFocus={() => setDropdownOpen(true)}
              onBlur={handleDropdownBlur}
            >
              <NavLink
                to="/projects"
                className={`nav-link${isProjectsActive ? " active" : ""}`}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
              >
                Projects ▾
              </NavLink>
              <div className="nav-dropdown-menu">
                <Link to="/projects?category=research" className="nav-dropdown-item">
                  Research
                </Link>
                <Link to="/projects?category=software" className="nav-dropdown-item">
                  Software
                </Link>
                <Link to="/projects" className="nav-dropdown-item">
                  All Projects
                </Link>
              </div>
            </li>
            <li>
              <NavLink
                to="/publications"
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                Publications
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/resume"
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                Resume
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>

          <button
            type="button"
            className={`nav-hamburger${mobileOpen ? " open" : ""}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="nav-mobile-panel"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        id="nav-mobile-panel"
        className={`nav-mobile${mobileOpen ? " open" : ""}`}
        hidden={!mobileOpen}
      >
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <div className="nav-mobile-sub">
          <Link to="/projects?category=research">Research</Link>
          <Link to="/projects?category=software">Software</Link>
          <Link to="/projects">All Projects</Link>
        </div>
        <Link to="/publications">Publications</Link>
        <Link to="/resume">Resume</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </>
  );
}
