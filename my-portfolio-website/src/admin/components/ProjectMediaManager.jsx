import { useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { uploadMedia } from "../services/cloudinaryService";
import { projectService } from "../../services/api";
import AsyncImage from "../../components/ui/AsyncImage";

const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif";
const readPath = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const writePath = (object, path, value) => {
  const [key, ...rest] = path.split(".");
  return rest.length ? { ...object, [key]: writePath(object[key] || {}, rest.join("."), value) } : { ...object, [key]: value };
};

export default function ProjectMediaManager({ media, category, subcategory, mediaConfig, projectId, onChange }) {
  const [uploading, setUploading] = useState({});
  const [error, setError] = useState("");
  const [kindSelections, setKindSelections] = useState({});
  const [removingReferences, setRemovingReferences] = useState({});
  const mediaRef = useRef(media);
  mediaRef.current = media;
  const primary = readPath(media, mediaConfig.primaryKey) || media.main || media.cover;
  const thumbnail = media.thumbnail;

  const upload = async (event, { path, role, multiple = false, kind }) => {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    if (!files.length) return;
    setUploading((current) => ({ ...current, [path]: true }));
    setError("");
    try {
      const uploaded = [];
      for (const file of multiple ? files : files.slice(0, 1)) {
        uploaded.push({ ...await uploadMedia(file, role), role, subcategory, ...(kind ? { kind } : {}) });
      }
      const latestMedia = mediaRef.current;
      const current = readPath(latestMedia, path);
      const next = multiple ? [...(Array.isArray(current) ? current : []), ...uploaded] : uploaded[0];
      let updated = writePath(latestMedia, path, next);
      if (path === mediaConfig.primaryKey) updated = { ...updated, main: uploaded[0] };
      mediaRef.current = updated;
      onChange(updated);
    } catch (uploadError) {
      setError(uploadError.message || "Media upload failed.");
    } finally {
      setUploading((current) => ({ ...current, [path]: false }));
    }
  };

  const removeAt = (path, index, multiple) => {
    const current = readPath(media, path);
    const next = multiple ? current.filter((_, itemIndex) => itemIndex !== index) : null;
    let updated = writePath(mediaRef.current, path, next);
    if (path === mediaConfig.primaryKey) updated = { ...updated, main: null };
    mediaRef.current = updated;
    onChange(updated);
  };

  const updateAt = (path, index, multiple, updatedAsset) => {
    const current = readPath(media, path);
    const next = multiple ? current.map((item, itemIndex) => itemIndex === index ? updatedAsset : item) : updatedAsset;
    const updated = writePath(mediaRef.current, path, next);
    mediaRef.current = updated;
    onChange(updated);
  };

  const primaryAccept = mediaConfig.allowPrimaryVideo ? `${IMAGE_TYPES},video/mp4,video/webm,video/quicktime` : IMAGE_TYPES;
  const videoReferences = Array.isArray(media.videoReferences) ? media.videoReferences : [];
  const updateVideoReferences = (next) => {
    const updated = { ...mediaRef.current, videoReferences: next };
    mediaRef.current = updated;
    onChange(updated);
  };
  const addVideoReference = () => {
    if (videoReferences.length >= 3) return;
    const id = globalThis.crypto?.randomUUID?.() || `video-reference-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    updateVideoReferences([...videoReferences, { id, url: "", title: "", description: "", thumbnail: "" }]);
  };
  const removeVideoReference = async (reference, index) => {
    const key = reference.id || reference.url || String(index);
    setRemovingReferences((current) => ({ ...current, [key]: true }));
    setError("");
    try {
      if (projectId) await projectService.deleteVideoReference(projectId, reference);
      let removed = false;
      const latestReferences = Array.isArray(mediaRef.current.videoReferences) ? mediaRef.current.videoReferences : [];
      updateVideoReferences(latestReferences.filter((item, itemIndex) => {
        const sameReference = reference.id ? item.id === reference.id : item.url === reference.url;
        if (!removed && (sameReference || (!reference.id && itemIndex === index))) { removed = true; return false; }
        return true;
      }));
    } catch (removeError) {
      setError(removeError.message || "Could not remove the video reference.");
    } finally {
      setRemovingReferences((current) => ({ ...current, [key]: false }));
    }
  };

  return (
    <div className="admin-project-media">
      <section className="admin-form-section admin-media-base-card">
        <h2>Add Project Media</h2>
        <p className="admin-help">{category} · {subcategory}. Upload fields are tailored to this subcategory; other media is retained if you switch.</p>
        <div className="admin-media-primary-grid">
          {primary && <MediaCard asset={primary} onChange={(updated) => updateAt(mediaConfig.primaryKey, 0, false, updated)} onRemove={() => removeAt(mediaConfig.primaryKey, 0, false)} />}
          {thumbnail && <MediaCard asset={thumbnail} onChange={(updated) => onChange({ ...media, thumbnail: updated })} onRemove={() => onChange({ ...media, thumbnail: null })} />}
        </div>
        <div className="admin-media-upload-row">
          <label className="admin-cover-upload">
            <span>{uploading[mediaConfig.primaryKey] ? <span className="admin-upload-progress"><span className="admin-loading-spinner" aria-hidden="true" /> Uploading…</span> : primary ? `Replace ${mediaConfig.coverLabel.toLowerCase()}` : `Add ${mediaConfig.coverLabel.toLowerCase()}`} <small>{mediaConfig.primaryRequired ? "Required before publishing." : "Optional primary artwork / poster."}</small></span>
            <input disabled={uploading[mediaConfig.primaryKey]} type="file" accept={primaryAccept} onChange={(event) => upload(event, { path: mediaConfig.primaryKey, role: "Main artwork / preview" })} />
          </label>
          <label className="admin-cover-upload">
            <span>{uploading.thumbnail ? <span className="admin-upload-progress"><span className="admin-loading-spinner" aria-hidden="true" /> Uploading…</span> : thumbnail ? "Replace thumbnail" : "Add thumbnail"} <small>Optional image used for project previews.</small></span>
            <input disabled={uploading.thumbnail} type="file" accept={IMAGE_TYPES} onChange={(event) => upload(event, { path: "thumbnail", role: "Thumbnail" })} />
          </label>
        </div>
      </section>

      <section className="admin-media-bucket admin-video-reference-manager">
        <div className="admin-media-bucket-heading">
          <div><h3>Video References</h3><p>Add up to 3 YouTube or external video links to the project preview.</p></div>
          <button className="admin-secondary" type="button" onClick={addVideoReference} disabled={videoReferences.length >= 3}>Add video reference</button>
        </div>
        {videoReferences.length > 0 && <div className="admin-video-reference-list">
          {videoReferences.map((reference, index) => <article className="admin-video-reference-row" key={reference.id || index}>
            <label>Video URL<input type="url" required value={reference.url || ""} placeholder="https://www.youtube.com/watch?v=…" onChange={(event) => updateVideoReferences(videoReferences.map((item, itemIndex) => itemIndex === index ? { ...item, url: event.target.value } : item))} /></label>
            <label>Title <span>(optional)</span><input type="text" maxLength={100} value={reference.title || ""} placeholder="YouTube reference" onChange={(event) => updateVideoReferences(videoReferences.map((item, itemIndex) => itemIndex === index ? { ...item, title: event.target.value } : item))} /></label>
            <label>Short description<input type="text" maxLength={180} value={reference.description || ""} placeholder="Reference used during the creative process." onChange={(event) => updateVideoReferences(videoReferences.map((item, itemIndex) => itemIndex === index ? { ...item, description: event.target.value } : item))} /></label>
            <label>Poster image URL <span>(optional)</span><input type="url" value={reference.thumbnail || ""} placeholder="https://…" onChange={(event) => updateVideoReferences(videoReferences.map((item, itemIndex) => itemIndex === index ? { ...item, thumbnail: event.target.value } : item))} /></label>
            <button className="admin-danger" type="button" disabled={removingReferences[reference.id || reference.url || String(index)]} onClick={() => removeVideoReference(reference, index)}>{removingReferences[reference.id || reference.url || String(index)] ? "Removing…" : "Remove"}</button>
          </article>)}
        </div>}
      </section>

      <div className="admin-media-section-grid">
        {mediaConfig.sections.map((section) => {
          const multiple = section.multiple !== false;
          const stored = readPath(media, section.key);
          const assets = multiple ? (Array.isArray(stored) ? stored : []) : stored ? [stored] : [];
          const kind = kindSelections[section.key] || "";
          const accept = section.allowVideo ? `${IMAGE_TYPES},video/mp4,video/webm,video/quicktime` : IMAGE_TYPES;
          const isUploading = Boolean(uploading[section.key]);
          return (
            <section className="admin-media-bucket" key={section.key}>
              <div className="admin-media-bucket-heading"><div><h3>{section.title}</h3><p>{multiple ? "Add as many as this project needs." : "One image slot."}</p></div>{section.kinds && <select aria-label={`${section.title} type`} value={kind} onChange={(event) => setKindSelections((current) => ({ ...current, [section.key]: event.target.value }))}><option value="">General / not specified</option>{section.kinds.map((item) => <option key={item} value={item}>{item}</option>)}</select>}</div>
              <div className="admin-media-grid">
                {assets.map((asset, index) => <MediaCard key={asset.id || asset.url || `${section.key}-${index}`} asset={asset} onChange={(updated) => updateAt(section.key, index, multiple, updated)} onRemove={() => removeAt(section.key, index, multiple)} />)}
                <label className="admin-upload-tile">
                  {isUploading ? <span className="admin-loading-spinner" aria-hidden="true" /> : <Upload size={20} aria-hidden="true" />}
                  <strong>{isUploading ? "Uploading…" : `Add ${section.title.toLowerCase()}`}</strong>
                  <small>{section.allowVideo ? "Images or video · max 100 MB" : "Image · max 100 MB"}</small>
                  <input disabled={isUploading} type="file" multiple={multiple} accept={accept} onChange={(event) => upload(event, { path: section.key, role: section.role, multiple, kind })} />
                </label>
              </div>
            </section>
          );
        })}
      </div>

      {error && <p className="admin-error" role="alert">{error}</p>}
    </div>
  );
}

export function ProjectExistingMedia({ media, onChange }) {
  const assets = (media.gallery || []).map((asset, index) => ({ asset, index }));

  if (!assets.length) return null;

  return (
    <section className="admin-media-bucket admin-media-legacy admin-project-existing-media">
      <div className="admin-media-bucket-heading"><div><h3>Existing project media</h3><p>Legacy uploads are kept and shown for this subcategory.</p></div></div>
      <div className="admin-media-grid">
        {assets.map(({ asset, index }) => <MediaCard key={asset.id || asset.url} asset={asset} onChange={(updated) => onChange({ ...media, gallery: media.gallery.map((item, itemIndex) => itemIndex === index ? updated : item) })} onRemove={() => onChange({ ...media, gallery: media.gallery.filter((_, itemIndex) => itemIndex !== index) })} />)}
      </div>
    </section>
  );
}

function MediaCard({ asset, onChange, onRemove }) {
  const preview = asset.mediaType === "video" ? asset.thumbnailUrl : asset.url;
  return (
    <article className="admin-media-card">
      {preview ? <AsyncImage src={preview} alt={asset.alt || asset.label} loading="lazy" /> : <video src={asset.url} poster={asset.thumbnailUrl || undefined} controls preload="none" />}
      <div className="admin-media-fields">
        <input aria-label="Media label" value={asset.label || asset.kind || ""} onChange={(event) => onChange({ ...asset, label: event.target.value })} />
        {asset.mediaType === "video" && <input aria-label="Video short description" maxLength={180} placeholder="Short description" value={asset.description || ""} onChange={(event) => onChange({ ...asset, description: event.target.value })} />}
        <input aria-label="Image alternative text" placeholder="Alt text" value={asset.alt || ""} onChange={(event) => onChange({ ...asset, alt: event.target.value })} />
        <small>{asset.kind || asset.role} · {asset.mediaType}</small>
      </div>
      <button type="button" aria-label={`Remove ${asset.label || asset.kind || "media"}`} onClick={onRemove}><Trash2 size={16} /></button>
    </article>
  );
}
