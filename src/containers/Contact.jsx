import Section from "../components/Section.jsx";
import {profile} from "../portfolio.js";

export default function Contact({onOpenChat}) {
  const items = [
    {label: "Email", value: profile.email, href: `mailto:${profile.email}`},
    {label: "LinkedIn", value: "rohan-waghode", href: profile.social.linkedin},
    {label: "GitHub", value: "RSW1511", href: profile.social.github}
  ];
  return (
    <Section
      id="contact"
      alt
      eyebrow="Get in touch"
      title="Let's build something measurable"
      intro={profile.availability}
    >
      <div className="grid grid-3">
        {items.map(i => (
          <a key={i.label} className="card" href={i.href} target="_blank" rel="noreferrer" style={{textDecoration: "none"}}>
            <span className="eyebrow">{i.label}</span>
            <div style={{fontWeight: 600, wordBreak: "break-word"}}>{i.value} ↗</div>
          </a>
        ))}
      </div>
      <div style={{marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap"}}>
        <a className="btn btn-primary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Rohan`}>Email me</a>
        <button className="btn btn-ghost" onClick={onOpenChat}>Ask my AI assistant first</button>
      </div>
    </Section>
  );
}
