import Section from "../components/Section.jsx";
import {leadership} from "../portfolio.js";

const ICONS = [["🏁", "tile-orange"], ["🏆", "tile-yellow"], ["👥", "tile-blue"], ["🚀", "tile-purple"], ["🎓", "tile-green"]];

export default function Leadership() {
  return (
    <Section id="leadership" eyebrow="Beyond the job" title="Leadership & hackathons">
      <div className="grid grid-3">
        {leadership.map((l, i) => {
          const [icon, tile] = ICONS[i % ICONS.length];
          return (
            <article className="card" key={l.title}>
              <span className={`app-icon ${tile}`} aria-hidden="true">{icon}</span>
              <h3 style={{fontSize: 18, margin: "14px 0 6px"}}>{l.title}</h3>
              <p style={{margin: 0, color: "var(--muted)", fontSize: 15}}>{l.detail}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
