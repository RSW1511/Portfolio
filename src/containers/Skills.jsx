import Section from "../components/Section.jsx";
import {skillGroups} from "../portfolio.js";
import Icon from "../components/Icon.jsx";
import Disclosure from "../components/Disclosure.jsx";

const SHOWN = 4;

const ICONS = [["trend", "tile-blue"], ["cpu", "tile-purple"], ["cloud", "tile-teal"], ["compass", "tile-orange"]];

export default function Skills() {
  return (
    <Section id="skills" alt title="Skills & toolkit">
      <div className="grid grid-2">
        {skillGroups.map((g, i) => {
          const [icon, tile] = ICONS[i % ICONS.length];
          return (
            <article className="card" key={g.group}>
              <div style={{display: "flex", alignItems: "center", gap: 12, marginBottom: 14}}>
                <span className={`app-icon sm ${tile}`} aria-hidden="true"><Icon name={icon} size={16} /></span>
                <h3 style={{fontSize: 19}}>{g.group}</h3>
              </div>
              <div className="tags">
                {g.skills.slice(0, SHOWN).map(s => <span className="tag" key={s}>{s}</span>)}
              </div>
              {g.skills.length > SHOWN && (
                <div style={{marginTop: 12}}>
                  <Disclosure label={`${g.skills.length - SHOWN} more`}>
                    <div className="tags">
                      {g.skills.slice(SHOWN).map(s => <span className="tag" key={s}>{s}</span>)}
                    </div>
                  </Disclosure>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
