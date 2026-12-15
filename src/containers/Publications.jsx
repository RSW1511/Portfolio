import Section from "../components/Section.jsx";
import {publications} from "../portfolio.js";
import Icon from "../components/Icon.jsx";
import Disclosure from "../components/Disclosure.jsx";

const TILES = ["tile-pink", "tile-indigo", "tile-teal"];

export default function Publications() {
  return (
    <Section id="publications" title="Publications">
      <div className="grid">
        {publications.map((pub, i) => (
          <article className="card" key={pub.title}>
            <div style={{display: "flex", gap: 16, alignItems: "flex-start"}}>
              <span className={`app-icon lg ${TILES[i % TILES.length]}`} aria-hidden="true"><Icon name="doc" size={24} /></span>
              <div style={{minWidth: 0}}>
                <h3 style={{fontSize: 22}}>
                  <a href={pub.links[0].url} target="_blank" rel="noreferrer" style={{textDecoration: "none"}}>{pub.title}</a>
                </h3>
                <p style={{margin: "6px 0 12px", color: "var(--muted)", fontSize: 15}}>{pub.date}, {pub.role.toLowerCase()}</p>
                <div style={{display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center"}}>
                  {pub.links.map(l => (
                    <a key={l.url} className="btn btn-ghost" style={{padding: "7px 14px", fontSize: 14}} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
                </div>
                <div style={{marginTop: 14}}>
                  <Disclosure label="Abstract and citation">
                    <p style={{margin: "0 0 10px"}}>{pub.summary}</p>
                    <p style={{margin: "0 0 2px", color: "var(--muted)", fontSize: 15}}>{pub.authors}</p>
                    <p style={{margin: 0, color: "var(--muted)", fontSize: 15, fontStyle: "italic"}}>{pub.venue}, {pub.pages}{pub.doi && `, DOI ${pub.doi}`}</p>
                  </Disclosure>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
