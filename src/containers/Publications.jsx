import Section from "../components/Section.jsx";
import {publications} from "../portfolio.js";

export default function Publications() {
  return (
    <Section id="publications" eyebrow="Research" title="Publications">
      <div className="grid">
        {publications.map(pub => (
          <article className="card" key={pub.title} style={{borderLeft: "4px solid var(--gold-500)"}}>
            <span className="eyebrow">{pub.date} · {pub.role}</span>
            <h3 style={{fontSize: 24}}>
              <a href={pub.links[0].url} target="_blank" rel="noreferrer" style={{textDecoration: "none"}}>{pub.title}</a>
            </h3>
            <p style={{margin: "8px 0 4px", color: "var(--muted)"}}>{pub.authors}</p>
            <p style={{margin: "0 0 12px", fontStyle: "italic"}}>{pub.venue}, {pub.pages}</p>
            <p style={{margin: "0 0 16px"}}>{pub.summary}</p>
            <div style={{display: "flex", gap: 16, flexWrap: "wrap"}}>
              {pub.links.map(l => (
                <a key={l.url} className="link-arrow" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
              ))}
              {pub.doi && <span className="tag">DOI {pub.doi}</span>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
