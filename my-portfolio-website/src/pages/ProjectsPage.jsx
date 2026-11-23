import { useState, useMemo, useEffect } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeader from "../components/ui/SectionHeader";
import ProjectCard from "../components/ui/ProjectCard";
import Button from "../components/ui/button";
import sendWhatsAppMessage from "../utils/whatsapp";
import { projectCategories } from "../data/projectCategories";
import { ProjectCardSkeleton } from "../components/ui/Skeletons";
import { projectService } from "../services/api";
import "./ProjectsPage.css";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = () => {
      if (active) setLoading(true);

      return projectService
        .getProjects()
        .then((items) => {
          if (!active) return;
          setProjects(items);
          setLoadError("");
        })
        .catch(() => {
          if (active && navigator.onLine) {
            setLoadError("Projects are temporarily unavailable.");
          }
        })
        .finally(() => {
          if (active && navigator.onLine) setLoading(false);
        });
    };
    load();
    window.addEventListener("online", load);
    return () => { active = false; window.removeEventListener("online", load); };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="projects-page-root">
      {/* Hero Header */}
      <section className="projects-hero-section">
        <div className="page-container">
          <SectionHeader
            badge="OUR PORTFOLIO"
            titlePrefix="Selected Studio"
            titleAccent="Works"
            titleSuffix="& Case Studies"
            description="Explore our body of work spanning brand identity design, custom web engineering, luxury packaging, and cinematic motion graphics."
          />

          {/* Category Filter Pills */}
          <div className="projects-filter-bar" role="toolbar" aria-label="Filter projects by category">
            {projectCategories.map((cat) => {
              const count =
                cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                >
                  <span>{cat}</span>
                  <span className="count-badge">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid-section">
        <div className="page-container">
          <div className="projects-results-count">
            {loadError && <span role="alert">{loadError} </span>}
            Showing <strong>{filteredProjects.length}</strong> {filteredProjects.length === 1 ? "project" : "projects"} in <span>{selectedCategory}</span>
          </div>

          <div className="projects-main-grid">
            {loading ? Array.from({ length: 6 }, (_, index) => <ProjectCardSkeleton key={index} />) : filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={idx < 4}
                allowAnimatedCover
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Project CTA */}
      <section className="projects-cta-section">
        <div className="page-container">
          <div className="bespoke-cta-box card-blur">
            <div className="cta-icon-sparkle">
              <Sparkles size={32} />
            </div>
            <h2>Looking for a custom creative solution?</h2>
            <p>
              Whether you need an end-to-end identity system, an interactive web platform, or
              broadcast video editing, let's discuss your timeline.
            </p>
            <div className="bespoke-btn-row">
              <Button
                to="/contact"
                text="Start a Project Brief"
                variant="accent"
                size="lg"
                icon={<ArrowUpRight size={18} />}
                iconPosition="right"
              />
              <Button
                onClick={() =>
                  sendWhatsAppMessage("Hello ERAVIQ! I would like to inquire about a custom project.")
                }
                text="Chat on WhatsApp"
                variant="outline"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
