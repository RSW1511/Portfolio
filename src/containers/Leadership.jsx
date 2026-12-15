import Section from "../components/Section.jsx";
import {leadership} from "../portfolio.js";
import Icon from "../components/Icon.jsx";

const ICONS = [["flag", "tile-orange"], ["trophy", "tile-yellow"], ["people", "tile-blue"], ["rocket", "tile-purple"], ["person", "tile-green"]];

export default function Leadership() {
  return (
    <Section id="leadership" title="Leadership & hackathons">
      <div className="grid grid-3">
        {leadership.map((l, i) => {
          const [icon, tile] = ICONS[i % ICONS.length];
          return (
            <article className="card" key={l.title}>
              <span className={`app-icon ${tile}`} aria-hidden="true"><Icon name={icon} /></span>
              <h3 style={{fontSize: 18, margin: "14px 0 6px"}}>{l.title}</h3>
              <p style={{margin: 0, color: "var(--muted)", fontSize: 15}}>{l.detail}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
