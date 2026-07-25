import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Projects({ onOpen }) {
  return (
    <section id="projects" className="section projects">
      <div className="section__head reveal">
        <p className="section__index">03</p>
        <h2 className="section__title">Projects</h2>
        <p className="section__lead">
          Click a card for architecture, challenges, and (soon) source links.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
