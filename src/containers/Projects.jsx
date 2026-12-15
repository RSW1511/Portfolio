import {projects} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import SplitFlap from "../components/SplitFlap.jsx";
import "./Projects.css";

/** The one project opened as a case: the problem in prose, its figure cast as a plate. */
export default function Projects() {
  const p = projects[0];
  return (
    <section id="case" className="section tall" aria-labelledby="case-title">
      <div className="container case">
        <div className="case-text">
          <h2 id="case-title">Federal bid pricing, traced to source</h2>
          <p className="lead">{p.problem}</p>
          <Disclosure label="How it was built">
            <p>{p.approach}</p>
            <p>{p.impact}</p>
          </Disclosure>
          <ul className="stack" aria-label="Built with">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
          {p.note && <p className="label">{p.note}</p>}
        </div>
        <figure className="plate">
          <p className="figure plate-fig"><SplitFlap text={p.figure.value} /></p>
          <figcaption>of the bid is fixed by wage and fringe rules, shown by tracing 42 hourly positions to their source documents.</figcaption>
        </figure>
      </div>
    </section>
  );
}
