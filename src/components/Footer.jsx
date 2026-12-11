import {profile} from "../portfolio.js";

export default function Footer() {
  return (
    <footer style={{padding: "32px 0", borderTop: "1px solid var(--line)", fontSize: 14, color: "var(--muted)"}}>
      <div className="container" style={{display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap"}}>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          Layout inspired by{" "}
          <a href="https://github.com/saadpasta/developerFolio" target="_blank" rel="noreferrer">developerFolio</a>
          {" "}· <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}
