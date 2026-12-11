import Section from "../components/Section.jsx";
import {leadership} from "../portfolio.js";

export default function Leadership() {
  return (
    <Section id="leadership" eyebrow="Beyond the job" title="Leadership & hackathons">
      <div className="grid grid-3">
        {leadership.map(l => (
          <article className="card" key={l.title}>
            <h3 style={{fontSize: 19, marginBottom: 8}}>{l.title}</h3>
            <p style={{margin: 0, color: "var(--muted)"}}>{l.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
