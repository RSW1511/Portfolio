import Section from "../components/Section.jsx";
import {profile} from "../portfolio.js";
import Icon from "../components/Icon.jsx";

export default function Contact({onOpenChat}) {
  const items = [
    {label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Icon name="mail" size={16} />, tile: "tile-blue"},
    {label: "LinkedIn", value: "rohan-waghode", href: profile.social.linkedin, icon: "in", tile: "tile-indigo"},
    {label: "GitHub", value: "RSW1511", href: profile.social.github, icon: <Icon name="code" size={16} />, tile: "tile-gray"}
  ];
  return (
    <Section id="contact" alt title="Get in touch" intro={profile.availability}>
      <div className="list-group" style={{maxWidth: 640}}>
        {items.map(i => (
          <a key={i.label} className="list-row" href={i.href} target="_blank" rel="noreferrer">
            <span className={`app-icon sm ${i.tile}`} aria-hidden="true" >{i.icon}</span>
            <div className="list-row-text">
              <div className="list-row-title">{i.label}</div>
              <div className="list-row-sub">{i.value}</div>
            </div>
            <span className="chevron" aria-hidden="true"><Icon name="chevron" size={18} /></span>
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
