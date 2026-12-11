import {useReveal} from "../hooks.js";

export default function Section({id, eyebrow, title, intro, alt = false, children}) {
  const ref = useReveal();
  return (
    <section id={id} className={`section${alt ? " alt" : ""}`}>
      <div className="container reveal" ref={ref}>
        {(eyebrow || title) && (
          <header className="section-head">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2>{title}</h2>}
            {intro && <p>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
