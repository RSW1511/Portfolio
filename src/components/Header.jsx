import {useState} from "react";
import {profile} from "../portfolio.js";
import {useScrollSpy} from "../hooks.js";
import "./Header.css";

const NAV = [
  ["projects", "Work"],
  ["experience", "Path"],
  ["publications", "Papers"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"]
];
const NAV_IDS = NAV.map(([id]) => id);

/** The slab: one heavy ink bar with the name, the sections, plain email and the pour switch. */
export default function Header({theme, onToggleTheme}) {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_IDS);
  const night = theme === "dark";

  return (
    <header className="slab">
      <a className="skip" href="#main">Skip to content</a>
      <div className="container slab-inner">
        <a href="#top" className="wordmark" aria-label={`${profile.shortName}, back to top`}>{profile.shortName}</a>
        <nav id="site-nav" className={`slab-nav${open ? " open" : ""}`} aria-label="Main">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >{label}</a>
          ))}
        </nav>
        <div className="slab-actions">
          <a className="slab-mail" href={`mailto:${profile.email}`}>Email</a>
          <button type="button" className="slab-btn" aria-pressed={night} onClick={onToggleTheme}>
            {night ? "Day" : "Night"}
          </button>
          <button type="button" className="slab-btn menu-btn" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="site-nav">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
