import {profile} from "../portfolio.js";

/** Colophon block: the name, where, how it was made, and the way back up. */
export default function Footer() {
  return (
    <footer className="colophon">
      <div className="container">
        <span className="wordmark-lg">{profile.name}</span>
        <p>
          {profile.location}. Written in React with Vite, set in Oswald and Archivo, and started from
          the <a href="https://github.com/saadpasta/developerFolio" target="_blank" rel="noreferrer">developerFolio</a> template.
          The assistant answers from this page’s own data. © {new Date().getFullYear()} {profile.shortName}. <a href="#top">Back to top</a>
        </p>
      </div>
    </footer>
  );
}
