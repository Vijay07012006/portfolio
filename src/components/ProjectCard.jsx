// src/components/ProjectCard.jsx
import { Link } from 'react-router-dom';

const CATEGORY_STYLES = {
  react:  { cls: 'badge-react',  label: 'React' },
  ui:     { cls: 'badge-ui',     label: 'UI Clone' },
  logic:  { cls: 'badge-logic',  label: 'Logic' },
};

export default function ProjectCard({ project }) {
  const catStyle = CATEGORY_STYLES[project.category] || CATEGORY_STYLES.react;

  return (
    <div className="project-card reveal-scale">
      {/* Thumbnail */}
      <div className="project-thumb">
        <i className={`fas ${project.icon} project-thumb-icon`}></i>
        <span className={`project-category-badge ${catStyle.cls}`}>{catStyle.label}</span>
        {project.featured && <span className="featured-badge">Featured</span>}
      </div>

      {/* Body */}
      <div className="project-body">
        <h5 className="project-title">{project.title}</h5>
        <p className="project-desc">{project.desc}</p>
        <div>
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">{t}</span>
          ))}
        </div>
        <div className="project-actions">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="project-btn project-btn-github"
          >
            <i className="fab fa-github me-1"></i>GitHub
          </a>
          <Link
            to={`/projects/${project.id}`}
            className="project-btn project-btn-demo"
          >
            <i className="fas fa-arrow-right me-1"></i>Details
          </Link>
        </div>
      </div>
    </div>
  );
}
