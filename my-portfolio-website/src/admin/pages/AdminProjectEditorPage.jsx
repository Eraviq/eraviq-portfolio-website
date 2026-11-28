import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { projectService } from "../../services/api";
import { PROJECT_CATEGORIES, PROJECT_FORM_CONFIG } from "../config/projectFormConfig";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { readPath, writePath } from "../utils/objectPath";
import ProjectMediaManager, { ProjectExistingMedia } from "../components/ProjectMediaManager";
import ProjectVideoReferences from "../components/ProjectVideoReferences";
import AdminConfirmDialog from "../components/AdminConfirmDialog";
import { AdminProjectEditorSkeleton } from "../../components/ui/Skeletons";
import "../styles/admin.css";

const emptyProject = () => ({
  title: "",
  slug: "",
  category: PROJECT_CATEGORIES[0],
  service: PROJECT_CATEGORIES[0],
  subcategory: PROJECT_FORM_CONFIG[PROJECT_CATEGORIES[0]].subcategories[0].value,
  client: "",
  completionDate: "",
  year: new Date().getFullYear(),
  description: "",
  featured: false,
  animatedCover: false,
  status: "draft",
  services: [],
  tags: [],
  tools: [],
  features: [],
  brandColors: [],
  typography: [],
  brandGuidelines: "",
  duration: "",
  caseStudy: { challenge: "", solution: "", deliverables: [], timeline: "" },
  media: { cover: null, main: null, thumbnail: null, gallery: [] },
  links: { liveUrl: "", githubUrl: "", externalUrl: "" },
  sortOrder: 0,
});

const FIELD_DEFINITIONS = {
  title: { label: "Project title", path: "title", type: "text", required: true, maxLength: 120, wide: true },
  slug: { label: "URL slug", path: "slug", type: "text", required: true, maxLength: 100 },
  category: { label: "Service", path: "category", type: "category", required: true },
  subcategory: { label: "Subcategory", path: "subcategory", type: "subcategory", required: true },
  client: { label: "Client", path: "client", type: "text", maxLength: 100 },
  year: { label: "Year", path: "year", type: "number" },
  completionDate: { label: "Completion date", path: "completionDate", type: "date" },
  timeline: { label: "Timeline", path: "caseStudy.timeline", type: "text", placeholder: "e.g. 4 Weeks" },
  description: { label: "Description", path: "description", type: "textarea", required: true, maxLength: 1000, wide: true },
  services: { label: "Services", path: "services", type: "list", hint: "Separate values with commas" },
  tags: { label: "Tags", path: "tags", type: "list", hint: "Separate values with commas" },
  tools: { label: "Tools / technologies", path: "tools", type: "list", hint: "Separate values with commas", wide: true },
  features: { label: "Features", path: "features", type: "list", hint: "Separate values with commas" },
  brandColors: { label: "Brand colours", path: "brandColors", type: "list", hint: "Hex values or names, separated by commas" },
  typography: { label: "Typography", path: "typography", type: "list", hint: "Font families, separated by commas" },
  brandGuidelines: { label: "Brand guidelines", path: "brandGuidelines", type: "textarea", hint: "Guideline summary or link description", wide: true },
  duration: { label: "Duration", path: "duration", type: "text", placeholder: "e.g. 01:45" },
  liveUrl: { label: "Website URL", path: "links.liveUrl", type: "url", placeholder: "https://" },
  githubUrl: { label: "GitHub URL", path: "links.githubUrl", type: "url", placeholder: "https://" },
  challenge: { label: "Challenge", path: "caseStudy.challenge", type: "textarea", wide: true },
  solution: { label: "Solution", path: "caseStudy.solution", type: "textarea", wide: true },
  deliverables: { label: "Deliverables", path: "caseStudy.deliverables", type: "list", hint: "Separate values with commas", wide: true },
};

