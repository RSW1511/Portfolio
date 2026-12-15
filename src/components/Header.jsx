import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {profile} from "../portfolio.js";
import {useScrollSpy} from "../hooks.js";
import Icon from "./Icon.jsx";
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

/** iOS-style on/off switch used for dark mode. */
function ThemeSwitch({theme, onToggle}) {
  const on = theme === "dark";
  return (
    <button className={`ios-switch${on ? " on" : ""}`} role="switch" aria-checked={on} aria-label="Dark mode" onClick={onToggle}>
      <span className="ios-switch-knob" aria-hidden="true"><Icon name={on ? "moon" : "sun"} size={15} /></span>
    </button>
  );
}

export default function Header({theme, onToggleTheme}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(NAV_IDS);
  const navRef = useRef(null);
  const [thumb, setThumb] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Slide the segmented-control thumb under the active section's link.
  useLayoutEffect(() => {
    const place = () => {
      const el = navRef.current?.querySelector(`a[href="#${active}"]`);
      setThumb(el ? {left: el.offsetLeft, width: el.offsetWidth} : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <span className="brand-mark">RW</span>
          <span className="brand-name">{profile.shortName}</span>
        </a>
        <nav ref={navRef} className={`nav${open ? " open" : ""}`} aria-label="Main">
          {thumb && <span className="seg-thumb" style={{transform: `translateX(${thumb.left}px)`, width: thumb.width}} aria-hidden="true" />}
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : undefined}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{label}</span>
              <span className="chevron nav-chevron" aria-hidden="true"><Icon name="chevron" size={16} /></span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
          <button className="menu-btn" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Toggle menu">
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
