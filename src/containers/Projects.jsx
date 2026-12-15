import {useState} from "react";
import Section from "../components/Section.jsx";
import {projects, profile} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import "./Projects.css";

const TILES = ["tile-blue", "tile-pink", "tile-purple", "tile-orange", "tile-green", "tile-teal", "tile-indigo", "tile-red"];

function ProjectCard({p, index}) {
  const letter = p.name.replace(/[^A-Za-z]/g, "")[0];
  return (
    <article className={`card project${p.featured ? " featured" : ""}`}>
      <header className="project-head">
        <span className={`app-icon ${TILES[index % TILES.length]}`} aria-hidden="true">{letter}</span>
        <div style={{minWidth: 0}}>
          <h3>{p.name}</h3>
          <p className="project-category">{p.category.split(" · ").join(", ")}</p>
        </div>
      </header>
      <Disclosure label="Problem, approach, impact">
        <dl className="case">
          <dt>Problem</dt><dd>{p.problem}</dd>
          <dt>Approach</dt><dd>{p.approach}</dd>
          <dt>Impact</dt><dd>{p.impact}</dd>
        </dl>
        <div className="tags" style={{marginTop: 14}}>{p.stack.map(s => <span className="tag" key={s}>{s}</span>)}</div>
      </Disclosure>
      <div className="project-links">
        {p.links.map(l => (
          <a key={l.url} className="link-arrow" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
        ))}
        {p.note && <span className="project-note">{p.note}</span>}
      </div>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const featuredCount = projects.filter(p => p.featured).length;
  const list = showAll ? projects : projects.filter(p => p.featured);
  return (
    <Section
      id="projects"
      alt
      title="Selected projects"
    >
      <div className="segmented" role="tablist" aria-label="Project filter">
        <span className="segmented-thumb" style={{transform: `translateX(${showAll ? 100 : 0}%)`}} aria-hidden="true" />
        <button role="tab" aria-selected={!showAll} onClick={() => setShowAll(false)}>Featured ({featuredCount})</button>
        <button role="tab" aria-selected={showAll} onClick={() => setShowAll(true)}>All ({projects.length})</button>
      </div>
      <div className="grid grid-2 project-grid" key={showAll ? "all" : "featured"}>
        {list.map((p, i) => <ProjectCard p={p} index={i} key={p.name} />)}
      </div>
      <div className="projects-more">
        <a className="btn btn-ghost" href={profile.social.github} target="_blank" rel="noreferrer">More on GitHub</a>
      </div>
    </Section>
  );
}
