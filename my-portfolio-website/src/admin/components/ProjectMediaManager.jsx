import { useLayoutEffect, useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { uploadMedia } from "../services/cloudinaryService";
import { readPath, writePath } from "../utils/objectPath";
import AsyncImage from "../../components/ui/AsyncImage";
import AdminConfirmDialog from "./AdminConfirmDialog";

const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif";

export default function ProjectMediaManager({ media, category, subcategory, mediaConfig, onChange }) {
  const [uploading, setUploading] = useState({});
  const [error, setError] = useState("");
  const [kindSelections, setKindSelections] = useState({});
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const mediaRef = useRef(media);
  useLayoutEffect(() => {
    mediaRef.current = media;
  }, [media]);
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

  const requestRemoval = (details) => setPendingRemoval(details);
  const confirmRemoval = () => {
    if (pendingRemoval?.type === "media") {
      removeAt(pendingRemoval.path, pendingRemoval.index, pendingRemoval.multiple);
    } else if (pendingRemoval?.type === "thumbnail") {
      onChange({ ...mediaRef.current, thumbnail: null });
    }
    setPendingRemoval(null);
  };

  const updateAt = (path, index, multiple, updatedAsset) => {
    const current = readPath(media, path);
    const next = multiple ? current.map((item, itemIndex) => itemIndex === index ? updatedAsset : item) : updatedAsset;
    const updated = writePath(mediaRef.current, path, next);
    mediaRef.current = updated;
    onChange(updated);
  };

  const primaryAccept = mediaConfig.allowPrimaryVideo ? `${IMAGE_TYPES},video/mp4,video/webm,video/quicktime` : IMAGE_TYPES;

  return (
    <div className="admin-project-media">
      <section className="admin-form-section admin-media-base-card">
        <h2>Add Project Media</h2>
        <p className="admin-help">{category} · {subcategory}. Upload fields are tailored to this subcategory; other media is retained if you switch.</p>
        <div className="admin-media-primary-grid">
          {primary && <MediaCard asset={primary} onChange={(updated) => updateAt(mediaConfig.primaryKey, 0, false, updated)} onRemove={() => requestRemoval({ type: "media", path: mediaConfig.primaryKey, index: 0, multiple: false, asset: primary })} />}
          {thumbnail && <MediaCard asset={thumbnail} onChange={(updated) => onChange({ ...media, thumbnail: updated })} onRemove={() => requestRemoval({ type: "thumbnail", asset: thumbnail })} />}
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
                {assets.map((asset, index) => <MediaCard key={asset.id || asset.url || `${section.key}-${index}`} asset={asset} onChange={(updated) => updateAt(section.key, index, multiple, updated)} onRemove={() => requestRemoval({ type: "media", path: section.key, index, multiple, asset })} />)}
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
      {pendingRemoval && <AdminConfirmDialog
        title={`Delete ${pendingRemoval.asset.label || pendingRemoval.asset.kind || (pendingRemoval.type === "thumbnail" ? "this thumbnail" : pendingRemoval.asset.mediaType === "video" ? "this video" : "this image")}?`}
        description={`This ${pendingRemoval.type === "thumbnail" ? "thumbnail" : pendingRemoval.asset.mediaType === "video" ? "video" : "image"} will be removed from this project’s media.`}
        confirmLabel="Delete"
        onCancel={() => setPendingRemoval(null)}
        onConfirm={confirmRemoval}
      />}
    </div>
  );
}

export function ProjectExistingMedia({ media, onChange }) {
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const assets = (media.gallery || []).map((asset, index) => ({ asset, index }));

  if (!assets.length) return null;

  return (
    <section className="admin-media-bucket admin-media-legacy admin-project-existing-media">
      <div className="admin-media-bucket-heading"><div><h3>Existing project media</h3><p>Legacy uploads are kept and shown for this subcategory.</p></div></div>
      <div className="admin-media-grid">
        {assets.map(({ asset, index }) => <MediaCard key={asset.id || asset.url} asset={asset} onChange={(updated) => onChange({ ...media, gallery: media.gallery.map((item, itemIndex) => itemIndex === index ? updated : item) })} onRemove={() => setPendingRemoval({ asset, index })} />)}
      </div>
      {pendingRemoval && <AdminConfirmDialog
        title={`Delete ${pendingRemoval.asset.label || pendingRemoval.asset.kind || "this gallery image"}?`}
        description="This image will be removed from the project’s existing media gallery."
        confirmLabel="Delete image"
        onCancel={() => setPendingRemoval(null)}
        onConfirm={() => {
          onChange({ ...media, gallery: media.gallery.filter((_, itemIndex) => itemIndex !== pendingRemoval.index) });
          setPendingRemoval(null);
        }}
      />}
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
