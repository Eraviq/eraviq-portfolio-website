import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./ProjectCard.css";

export default function ProjectCard({ project, priority = false }) {
  if (!project) return null;

  return (
    <article className="project-card-item card-blur">
      <Link
        to={`/projects/${project.slug}`}
        className="project-card-link"
        aria-label={`View case study: ${project.title}`}
      >
        <div className="project-image-wrap">
          <img
            src={project.image}
            alt={project.title}
            className="project-thumb-img"
            loading={priority ? "eager" : "lazy"}
          />
          <div className="project-category-badge">{project.category}</div>
          <div className="project-hover-overlay">
            <span className="view-case-study">
              <span>View Case Study</span>
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>

        <div className="project-meta-wrap">
          <div className="project-tags-row">
            {project.tags?.slice(0, 3).map((tag, i) => (
              <span key={i} className="project-tag-pill">
                {tag}
              </span>
            ))}
          </div>

          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-desc">{project.description}</p>
        </div>
      </Link>
    </article>
  );
}
