import {useReveal} from "../hooks.js";

export default function Section({id, title, intro, alt = false, children}) {
  const ref = useReveal();
  return (
    <section id={id} className={`section${alt ? " alt" : ""}`}>
      <div className="container reveal" ref={ref}>
        {title && (
          <header className="section-head">
            <h2>{title}</h2>
            {intro && <p>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
