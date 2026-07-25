export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="section__head reveal">
        <p className="section__index">02</p>
        <h2 className="section__title">Experience</h2>
      </div>

      <article className="exp-card reveal">
        <div className="exp-card__meta">
          <p className="exp-card__role">AI Intern</p>
          <p className="exp-card__org">Manipal Dot Net Pvt. Ltd.</p>
          <p className="exp-card__dates">Jun 2026 – Jul 2026</p>
        </div>
        <div>
          <ul className="exp-card__bullets">
            <li>Built an AI-assisted system for automated evaluation of clinical student notes and patient interactions.</li>
            <li>Fine-tuned and evaluated open-source LLMs to improve grading accuracy against faculty evaluations.</li>
            <li>Designed evaluation pipelines for transcript analysis, rubric-based scoring, and automated feedback.</li>
          </ul>
          <div className="tag-row">
            <span className="tag">LLMs</span>
            <span className="tag">Fine-tuning</span>
            <span className="tag">NLP</span>
            <span className="tag">Evaluation Pipelines</span>
          </div>
        </div>
      </article>
    </section>
  );
}
