export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section__head reveal">
        <p className="section__index">01</p>
        <h2 className="section__title">About</h2>
      </div>

      <div className="about__grid">
        <div className="about__copy reveal">
          <p>
            I'm a B.Tech Computer Science student at{" "}
            <strong>PES University, Electronic City</strong>, with foundations in
            systems, networking, databases, and artificial intelligence.
          </p>
          <p>
            I like building things that move from idea → working system:
            socket apps, AI evaluation pipelines, multilingual speech models,
            and data-backed tools people can actually use.
          </p>
          <p className="about__note">
            This site is the front door. Each project card opens a deeper write-up.
            GitHub links appear automatically — edit{" "}
            <code>src/data/config.js</code> to plug them in.
          </p>
        </div>

        <aside className="about__aside reveal">
          <h3>Education</h3>
          <article className="edu-card">
            <p className="edu-card__school">PES University</p>
            <p className="edu-card__degree">B.Tech CSE · 2023–2027</p>
            <p className="edu-card__meta">CGPA 8.76 · CNR Scholarship (top 20%, 3 sems)</p>
          </article>
          <article className="edu-card">
            <p className="edu-card__school">St. Aloysius PU College</p>
            <p className="edu-card__degree">Class XII (PCMC) · 2021–2023</p>
            <p className="edu-card__meta">95.6%</p>
          </article>
        </aside>
      </div>
    </section>
  );
}
