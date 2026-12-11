import {useEffect, useState} from "react";
import {profile} from "../portfolio.js";
import "./Hero.css";

export default function Hero({onOpenChat}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">{profile.headline}</span>
          <h1>
            {profile.shortName}
            <span className="hero-role" key={i}>{profile.roles[i]}</span>
          </h1>
          <p className="hero-pitch">{profile.pitch}</p>
          <div className="hero-ctas">
            <a className="btn btn-gold" href="#contact">Let's talk</a>
            <button className="btn btn-ghost hero-ghost" onClick={onOpenChat}>Ask my AI assistant</button>
            {profile.resumeLink && (
              <a className="btn btn-ghost hero-ghost" href={profile.resumeLink} target="_blank" rel="noreferrer">Résumé</a>
            )}
          </div>
          <p className="hero-meta">📍 {profile.location} · {profile.availability}</p>
        </div>
        <aside className="hero-card" aria-label="Snapshot">
          <div className="hero-card-row"><span>Now</span><strong>Pricing & Cost Analytics Consultant</strong></div>
          <div className="hero-card-row"><span>Studying</span><strong>MS Business Analytics, ASU W. P. Carey</strong></div>
          <div className="hero-card-row"><span>Published</span><strong>IEEE ICCSAI 2025 (C3, LLM code editor)</strong></div>
          <div className="hero-card-row"><span>Toolkit</span><strong>SQL · Power BI · Tableau · Python · LangChain · AWS</strong></div>
        </aside>
      </div>
    </section>
  );
}
