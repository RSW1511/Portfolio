import {leadership} from "../portfolio.js";

/** Two hackathons run, one won, as a plain ruled list inside the education section's rhythm. */
export default function Leadership() {
  return (
    <section id="leadership" className="section well" aria-labelledby="lead-title">
      <div className="container split">
        <div className="head">
          <h2 id="lead-title">Two hackathons run, one won</h2>
        </div>
        <ul className="body lead-rows">
          {leadership.map(l => (
            <li key={l.title}><strong>{l.title}</strong><span>{l.detail}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
