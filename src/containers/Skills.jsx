import Section from "../components/Section.jsx";
import {skillGroups} from "../portfolio.js";

const ICONS = [["📈", "tile-blue"], ["🤖", "tile-purple"], ["☁️", "tile-teal"], ["🧭", "tile-orange"]];

export default function Skills() {
  return (
    <Section id="skills" alt eyebrow="Capabilities" title="Skills & toolkit">
      <div className="grid grid-2">
        {skillGroups.map((g, i) => {
          const [icon, tile] = ICONS[i % ICONS.length];
          return (
            <article className="card" key={g.group}>
              <div style={{display: "flex", alignItems: "center", gap: 12, marginBottom: 14}}>
                <span className={`app-icon sm ${tile}`} aria-hidden="true">{icon}</span>
                <h3 style={{fontSize: 19}}>{g.group}</h3>
              </div>
              <div className="tags">
                {g.skills.map(s => <span className="tag" key={s}>{s}</span>)}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
