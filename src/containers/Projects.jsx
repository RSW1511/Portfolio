import {useState} from "react";
import Section from "../components/Section.jsx";
import {projects, profile} from "../portfolio.js";
import "./Projects.css";

function ProjectCard({p}) {
  return (
    <article className={`card project${p.featured ? " featured" : ""}`}>
      <span className="eyebrow">{p.category}</span>
      <h3>{p.name}</h3>
      <dl className="case">
        <dt>Problem</dt><dd>{p.problem}</dd>
        <dt>Approach</dt><dd>{p.approach}</dd>
        <dt>Impact</dt><dd>{p.impact}</dd>
      </dl>
      <div className="tags">{p.stack.map(s => <span className="tag" key={s}>{s}</span>)}</div>
      <div className="project-links">
        {p.links.map(l => (
          <a key={l.url} className="link-arrow" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
        ))}
        {p.note && <span className="project-note">{p.note}</span>}
      </div>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? projects : projects.filter(p => p.featured);
  return (
    <Section
      id="projects"
      alt
      eyebrow="Case studies"
      title="Selected projects"
      intro="Each project is framed the way a business reads it: the problem, what I did, and what changed."
    >
      <div className="grid grid-2">
        {list.map(p => <ProjectCard p={p} key={p.name} />)}
      </div>
      <div className="projects-more">
        <button className="btn btn-primary" onClick={() => setShowAll(s => !s)}>
          {showAll ? "Show featured only" : `Show all ${projects.length} projects`}
        </button>
        <a className="btn btn-ghost" href={profile.social.github} target="_blank" rel="noreferrer">More on GitHub ↗</a>
      </div>
    </Section>
  );
}
