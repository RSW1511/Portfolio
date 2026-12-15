import {education, certifications} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import {plain} from "../text.js";

const gpa = detail => (/([\d.]+)\s*\/\s*([\d.]+)/.exec(detail || "") || []);

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="edu-title">
      <div className="container edu-grid">
        <div className="head">
          <h2 id="edu-title">W. P. Carey, 3.96 GPA</h2>
        </div>
        <ol className="degrees">
          {education.map(e => {
            const [, score, of] = gpa(e.detail);
            return (
              <li className="degree" key={e.school}>
                <div>
                  <h3>{e.degree}</h3>
                  <p className="school"><a href={e.url} target="_blank" rel="noreferrer">{e.school}</a></p>
                  <p className="meta"><span>{plain(e.period)}</span><span>{e.location}</span></p>
                </div>
                {score && <p className="figure">{score}<small>GPA of {of}</small></p>}
                {e.coursework.length > 0 && (
                  <Disclosure label="Coursework">
                    <ul className="stack">{e.coursework.map(c => <li key={c}>{c}</li>)}</ul>
                  </Disclosure>
                )}
              </li>
            );
          })}
        </ol>
        <table className="ledger">
          <caption>Certificates</caption>
          <thead><tr><th scope="col">Certificate</th><th scope="col">Issuer</th><th scope="col" className="num">Year</th></tr></thead>
          <tbody>
            {certifications.map(c => (
              <tr key={c.name}><td>{c.name}</td><td>{c.issuer}</td><td className="num">{c.year}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
