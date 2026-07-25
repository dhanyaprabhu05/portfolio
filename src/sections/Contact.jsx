import { config } from "../data/config.js";

const BASE = import.meta.env.BASE_URL;

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="section__head reveal">
        <p className="section__index">05</p>
        <h2 className="section__title">Contact</h2>
      </div>

      <div className="contact__panel reveal">
        <p className="contact__lead">
          Want to talk about a role, a project, or just say hi?
          Reach out — I'm happy to connect.
        </p>
        <div className="contact__links">
          <a className="contact-link" href={`mailto:${config.email}`}>
            <span className="contact-link__label">Email</span>
            <span className="contact-link__value">{config.email}</span>
          </a>
          <a className="contact-link" href={config.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="contact-link__label">LinkedIn</span>
            <span className="contact-link__value">dhanya-prabhu</span>
          </a>
          {config.githubProfile && (
            <a className="contact-link" href={config.githubProfile} target="_blank" rel="noopener noreferrer">
              <span className="contact-link__label">GitHub</span>
              <span className="contact-link__value">dhanyaprabhu05</span>
            </a>
          )}
          <a className="contact-link" href={`${BASE}Resume.pdf`} target="_blank" rel="noopener noreferrer">
            <span className="contact-link__label">Resume</span>
            <span className="contact-link__value">Download PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
