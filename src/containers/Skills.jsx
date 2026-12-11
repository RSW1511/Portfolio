import Section from "../components/Section.jsx";
import {skillGroups} from "../portfolio.js";

export default function Skills() {
  return (
    <Section id="skills" alt eyebrow="Capabilities" title="Skills & toolkit">
      <div className="grid grid-2">
        {skillGroups.map(g => (
          <article className="card" key={g.group}>
            <h3 style={{fontSize: 20, marginBottom: 14}}>{g.group}</h3>
            <div className="tags">
              {g.skills.map(s => <span className="tag" key={s}>{s}</span>)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
