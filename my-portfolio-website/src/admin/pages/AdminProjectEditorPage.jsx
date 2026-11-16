import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { projectService } from "../../services/api";
import { useAdminAuth } from "../hooks/useAdminAuth";
import ProjectMediaManager from "../components/ProjectMediaManager";
import "../styles/admin.css";

const CATEGORIES = ["Graphic Design", "Branding", "Web Development", "Video Editing", "Motion Graphics"];
const emptyProject = () => ({ title: "", slug: "", category: CATEGORIES[0], description: "", client: "", year: new Date().getFullYear(), featured: false, status: "draft", services: [], tools: [], tags: [], caseStudy: { challenge: "", solution: "", deliverables: [], timeline: "" }, media: { cover: null, main: null, gallery: [] }, links: { liveUrl: "", githubUrl: "", externalUrl: "" }, sortOrder: 0 });
const listValue = (value) => Array.isArray(value) ? value.join(", ") : "";
const parseList = (value) => value.split(",").map((item) => item.trim()).filter(Boolean);
const slugify = (value) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function AdminProjectEditorPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAdminAuth();
  const [project, setProject] = useState(emptyProject);
  const [loading, setLoading] = useState(Boolean(projectId));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!projectId) return;
    let active = true;
    projectService.getAdminProject(projectId).then((data) => { if (active) setProject({ ...emptyProject(), ...data, links: { ...emptyProject().links, ...data.links }, caseStudy: { ...emptyProject().caseStudy, ...data.caseStudy }, media: { ...emptyProject().media, ...data.media } }); })
      .catch(() => { if (active) setError("Project could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [projectId]);

  const set = (field, value) => setProject((current) => ({ ...current, [field]: value }));
  const setNested = (parent, field, value) => setProject((current) => ({ ...current, [parent]: { ...current[parent], [field]: value } }));
  const submit = async (event) => {
    event.preventDefault(); setError("");
    if (project.status === "published" && !project.media.cover?.url) { setError("Add a cover image or video before publishing."); return; }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) { setError("Use a URL-safe slug with lowercase letters, numbers, and hyphens."); return; }
    if (Object.values(project.links).some((value) => value && !/^https?:\/\//i.test(value))) { setError("Project links must use an http or https URL."); return; }
    setSaving(true);
    try {
      if (await projectService.slugExists(project.slug, projectId)) { setError("That URL slug is already in use."); setSaving(false); return; }
      await projectService.saveProject(project, projectId, user.uid);
      navigate("/admin", { replace: true });
    }
    catch (saveError) { setError(saveError.message || "Could not save project. Check Firestore permissions."); }
    finally { setSaving(false); }
  };
  const remove = async () => {
    try { await projectService.deleteProject(projectId); navigate("/admin", { replace: true }); }
    catch (deleteError) { setError(deleteError.message || "Could not delete project."); setConfirmDelete(false); }
  };
  if (loading) return <div className="admin-inline-loading" role="status"><span className="admin-loading-spinner" aria-hidden="true"/> Loading project…</div>;
  if (projectId && error === "Project could not be loaded.") return <section className="admin-form-page"><p className="admin-error">{error}</p><Link to="/admin">Back to projects</Link></section>;

  return <section className="admin-form-page">
    <Link className="admin-back-link" to="/admin"><ArrowLeft size={16}/> Back to projects</Link>
    <div className="admin-page-heading"><div><p className="admin-eyebrow">PROJECT MANAGEMENT</p><h1>{projectId ? "Edit project" : "New project"}</h1><p>Build the case study once; the public portfolio uses the same record.</p></div></div>
    <form className="admin-project-form" onSubmit={submit}>
      <section className="admin-form-section"><h2>Project details</h2><div className="admin-form-grid">
        <label className="span-2">Title<input required maxLength="120" value={project.title} onChange={(e) => { const title = e.target.value; setProject((current) => ({ ...current, title, slug: projectId ? current.slug : slugify(title) })); }}/></label>
        <label>URL slug<input required maxLength="100" value={project.slug} onChange={(e) => set("slug", slugify(e.target.value))}/></label>
        <label>Category<select value={project.category} onChange={(e) => set("category", e.target.value)}>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label>Client<input maxLength="100" value={project.client} onChange={(e) => set("client", e.target.value)}/></label>
        <label>Year<input type="number" min="1900" max="2200" value={project.year} onChange={(e) => set("year", Number(e.target.value))}/></label>
        <label className="span-2">Description<textarea required rows="3" maxLength="1000" value={project.description} onChange={(e) => set("description", e.target.value)}/></label>
        <label>Services <small>Separate with commas</small><input value={listValue(project.services)} onChange={(e) => set("services", parseList(e.target.value))}/></label>
        <label>Tools / technologies <small>Separate with commas</small><input value={listValue(project.tools)} onChange={(e) => set("tools", parseList(e.target.value))}/></label>
        <label>Tags <small>Separate with commas</small><input value={listValue(project.tags)} onChange={(e) => set("tags", parseList(e.target.value))}/></label>
        <label>Sort order<input type="number" value={project.sortOrder} onChange={(e) => set("sortOrder", Number(e.target.value))}/></label>
      </div><label className="admin-checkbox"><input type="checkbox" checked={Boolean(project.featured)} onChange={(e) => set("featured", e.target.checked)}/> Feature on homepage</label></section>

      <ProjectMediaManager media={project.media} onChange={(media) => set("media", media)}/>

      <section className="admin-form-section"><h2>Case study</h2><div className="admin-form-grid">
        <label>Timeline<input value={project.caseStudy.timeline} onChange={(e) => setNested("caseStudy", "timeline", e.target.value)}/></label>
        <label>Deliverables <small>Separate with commas</small><input value={listValue(project.caseStudy.deliverables)} onChange={(e) => setNested("caseStudy", "deliverables", parseList(e.target.value))}/></label>
        <label className="span-2">Challenge<textarea rows="4" value={project.caseStudy.challenge} onChange={(e) => setNested("caseStudy", "challenge", e.target.value)}/></label>
        <label className="span-2">Solution<textarea rows="4" value={project.caseStudy.solution} onChange={(e) => setNested("caseStudy", "solution", e.target.value)}/></label>
      </div></section>

      <section className="admin-form-section"><h2>Links</h2><div className="admin-form-grid">
        <label>Live URL<input type="url" placeholder="https://" value={project.links.liveUrl || ""} onChange={(e) => setNested("links", "liveUrl", e.target.value)}/></label>
        <label>GitHub URL<input type="url" placeholder="https://" value={project.links.githubUrl || ""} onChange={(e) => setNested("links", "githubUrl", e.target.value)}/></label>
        <label className="span-2">External website<input type="url" placeholder="https://" value={project.links.externalUrl || ""} onChange={(e) => setNested("links", "externalUrl", e.target.value)}/></label>
      </div></section>

      <section className="admin-form-section"><h2>Publishing</h2><div className="admin-form-grid"><label>Status<select value={project.status} onChange={(e) => set("status", e.target.value)}><option value="draft">Draft</option><option value="published">Published</option></select></label></div><p className="admin-help">Only published projects appear on the public portfolio.</p></section>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <div className="admin-form-actions">{projectId && <button className="admin-danger" type="button" onClick={() => setConfirmDelete(true)}><Trash2 size={16}/> Delete project</button>}<button className="admin-primary" disabled={saving}><Save size={16}/>{saving ? "Saving…" : "Save project"}</button></div>
    </form>
    {confirmDelete && <div className="admin-modal-backdrop" role="presentation"><section className="admin-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-title"><h2 id="delete-title">Delete this project?</h2><p>The Firestore record will be removed. Uploaded Cloudinary files must be deleted separately in Cloudinary.</p><div><button className="admin-secondary" onClick={() => setConfirmDelete(false)}>Cancel</button><button className="admin-danger" onClick={remove}>Delete project</button></div></section></div>}
  </section>;
}
