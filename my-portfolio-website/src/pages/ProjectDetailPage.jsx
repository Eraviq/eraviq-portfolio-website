import { useParams, Link, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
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
import CaseStudyShowcase from "../components/ui/CaseStudyShowcase";
import { ProjectDetailSkeleton } from "../components/ui/Skeletons";
import sendWhatsAppMessage from "../utils/whatsapp";
import { projectService } from "../services/api";
import "./ProjectDetailPage.css";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [detail, setDetail] = useState({ slug: null, project: null, relatedProjects: [], notFound: false });

  useEffect(() => {
    let active = true;
    const load = () => projectService.getProjects()
      .then((all) => {
        if (!active) return;
        const selected = all.find((item) => item.slug === slug);
        if (!selected) throw new Error(`Project with slug "${slug}" not found`);
        setDetail({ slug, project: selected, relatedProjects: all.filter((item) => item.slug !== selected.slug).slice(0, 3), notFound: false });
      })
      .catch(() => { if (active && navigator.onLine) setDetail({ slug, project: null, relatedProjects: [], notFound: true }); });
    load();
    window.addEventListener("online", load);
    return () => { active = false; window.removeEventListener("online", load); };
  }, [slug]);

  const project = detail.slug === slug ? detail.project : null;
  const relatedProjects = detail.slug === slug ? detail.relatedProjects : [];

  // If project slug not found, redirect to projects index
  if (detail.slug === slug && detail.notFound) {
    return <Navigate to="/projects" replace />;
  }
  if (!project) return <ProjectDetailSkeleton />;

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
              <span className="spec-value">{project.subcategory || project.service || project.category}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Adaptive case study media showcase */}
      <section className="detail-cover-section">
        <div className="page-container">
          <CaseStudyShowcase project={project} />
        </div>
      </section>

      {(project.features?.length > 0 || project.brandColors?.length > 0 || project.typography?.length > 0 || project.brandGuidelines) && (
        <section className="detail-narrative-section">
          <div className="page-container detail-project-system card-blur">
            {project.features?.length > 0 && <div><h2>Project features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>}
            {project.brandColors?.length > 0 && <div><h2>Brand colours</h2><div className="tech-tags-cloud">{project.brandColors.map((colour) => <span className="tech-tag" key={colour}>{colour}</span>)}</div></div>}
            {project.typography?.length > 0 && <div><h2>Typography</h2><div className="tech-tags-cloud">{project.typography.map((font) => <span className="tech-tag" key={font}>{font}</span>)}</div></div>}
            {project.brandGuidelines && <div><h2>Brand guidelines</h2><p>{project.brandGuidelines}</p></div>}
          </div>
        </section>
      )}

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
