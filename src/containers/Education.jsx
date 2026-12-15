import Section from "../components/Section.jsx";
import {education, certifications} from "../portfolio.js";
import Icon from "../components/Icon.jsx";
import Disclosure from "../components/Disclosure.jsx";

const CERT_TILES = ["tile-teal", "tile-orange", "tile-indigo", "tile-orange"];

export default function Education() {
  return (
    <Section id="education" alt title="Education & certifications">
      <div className="grid grid-2">
        {education.map((e, i) => (
          <article className="card" key={e.school}>
            <div style={{display: "flex", gap: 14, alignItems: "flex-start"}}>
              <span className={`app-icon ${i === 0 ? "tile-orange" : "tile-blue"}`} aria-hidden="true"><Icon name="cap" /></span>
              <div style={{minWidth: 0}}>
                <h3 style={{fontSize: 20}}>{e.degree}</h3>
                <p style={{margin: "4px 0 2px", fontWeight: 500}}>
                  <a href={e.url} target="_blank" rel="noreferrer" style={{textDecoration: "none"}}>{e.school}</a>
                </p>
                <p style={{margin: "0 0 4px", color: "var(--muted)", fontSize: 15}}>{e.period}, {e.location}</p>
                {e.detail && <p style={{margin: "0 0 12px", color: "var(--muted)", fontSize: 15}}>{e.detail}</p>}
              </div>
            </div>
            {e.coursework.length > 0 && (
              <Disclosure label="Coursework">
                <div className="tags">{e.coursework.map(c => <span className="tag" key={c}>{c}</span>)}</div>
              </Disclosure>
            )}
          </article>
        ))}
      </div>
      <h3 className="group-title">Certifications</h3>
      <div className="list-group">
        {certifications.map((c, i) => (
          <div className="list-row" key={c.name}>
            <span className={`app-icon sm ${CERT_TILES[i % CERT_TILES.length]}`} aria-hidden="true"><Icon name="check" size={16} /></span>
            <div className="list-row-text">
              <div className="list-row-title">{c.name}</div>
              <div className="list-row-sub">{c.issuer}</div>
            </div>
            <span className="list-row-value">{c.year}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
