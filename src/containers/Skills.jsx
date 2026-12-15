import {skillGroups} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import "./About.css";

const SHOWN = 4;

/** Four kits as a ruled grid: the first tools in view, the rest one click away. */
export default function Skills() {
  return (
    <section id="skills" className="section well" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="kits-title">From SQL to LangChain</h2>
        <div className="kits">
          {skillGroups.map(g => (
            <div className="kit" key={g.group}>
              <h3>{g.group}</h3>
              <ul className="kit-list">{g.skills.slice(0, SHOWN).map(s => <li key={s}>{s}</li>)}</ul>
              {g.skills.length > SHOWN && (
                <Disclosure label={`${g.skills.length - SHOWN} more`}>
                  <ul className="kit-list">{g.skills.slice(SHOWN).map(s => <li key={s}>{s}</li>)}</ul>
                </Disclosure>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
