import {useEffect, useState} from "react";
import {profile, skillGroups} from "../portfolio.js";
import "./Hero.css";

/** Types each role out, holds it, erases it, then moves to the next. */
function useTypedRoles(roles, {type = 55, erase = 30, hold = 1800} = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? roles[0] : ""
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setInterval(() => setIndex(i => {
        const next = (i + 1) % roles.length;
        setText(roles[next]);
        return next;
      }), 3000);
      return () => clearInterval(t);
    }
    const full = roles[index];
    let delay = deleting ? erase : type;
    if (!deleting && text === full) delay = hold;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex(i => (i + 1) % roles.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles, type, erase, hold]);

  return text;
}

const TICKER = [...new Set(skillGroups.flatMap(g => g.skills))];

export default function Hero({onOpenChat}) {
  const role = useTypedRoles(profile.roles);

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <span className="blob blob-d" />
        <span className="hero-grain" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow hero-in" style={{"--d": 0}}>
            <span className="status-dot" aria-hidden="true" /> {profile.headline}
          </span>
          <h1 className="hero-in" style={{"--d": 1}}>
            {profile.shortName}
            <span className="hero-role">
              <span className="sr-only">{profile.roles.join(", ")}</span>
              <span aria-hidden="true">{role}<span className="caret" /></span>
            </span>
          </h1>
          <p className="hero-pitch hero-in" style={{"--d": 2}}>{profile.pitch}</p>
          <div className="hero-ctas hero-in" style={{"--d": 3}}>
            <a className="btn btn-white" href="#contact">Let's talk <span className="btn-arrow" aria-hidden="true">→</span></a>
            <button className="btn btn-glass" onClick={onOpenChat}>Ask my AI assistant</button>
            {profile.resumeLink && (
              <a className="btn btn-glass" href={profile.resumeLink} target="_blank" rel="noreferrer">Résumé</a>
            )}
          </div>
          <p className="hero-meta hero-in" style={{"--d": 4}}>📍 {profile.location} · {profile.availability}</p>
        </div>

        <aside className="hero-card hero-in" style={{"--d": 2}} aria-label="Snapshot">
          <div className="widget-head">
            <span className="widget-avatar" aria-hidden="true">RW</span>
            <div>
              <strong>{profile.shortName}</strong>
              <span>Snapshot</span>
            </div>
          </div>
          {[
            ["💼", "tile-blue", "Now", "Pricing & Cost Analytics Consultant"],
            ["🎓", "tile-orange", "Studying", "MS Business Analytics, ASU W. P. Carey"],
            ["📄", "tile-pink", "Published", "IEEE ICCSAI 2025 · JECRA 2025"],
            ["🧰", "tile-green", "Toolkit", "SQL · Power BI · Tableau · Python · LangChain · AWS"]
          ].map(([icon, tile, k, v], i) => (
            <div className="hero-card-row" key={k} style={{"--r": i}}>
              <span className={`app-icon sm ${tile}`} aria-hidden="true">{icon}</span>
              <div>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            </div>
          ))}
        </aside>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
    </section>
  );
}
