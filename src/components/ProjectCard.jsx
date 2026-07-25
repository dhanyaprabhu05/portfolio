export default function ProjectCard({ project, index, onOpen }) {
  const num = String(index + 1).padStart(2, "0");

  const handleKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(project.id);
    }
  };

  return (
    <article
      className="project-card reveal"
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.title} project`}
      onClick={() => onOpen(project.id)}
      onKeyDown={handleKey}
    >
      <div className="project-card__top">
        <span className="project-card__num">{num}</span>
        <span className="project-card__kind">{project.kind}</span>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__blurb">{project.blurb}</p>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
      </div>
      <span className="project-card__cta">Open details →</span>
    </article>
  );
}
