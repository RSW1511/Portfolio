import Section from "../components/Section.jsx";
import {profile} from "../portfolio.js";

export default function Contact({onOpenChat}) {
  const items = [
    {label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "✉️", tile: "tile-blue"},
    {label: "LinkedIn", value: "rohan-waghode", href: profile.social.linkedin, icon: "in", tile: "tile-indigo"},
    {label: "GitHub", value: "RSW1511", href: profile.social.github, icon: "</>", tile: "tile-gray"}
  ];
  return (
    <Section id="contact" alt eyebrow="Get in touch" title="Let's build something measurable" intro={profile.availability}>
      <div className="list-group" style={{maxWidth: 640}}>
        {items.map(i => (
          <a key={i.label} className="list-row" href={i.href} target="_blank" rel="noreferrer">
            <span className={`app-icon sm ${i.tile}`} aria-hidden="true" style={{fontSize: i.icon.length > 2 ? 11 : 15}}>{i.icon}</span>
            <div className="list-row-text">
              <div className="list-row-title">{i.label}</div>
              <div className="list-row-sub">{i.value}</div>
            </div>
            <span className="chevron" aria-hidden="true">›</span>
          </a>
        ))}
      </div>
      <div style={{marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap"}}>
        <a className="btn btn-filled" href={`mailto:${profile.email}?subject=Opportunity%20for%20Rohan`}>Email me</a>
        <button className="btn btn-ghost" onClick={onOpenChat}>Ask my AI assistant first</button>
      </div>
    </Section>
  );
}
