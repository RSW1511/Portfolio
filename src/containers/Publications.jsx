import Section from "../components/Section.jsx";
import {publications} from "../portfolio.js";

const TILES = ["tile-pink", "tile-indigo", "tile-teal"];

export default function Publications() {
  return (
    <Section id="publications" eyebrow="Research" title="Publications">
      <div className="grid">
        {publications.map((pub, i) => (
          <article className="card" key={pub.title}>
            <div style={{display: "flex", gap: 16, alignItems: "flex-start"}}>
              <span className={`app-icon lg ${TILES[i % TILES.length]}`} aria-hidden="true">📄</span>
              <div style={{minWidth: 0}}>
                <span className="eyebrow">{pub.date} · {pub.role}</span>
                <h3 style={{fontSize: 22}}>
                  <a href={pub.links[0].url} target="_blank" rel="noreferrer" style={{textDecoration: "none"}}>{pub.title}</a>
                </h3>
                <p style={{margin: "8px 0 2px", color: "var(--muted)", fontSize: 15}}>{pub.authors}</p>
                <p style={{margin: "0 0 12px", color: "var(--muted)", fontSize: 15, fontStyle: "italic"}}>{pub.venue}, {pub.pages}</p>
                <p style={{margin: "0 0 16px"}}>{pub.summary}</p>
                <div style={{display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center"}}>
                  {pub.links.map(l => (
                    <a key={l.url} className="btn btn-ghost" style={{padding: "7px 14px", fontSize: 14}} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
                  ))}
                  {pub.doi && <span className="tag">DOI {pub.doi}</span>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
