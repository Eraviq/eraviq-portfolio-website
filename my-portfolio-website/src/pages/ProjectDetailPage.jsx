import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Calendar,
  User,
  Clock,
  Sparkles,
  Layers,
} from "lucide-react";
import { FiGithub } from "react-icons/fi";
import Button from "../components/ui/button";
import ProjectCard from "../components/ui/ProjectCard";
import sendWhatsAppMessage from "../utils/whatsapp";
import { projects } from "../data/projectsData";
import "./ProjectDetailPage.css";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  // If project slug not found, redirect to projects index
  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  // Related projects in the same category or other featured works
  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  const handleInquireSimilar = () => {
    sendWhatsAppMessage(
      `Hello ERAVIQ! I was reviewing your case study "${project.title}" and would like to discuss a similar project.`
    );
  };

  return (
    <article className="project-detail-root">
      {/* Top Breadcrumb & Navigation Header */}
      <section className="detail-hero-header">
        <div className="page-container">
          <Link to="/projects" className="back-link">
            <ArrowLeft size={16} />
            <span>Back to All Projects</span>
          </Link>

          <div className="detail-meta-pills">
            <span className="detail-category-badge">{project.category}</span>
            {project.featured && <span className="detail-featured-badge">Featured Case Study</span>}
          </div>

          <h1 className="detail-main-title">{project.title}</h1>
          <p className="detail-lead-summary">{project.description}</p>

          {/* Project Spec Strip */}
          <div className="project-specs-strip card-blur">
            <div className="spec-item">
              <span className="spec-label">
                <User size={14} /> Client
              </span>
              <span className="spec-value">{project.client}</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">
                <Calendar size={14} /> Year
              </span>
              <span className="spec-value">{project.year}</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">
                <Clock size={14} /> Timeline
              </span>
              <span className="spec-value">{project.timeline}</span>
            </div>

            <div className="spec-item">
              <span className="spec-label">
                <Layers size={14} /> Category
              </span>
              <span className="spec-value">{project.category}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Cover Image */}
      <section className="detail-cover-section">
        <div className="page-container">
          <div className="cover-image-frame card-blur">
            <img
              src={project.image}
              alt={project.title}
              className="detail-main-cover-img"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Challenge & Solution Grid */}
      <section className="detail-narrative-section">
        <div className="page-container detail-split-grid">
          {/* Left Column: Challenge & Solution */}
          <div className="detail-case-study-body">
            <div className="case-study-block card-blur">
              <span className="block-tag challenge-tag">THE CHALLENGE</span>
              <h2>Obstacles & Objectives</h2>
              <p>{project.challenge}</p>
            </div>

            <div className="case-study-block card-blur">
              <span className="block-tag solution-tag">THE SOLUTION</span>
              <h2>Strategic Execution</h2>
              <p>{project.solution}</p>
            </div>

            {/* Gallery Showcase */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="project-gallery-section">
                <h2>Project Visual Assets & Artifacts</h2>
                <div className="project-gallery-grid">
                  {project.gallery.map((imgSrc, idx) => (
                    <div key={idx} className="gallery-item-card card-blur">
                      <img
                        src={imgSrc}
                        alt={`${project.title} Artifact ${idx + 1}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Deliverables, Tech Stack & Action Links */}
          <aside className="detail-sidebar">
            <div className="sidebar-card card-blur">
              {/* Deliverables */}
              <div className="sidebar-section">
                <h3>Key Deliverables</h3>
                <ul className="deliverables-checklist">
                  {project.deliverables.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={16} className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Used */}
              <div className="sidebar-section">
                <h3>Technologies & Tools Used</h3>
                <div className="tech-tags-cloud">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* External / Live Links (Phase 4 requirement) */}
              <div className="sidebar-section links-section">
                <h3>Live Verification Links</h3>
                <div className="links-stack">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-external-link primary"
                    >
                      <ExternalLink size={16} />
                      <span>Launch Live Demo</span>
                    </a>
                  )}

                  {project.externalWebsite && (
                    <a
                      href={project.externalWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-external-link"
                    >
                      <ArrowUpRight size={16} />
                      <span>Official Client Website</span>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-external-link github"
                    >
                      <FiGithub size={16} />
                      <span>View Source on GitHub</span>
                    </a>
                  )}

                  {!project.liveDemo && !project.externalWebsite && !project.github && (
                    <p className="confidential-note">
                      * Proprietary client assets protected under mutual NDA. Full master files
                      available during private portfolio presentation.
                    </p>
                  )}
                </div>
              </div>

              {/* Inquire Similar Project */}
              <div className="sidebar-inquire-cta">
                <Button
                  onClick={handleInquireSimilar}
                  text="Inquire for Similar Project"
                  variant="accent"
                  size="md"
                  icon={<Sparkles size={16} />}
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Projects Section */}
      <section className="related-projects-section">
        <div className="page-container">
          <div className="related-header">
            <h2>Explore More Works</h2>
            <Link to="/projects" className="see-all-link">
              <span>View all projects</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="related-grid">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
