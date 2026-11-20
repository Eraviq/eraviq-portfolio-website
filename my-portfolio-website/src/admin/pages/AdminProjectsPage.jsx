import { useEffect, useState } from "react";
import { ExternalLink, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import AsyncImage from "../../components/ui/AsyncImage";
import { AdminProjectListSkeleton } from "../../components/ui/Skeletons";
import { projectService } from "../../services/api";
import LegacyProjectMigration from "../components/LegacyProjectMigration";
import "../styles/admin.css";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshVersion, setRefreshVersion] = useState(0);

  useEffect(() => {
    let active = true;

    const load = () => {
      if (active) setLoading(true);

      return projectService
        .listAdminProjects()
        .then((items) => {
          if (active) setProjects(items);
        })
        .catch(() => {
          if (active && navigator.onLine) {
            setError("Could not load projects. Check Firestore rules and indexes.");
          }
        })
        .finally(() => {
          if (active && navigator.onLine) setLoading(false);
        });
    };

    load();
    window.addEventListener("online", load);

    return () => {
      active = false;
      window.removeEventListener("online", load);
    };
  }, [refreshVersion]);

  const handleMigrationComplete = () => {
    setError("");
    setLoading(true);
    setRefreshVersion((version) => version + 1);
  };

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>Projects</h1>
          <p>Manage published work and drafts.</p>
        </div>
        <Link
          className="admin-primary admin-button-link"
          to="/admin/projects/new"
        >
          <Plus size={17} /> New project
        </Link>
      </div>

      <LegacyProjectMigration onComplete={handleMigrationComplete} />
      {error && (
        <p className="admin-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <AdminProjectListSkeleton />
      ) : projects.length ? (
        <div className="admin-project-table">
          <div className="admin-table-head">
            <span>Project</span>
            <span>Category</span>
            <span>Status</span>
            <span>Featured</span>
            <span />
          </div>
          {projects.map((project) => (
            <article className="admin-table-row" key={project.id}>
              <div className="admin-project-name">
                {project.image && (
                  <AsyncImage src={project.image} alt="" loading="lazy" />
                )}
                <span>
                  <strong>{project.title}</strong>
                  <small>{project.slug}</small>
                </span>
              </div>
              <span>{project.category}</span>
              <span>
                <i className={`admin-status ${project.status}`} />
                {project.status}
              </span>
              <span>{project.featured ? "Yes" : "No"}</span>
              <Link
                className="admin-edit-link"
                to={`/admin/projects/${project.id}`}
              >
                Edit <ExternalLink size={14} />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        !error && (
          <div className="admin-empty">
            <h2>No projects yet</h2>
            <p>
              Create a project, then publish it to make it visible on the
              portfolio.
            </p>
            <Link
              className="admin-primary admin-button-link"
              to="/admin/projects/new"
            >
              <Plus size={17} /> Create project
            </Link>
          </div>
        )
      )}
    </section>
  );
}
