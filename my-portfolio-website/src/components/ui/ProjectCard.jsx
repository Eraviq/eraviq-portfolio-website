import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ProjectCardMedia from "./ProjectCardMedia";
import "./ProjectCard.css";

function ProjectCover({ project, priority, allowAnimatedCover }) {
  const mainCover = allowAnimatedCover
    ? project.coverImage || project.image
    : project.image;
  const alternateCover =
    project.thumbnailImage || project.media?.thumbnail?.url;
  const canAnimateCover =
    allowAnimatedCover &&
    project.animatedCover === true &&
    Boolean(mainCover && alternateCover && mainCover !== alternateCover);
  return (
    <div className="project-image-wrap">
      <ProjectCardMedia
        key={`${mainCover || ""}:${alternateCover || ""}:${canAnimateCover}`}
        mainImage={mainCover}
        thumbnailImage={alternateCover}
        animated={canAnimateCover}
        priority={priority}
        title={project.title}
      />
      <div className="project-category-badge">{project.category}</div>
      <div className="project-hover-overlay">
        <span className="view-case-study">
          <span>View Case Study</span>
          <ArrowUpRight size={18} />
        </span>
      </div>
    </div>
  );
}

export default function ProjectCard({
  project,
  priority = false,
  allowAnimatedCover = false,
}) {
  if (!project) return null;

  return (
    <article className="project-card-item card-blur">
      <Link
        to={`/projects/${project.slug}`}
        className="project-card-link"
        aria-label={`View case study: ${project.title}`}
      >
        <ProjectCover
          key={`${project.coverImage || project.image || ""}:${project.thumbnailImage || project.media?.thumbnail?.url || ""}`}
          project={project}
          priority={priority}
          allowAnimatedCover={allowAnimatedCover}
        />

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
