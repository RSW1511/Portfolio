import Section from "../components/Section.jsx";
import {experience} from "../portfolio.js";
import "./Experience.css";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Track record" title="Professional experience">
      <ol className="timeline">
        {experience.map(job => (
          <li className="timeline-item" key={job.role + job.company}>
            <div className="timeline-dot" aria-hidden="true" />
            <article className="card job">
              <header className="job-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="job-company">
                    {job.company}
                    {job.companyNote && <span> · {job.companyNote}</span>}
                  </p>
                </div>
                <div className="job-meta">
                  {job.period && <span>{job.period}</span>}
                  <span>{job.location}</span>
                  <span className="tag">{job.type}</span>
                </div>
              </header>
              <ul className="job-points">
                {job.highlights.map(h => <li key={h}>{h}</li>)}
              </ul>
              <div className="tags">{job.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
