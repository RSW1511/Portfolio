import {useEffect, useState} from "react";
import {profile} from "../portfolio.js";
import {useScrollSpy} from "../hooks.js";
import "./Header.css";

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["publications", "Publications"],
  ["education", "Education"],
  ["contact", "Contact"]
];
const NAV_IDS = NAV.map(([id]) => id);

export default function Header({theme, onToggleTheme}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <span className="brand-mark">RW</span>
          <span className="brand-name">{profile.shortName}</span>
        </a>
        <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : undefined}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Toggle menu">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
