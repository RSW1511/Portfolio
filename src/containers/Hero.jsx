import {useState} from "react";
import {profile, projects} from "../portfolio.js";
import Icon from "../components/Icon.jsx";
import "./Hero.css";

const field = p => p.category.split(" · ").join(", ");

/** One row of the work index: the name and field, opening to the case notes and links. */
function IndexRow({p, lead}) {
  return (
    <li className={`ix-row${lead ? " ix-lead" : ""}`}>
      <details className="ix">
        <summary>
          <span className="ix-name">{p.name}</span>
          <span className="ix-field">{field(p)}</span>
          <span className="ix-fig">
            {p.figure && <><b className="figure">{p.figure.value}</b> <span>{p.figure.label}</span></>}
          </span>
          <span className="ix-open" aria-hidden="true"><Icon name="chevron" size={18} /></span>
        </summary>
        <div className="ix-body">
          <dl className="ix-case">
            <dt>Problem</dt><dd>{p.problem}</dd>
            <dt>Approach</dt><dd>{p.approach}</dd>
            <dt>Impact</dt><dd>{p.impact}</dd>
          </dl>
          <div className="ix-foot">
            <ul className="stack" aria-label="Built with">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
            <div className="ix-links">
              {lead && <a href="#case">Read the case</a>}
              {p.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
              {p.note && <span className="label">{p.note}</span>}
            </div>
          </div>
        </div>
      </details>
        {p.links.length > 0 && (
          <p className="ix-quick">
            {p.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
          </p>
        )}
    </li>
  );
}

export default function Hero({onOpenChat}) {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter(p => p.featured);
  const list = showAll ? projects : featured;

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="opening">
          <h1>Every number traced to its source.</h1>
          <div className="opening-side">
            <p className="lead">{profile.shortName}: pricing models, dashboards and GenAI tools. ASU, class of 2026.</p>
            <div className="actions">
              <a className="btn btn-pour" href={`mailto:${profile.email}?subject=Opportunity%20for%20Rohan`}>Email Rohan</a>
              <button type="button" className="btn btn-pressed" onClick={onOpenChat}>Ask the assistant</button>
              {profile.resumeLink && (
                <a className="btn btn-pressed" href={profile.resumeLink} target="_blank" rel="noreferrer">Résumé</a>
              )}
            </div>
          </div>
        </div>

        <div id="projects" className="work">
          <div className="work-bar">
            <h2 className="work-title">The work</h2>
            <div className="filter" role="group" aria-label="Show projects">
              <button type="button" aria-pressed={!showAll} onClick={() => setShowAll(false)}>Featured {featured.length}</button>
              <button type="button" aria-pressed={showAll} onClick={() => setShowAll(true)}>All {projects.length}</button>
            </div>
          </div>
          <ol className="ix-list">
            {list.map((p, i) => <IndexRow key={p.name} p={p} lead={i === 0} />)}
          </ol>
          <p className="work-more"><a href={profile.social.github} target="_blank" rel="noreferrer">More on GitHub</a></p>
        </div>
      </div>
    </section>
  );
}
