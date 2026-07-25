import { useEffect, useRef } from "react";
import { config } from "../data/config.js";

export default function ProjectModal({ project, onClose }) {
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!project) return;

    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const githubUrl = (config.projectLinks[project.id] || "").trim();

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose}></div>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button
          className="modal__close"
          type="button"
          aria-label="Close"
          onClick={onClose}
          ref={closeBtn}
        >
          &times;
        </button>

        <div className="modal__panel">
          <p className="modal__kind">{project.kind} Project</p>
          <h2 id="modal-title" className="modal__title">{project.title}</h2>
          <p className="modal__overview">{project.overview}</p>

          {project.architecture && (
            <>
              <h3 className="modal__h">Architecture</h3>
              <pre className="flow">{project.architecture}</pre>
            </>
          )}

          <h3 className="modal__h">Highlights</h3>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3 className="modal__h">Tech</h3>
          <div className="tag-row">
            {project.tech.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>

          {project.challenges.length > 0 && (
            <>
              <h3 className="modal__h">Challenges</h3>
              <ul>
                {project.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}

          {githubUrl ? (
            <a className="btn btn--primary" href={githubUrl} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
          ) : (
            <p className="modal__soon">
              GitHub link coming soon — add it in <code>src/data/config.js</code>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
