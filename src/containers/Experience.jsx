import {experience} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import {plain} from "../text.js";
import "./Experience.css";

/* The one figure each role is remembered by, taken from its own highlights. */
const FIGURES = {
  "W. P. Carey School of Business, Career Services, Arizona State University": ["50+", "source systems in one view"],
  "Korslet Pvt. Ltd.": ["40%", "less manual effort"],
  "University of Mumbai, Data Science & Analytics Program": ["15%", "lift in engagement"]
};

/** The path as numbered stages, newest first and counting down to the first role. */
export default function Experience() {
  const dated = experience.filter(j => j.period);
  const undated = experience.filter(j => !j.period);
  return (
    <section id="experience" className="section well" aria-labelledby="path-title">
      <div className="container split">
        <div className="head">
          <h2 id="path-title">Pricing desk now, Mumbai first</h2>
          <p>Four roles since 2022, from a campus data program to federal bid pricing.</p>
        </div>
        <div className="body">
          <ol className="stages" reversed style={{counterReset: `stage ${dated.length + 1}`}}>
            {dated.map(job => {
              const fig = FIGURES[job.company];
              return (
                <li className="stage" key={job.role + job.company}>
                  <div className="stage-main">
                    <h3>{job.role}</h3>
                    <p className="stage-co">{job.company}{job.companyNote && `, ${job.companyNote}`}</p>
                    <p className="meta"><span>{plain(job.period)}</span><span>{job.location}</span></p>
                    <Disclosure label="What I did">
                      <ul className="points">{job.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                      <ul className="stack" aria-label="Skills used">{job.tags.map(t => <li key={t}>{t}</li>)}</ul>
                    </Disclosure>
                  </div>
                  {fig && (
                    <p className="stage-fig"><b className="figure">{fig[0]}</b><span>{fig[1]}</span></p>
                  )}
                </li>
              );
            })}
          </ol>
          {undated.map(job => (
            <p className="also" key={job.role}>
              Also: <strong>{job.role}</strong>, {job.company}. {job.highlights[0]}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
