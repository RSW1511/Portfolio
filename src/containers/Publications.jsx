import {publications} from "../portfolio.js";
import Disclosure from "../components/Disclosure.jsx";
import {plain} from "../text.js";

export default function Publications() {
  return (
    <section id="publications" className="section tall" aria-labelledby="papers-title">
      <div className="container">
        <h2 id="papers-title" className="papers-title">Two papers in print</h2>
        <ol className="papers">
          {publications.map(pub => (
            <li className="paper" key={pub.title}>
              <p className="paper-date figure">{pub.date.split(" ")[1]}<small>{pub.date.split(" ")[0]}</small></p>
              <div className="paper-main">
                <h3>{pub.title}</h3>
                <Disclosure label="Abstract and citation">
                  <p>{pub.summary}</p>
                  <p className="cite">{pub.authors}. {pub.venue}, {plain(pub.pages)}{pub.doi && `, DOI ${pub.doi}`}.</p>
                </Disclosure>
              </div>
              <div className="side">
                <p className="label">{pub.role}</p>
                <p className="links">{pub.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
