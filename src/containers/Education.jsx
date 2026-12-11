import Section from "../components/Section.jsx";
import {education, certifications} from "../portfolio.js";

export default function Education() {
  return (
    <Section id="education" alt eyebrow="Foundations" title="Education & certifications">
      <div className="grid grid-2">
        {education.map(e => (
          <article className="card" key={e.school}>
            <span className="eyebrow">{e.period} · {e.location}</span>
            <h3 style={{fontSize: 22}}>{e.degree}</h3>
            <p style={{margin: "6px 0", fontWeight: 600}}>
              <a href={e.url} target="_blank" rel="noreferrer" style={{textDecoration: "none"}}>{e.school} ↗</a>
            </p>
            <p style={{margin: "0 0 12px", color: "var(--muted)"}}>{e.detail}</p>
            {e.coursework.length > 0 && (
              <div className="tags">{e.coursework.map(c => <span className="tag" key={c}>{c}</span>)}</div>
            )}
          </article>
        ))}
      </div>
      <h3 style={{fontSize: 22, margin: "40px 0 16px"}}>Certifications</h3>
      <div className="grid grid-3">
        {certifications.map(c => (
          <div className="card" key={c.name} style={{padding: 20}}>
            <strong>{c.name}</strong>
            <p style={{margin: "6px 0 0", color: "var(--muted)", fontSize: 14}}>{c.issuer} · {c.year}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
