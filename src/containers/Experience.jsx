import Section from "../components/Section.jsx";
import {experience} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import "./Experience.css";

const TILES = ["tile-blue", "tile-orange", "tile-indigo", "tile-teal", "tile-pink"];

/** "W. P. Carey School" -> "WP", "Patriot Enterprises LLC" -> "PE". */
const initials = name =>
  name.split(/[\s,]+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join("");

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <ol className="timeline">
        {experience.map((job, i) => (
          <li className="timeline-item" key={job.role + job.company}>
            <article className="card job">
              <header className="job-head">
                <span className={`app-icon lg ${TILES[i % TILES.length]}`} aria-hidden="true">{initials(job.company)}</span>
                <div className="job-title">
                  <h3>{job.role}</h3>
                  <p className="job-company">
                    {job.company}
                    {job.companyNote && <span>, {job.companyNote}</span>}
                  </p>
                  <p className="job-meta">
                    {[job.period, job.location, job.type].filter(Boolean).map(m => <span key={m}>{m}</span>)}
                  </p>
                </div>
              </header>
              <div className="job-more">
                <Disclosure>
                  <ul className="job-points">
                    {job.highlights.map(h => <li key={h}>{h}</li>)}
                  </ul>
                  <div className="tags">{job.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                </Disclosure>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