const listValue = (value) => Array.isArray(value) ? value.join(", ") : typeof value === "string" ? value : "";
const parseList = (value) => [...new Set(value.split(",").map((item) => item.trim()).filter(Boolean))];
const slugify = (value) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isImageAsset = (asset) => Boolean(asset?.url && (!asset.mediaType || asset.mediaType === "image"));
const CUSTOM_SUBCATEGORY = "__custom_subcategory__";
const CREATIVE_FIELDS = new Set(["services", "tags", "tools", "brandColors", "typography", "deliverables"]);

export default function AdminProjectEditorPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAdminAuth();
  const [project, setProject] = useState(emptyProject);
  const [loading, setLoading] = useState(Boolean(projectId));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [customSubcategoryMode, setCustomSubcategoryMode] = useState(false);
  const [listDrafts, setListDrafts] = useState({});
  const categoryConfig = PROJECT_FORM_CONFIG[project.category] || PROJECT_FORM_CONFIG[PROJECT_CATEGORIES[0]];
  const formConfig = categoryConfig.subcategories.find((item) => item.value === project.subcategory) || categoryConfig.subcategories[0];
  const primaryMedia = readPath(project.media, formConfig.media.primaryKey) || project.media.main || project.media.cover;
  const hasAnimatedCoverAssets = isImageAsset(primaryMedia) && isImageAsset(project.media.thumbnail);

  const updateProjectMedia = (media) => {
    setProject((current) => ({ ...current, media }));
  };

  useEffect(() => {
    if (!projectId) return undefined;
    let active = true;
    const load = () => {
      if (active) { setLoading(true); setError(""); }
      return projectService.getAdminProject(projectId)
      .then((data) => {
        if (!active) return;
        const defaults = emptyProject();
        const category = data.service || data.category || defaults.category;
        const serviceConfig = PROJECT_FORM_CONFIG[category] || PROJECT_FORM_CONFIG[defaults.category];
        setProject({
          ...defaults,
          ...data,
          category,
          service: category,
          subcategory: data.subcategory || serviceConfig.subcategories[0].value,
          links: { ...defaults.links, ...data.links },
          caseStudy: { ...defaults.caseStudy, ...data.caseStudy },
          media: { ...defaults.media, ...data.media },
        });
        setCustomSubcategoryMode(!serviceConfig.subcategories.some((item) => item.value === (data.subcategory || serviceConfig.subcategories[0].value)));
      })
      .catch(() => { if (active && navigator.onLine) setError("Project could not be loaded."); })
      .finally(() => { if (active && navigator.onLine) setLoading(false); });
    };
    load();
    window.addEventListener("online", load);
    return () => { active = false; window.removeEventListener("online", load); };
  }, [projectId]);

  const setField = (field, value) => {
    const definition = FIELD_DEFINITIONS[field];
    setProject((current) => {
      if (field === "category") {
        const firstSubcategory = PROJECT_FORM_CONFIG[value]?.subcategories[0]?.value || "";
        setCustomSubcategoryMode(false);
        return { ...current, category: value, service: value, subcategory: firstSubcategory };
      }
      if (field === "subcategory") {
        if (value === CUSTOM_SUBCATEGORY) {
          setCustomSubcategoryMode(true);
          return { ...current, subcategory: "" };
        }
        setCustomSubcategoryMode(false);
        return { ...current, subcategory: value };
      }
      if (field === "title") {
        return { ...current, title: value, slug: projectId ? current.slug : slugify(value) };
      }
      if (field === "completionDate") {
        return { ...current, completionDate: value, year: value ? Number(value.slice(0, 4)) : current.year };
      }
      if (field === "year") return writePath(current, definition.path, value === "" ? "" : Number(value));
      return writePath(current, definition.path, value);
    });
  };

  const renderField = (field) => {
    const definition = FIELD_DEFINITIONS[field];
    const label = field === "tools"
      ? "Tools & Technologies"
      : field === "subcategory" && customSubcategoryMode
        ? "Subcategory (Custom)"
        : definition.label;
    const value = readPath(project, definition.path);
    const className = `${definition.wide ? "span-2 admin-field-full-row" : ""} admin-field-${field}`.trim();
    const commonProps = {
      required: Boolean(definition.required),
      maxLength: definition.maxLength,
      placeholder: definition.placeholder,
      value: definition.type === "list" ? (listDrafts[field] ?? listValue(value)) : value ?? "",
      onChange: (event) => definition.type === "list"
        ? setListDrafts((current) => ({ ...current, [field]: event.target.value }))
        : setField(field, event.target.value),
      onBlur: definition.type === "list" ? () => {
        const parsed = parseList(listDrafts[field] ?? listValue(value));
        setField(field, parsed);
        setListDrafts((current) => ({ ...current, [field]: listValue(parsed) }));
      } : undefined,
    };

    return (
      <label className={className} key={field}>
        {label}
        {definition.type === "category" ? (
          <select required value={project.category} onChange={(event) => setField(field, event.target.value)}>
            {PROJECT_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        ) : definition.type === "subcategory" ? (
          customSubcategoryMode ? (
            <input required type="text" maxLength={100} value={project.subcategory} placeholder="e.g. Brochure Design" onChange={(event) => setProject((current) => ({ ...current, subcategory: event.target.value }))} />
          ) : (
            <select required value={formConfig.value} onChange={(event) => setField(field, event.target.value)}>
              {categoryConfig.subcategories.map((item) => <option key={item.value} value={item.value}>{item.value}</option>)}
              <option value={CUSTOM_SUBCATEGORY}>➕ Custom...</option>
            </select>
          )
        ) : definition.type === "textarea" ? (
          <textarea {...commonProps} rows={field === "description" ? 3 : 4} />
        ) : (
          <input {...commonProps} type={definition.type} />
        )}
        {field === "tools" ? <small>Separate multiple tools with commas. Example: Photoshop, Illustrator, Figma</small> : definition.hint && <small>{definition.hint}</small>}
      </label>
    );
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    const visibleFields = [...categoryConfig.commonFields, ...formConfig.sections.flatMap((section) => section.fields || [])];
    const visibleUrlFields = visibleFields.filter((field) => FIELD_DEFINITIONS[field].type === "url");
    const invalidUrl = visibleUrlFields.some((field) => {
      const url = readPath(project, FIELD_DEFINITIONS[field].path);
      return url && !/^https?:\/\//i.test(url);
    });
    const primaryAsset = readPath(project.media, formConfig.media.primaryKey) || project.media.main || project.media.cover;
    const hasVideo = Boolean(project.media.video?.url || (Array.isArray(project.media.videoReferences) && project.media.videoReferences.some((reference) => reference.url)));

    if (!project.title.trim() || !project.description.trim()) {
      setError("Add a project title and description before saving.");
      return;
    }

    if (project.status === "published" && formConfig.media.primaryRequired && !primaryAsset?.url) {
      setError(`Add ${formConfig.media.primaryLabel.toLowerCase()} before publishing.`);
      return;
    }
    if (project.status === "published" && formConfig.media.requireVideo && !hasVideo) {
      setError("Add an uploaded video or a video reference before publishing.");
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) {
      setError("Use a URL-safe slug with lowercase letters, numbers, and hyphens.");
      return;
    }
    if (invalidUrl) {
      setError("Visible project links must use an http or https URL.");
      return;
    }

    setSaving(true);
    try {
      if (await projectService.slugExists(project.slug, projectId)) {
        setError("That URL slug is already in use.");
        return;
      }
      let projectWithListDrafts = { ...project };
      Object.entries(listDrafts).forEach(([field, draft]) => {
        const definition = FIELD_DEFINITIONS[field];
        if (definition?.type === "list") projectWithListDrafts = writePath(projectWithListDrafts, definition.path, parseList(draft));
      });
      await projectService.saveProject({ ...projectWithListDrafts, animatedCover: Boolean(hasAnimatedCoverAssets && project.animatedCover) }, projectId, user.uid);
      navigate("/admin", { replace: true });
    } catch (saveError) {
      setError(saveError.message || "Could not save project. Check Firestore permissions.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    setDeleting(true);
    try {
      await projectService.deleteProject(projectId);
      navigate("/admin", { replace: true });
    } catch (deleteError) {
      setError(deleteError.message || "Could not delete project.");
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <AdminProjectEditorSkeleton />;
  if (projectId && error === "Project could not be loaded.") return <section className="admin-form-page"><p className="admin-error">{error}</p><Link to="/admin">Back to projects</Link></section>;

  return (
    <section className="admin-form-page">
      <Link className="admin-back-link" to="/admin"><ArrowLeft size={16} /> Back to projects</Link>
      <div className="admin-page-heading"><div><p className="admin-eyebrow">PROJECT MANAGEMENT</p><h1>{projectId ? "Edit project" : "New project"}</h1><p>Choose a service and subcategory to tailor fields and media. Hidden values are kept if you switch.</p></div></div>
      <form className="admin-project-form" onSubmit={submit}>
        <div className="admin-project-form-layout">
          <div className="admin-project-form-fields">
            <section className="admin-form-section">
              <h2>Project details</h2>
              <div className="admin-form-grid">{categoryConfig.commonFields.map(renderField)}</div>
            </section>
            {formConfig.sections.some((section) => section.fields.some((field) => CREATIVE_FIELDS.has(field))) && (
              <section className="admin-form-section">
                <h2>Creative Details</h2>
                <div className="admin-form-grid">
                  {[...new Set(formConfig.sections.flatMap((section) => section.fields).filter((field) => CREATIVE_FIELDS.has(field)))].map(renderField)}
                </div>
              </section>
            )}
            {formConfig.sections.map((section) => {
              const remainingFields = section.fields.filter((field) => !CREATIVE_FIELDS.has(field));
              return remainingFields.length ? (
                <section className="admin-form-section" key={section.title}>
                  <h2>{section.title}</h2>
                  <div className="admin-form-grid">{remainingFields.map(renderField)}</div>
                </section>
              ) : null;
            })}
          </div>
          <section className="admin-project-form-media">
            <ProjectMediaManager media={project.media} category={project.category} subcategory={project.subcategory} mediaConfig={formConfig.media} onChange={(media) => setProject((current) => {
              const nextPrimary = readPath(media, formConfig.media.primaryKey) || media.main || media.cover;
              const canAnimate = isImageAsset(nextPrimary) && isImageAsset(media.thumbnail);
              return { ...current, media, animatedCover: canAnimate && current.animatedCover };
            })} />
          </section>
        </div>
        <ProjectVideoReferences media={project.media} projectId={projectId} onChange={updateProjectMedia} />
        <ProjectExistingMedia media={project.media} onChange={updateProjectMedia} />
        <section className="admin-form-section admin-project-publishing">
          <h2>Publishing</h2>
          <div className="admin-form-grid">
            <label>Status<select value={project.status} onChange={(event) => setProject((current) => ({ ...current, status: event.target.value }))}><option value="draft">Draft</option><option value="published">Published</option></select></label>
            <label>Sort order<input type="number" value={project.sortOrder} onChange={(event) => setProject((current) => ({ ...current, sortOrder: Number(event.target.value) }))} /></label>
          </div>
          <label className="admin-checkbox"><input type="checkbox" checked={Boolean(project.featured)} onChange={(event) => setProject((current) => ({ ...current, featured: event.target.checked }))} /> Feature on homepage</label>
          {hasAnimatedCoverAssets && <label className="admin-checkbox"><input type="checkbox" checked={Boolean(project.animatedCover)} onChange={(event) => setProject((current) => ({ ...current, animatedCover: event.target.checked }))} /> Animated Card Cover</label>}
        </section>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-form-actions">
          {projectId && <button className="admin-danger" type="button" onClick={() => setConfirmDelete(true)}><Trash2 size={16} /> Delete project</button>}
          <button className="admin-primary" disabled={saving}><Save size={16} />{saving ? "Saving…" : "Save project"}</button>
        </div>
      </form>
      {confirmDelete && <AdminConfirmDialog title={`Delete “${project.title || "this project"}”?`} description="This permanently removes the project record from the portfolio. Uploaded Cloudinary files must be deleted separately in Cloudinary." confirmLabel="Delete project" busy={deleting} onCancel={() => setConfirmDelete(false)} onConfirm={remove} />}
    </section>
  );
}
