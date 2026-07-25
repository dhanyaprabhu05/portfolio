export default function Hero() {
  return (
    <section className="hero">
      <p className="hero__eyebrow reveal">
        <span className="pulse-dot"></span>
        Available for opportunities
      </p>

      <h1 className="hero__title reveal">
        <span className="hero__line">Dhanya</span>
        <span className="hero__line hero__line--accent">Prabhu</span>
      </h1>

      <p className="hero__sub reveal">
        Computer Science @ PES University — building at the edge of{" "}
        <em>AI</em>, <em>systems</em>, and <em>networks</em>.
      </p>

      <div className="hero__actions reveal">
        <a className="btn btn--primary" href="#projects">View projects</a>
        <a className="btn btn--ghost" href="#contact">Get in touch</a>
      </div>

      <dl className="hero__meta reveal">
        <div>
          <dt>Based in</dt>
          <dd>Bengaluru</dd>
        </div>
        <div>
          <dt>CGPA</dt>
          <dd>8.76</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>AI · Systems · Net</dd>
        </div>
      </dl>
    </section>
  );
}
