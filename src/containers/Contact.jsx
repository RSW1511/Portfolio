import {profile} from "../portfolio.js";

export default function Contact({onOpenChat}) {
  return (
    <section id="contact" className="section ink-band" aria-labelledby="contact-title">
      <div className="container close">
        <h2 id="contact-title">Hiring for analytics? Write to me.</h2>
        <div className="close-body">
          <p>{profile.availability}</p>
          <a className="mail" href={`mailto:${profile.email}?subject=Opportunity%20for%20Rohan`}>{profile.email}</a>
          <ul className="contact-rows">
            <li><span className="label">LinkedIn</span><a href={profile.social.linkedin} target="_blank" rel="noreferrer">rohan-waghode</a></li>
            <li><span className="label">GitHub</span><a href={profile.social.github} target="_blank" rel="noreferrer">RSW1511</a></li>
            <li><span className="label">Based in</span><span>{profile.location}</span></li>
          </ul>
          <div className="actions">
            <a className="btn btn-pour" href={`mailto:${profile.email}?subject=Opportunity%20for%20Rohan`}>Email Rohan</a>
            <button type="button" className="btn btn-pressed" onClick={onOpenChat}>Ask the assistant</button>
          </div>
        </div>
      </div>
    </section>
  );
}
