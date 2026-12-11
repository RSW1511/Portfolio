import Section from "../components/Section.jsx";
import {valueProps} from "../portfolio.js";
import "./About.css";

const ICONS = [["📊", "tile-blue"], ["💲", "tile-green"], ["✨", "tile-purple"], ["⚙️", "tile-orange"]];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="What I bring"
      title="Analytics that leaders can act on"
      intro="I sit between the business and the data: I translate goals into requirements and KPIs, build the pipelines and dashboards, and close the loop with recommendations that change how a team works."
    >
      <div className="grid grid-2">
        {valueProps.map((v, idx) => {
          const [icon, tile] = ICONS[idx % ICONS.length];
          return (
            <article className="card value-card" key={v.title}>
              <span className={`app-icon ${tile}`} aria-hidden="true">{icon}</span>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
