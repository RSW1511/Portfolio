import Section from "../components/Section.jsx";
import {valueProps} from "../portfolio.js";
import Icon from "../components/Icon.jsx";
import "./About.css";

const ICONS = [["chart", "tile-blue"], ["dollar", "tile-green"], ["sparkle", "tile-purple"], ["gear", "tile-orange"]];

export default function About() {
  return (
    <Section
      id="about"
      title="What I bring"
    >
      <div className="grid grid-2">
        {valueProps.map((v, idx) => {
          const [icon, tile] = ICONS[idx % ICONS.length];
          return (
            <article className="card value-card" key={v.title}>
              <span className={`app-icon ${tile}`} aria-hidden="true"><Icon name={icon} /></span>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
