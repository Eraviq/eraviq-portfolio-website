import { useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { uploadMedia } from "../services/cloudinaryService";

const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif";

export default function ProjectMediaManager({ media, category, mediaConfig, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [selectedRole, setSelectedRole] = useState(mediaConfig.roles[0]);
  const role = mediaConfig.roles.includes(selectedRole) ? selectedRole : mediaConfig.roles[0];
  const acceptedTypes = mediaConfig.allowVideo ? `${IMAGE_TYPES},video/mp4,video/webm,video/quicktime` : IMAGE_TYPES;

  const upload = async (event, assetRole, destination = "gallery") => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const asset = await uploadMedia(file, assetRole);
      if (destination === "cover") onChange({ ...media, cover: asset, main: asset });
      else if (destination === "thumbnail") onChange({ ...media, thumbnail: asset });
      else onChange({ ...media, gallery: [...(media.gallery || []), asset] });
    } catch (uploadError) {
      setError(uploadError.message || "Media upload failed.");
    } finally {
      setBusy(false);
    }
  };

  const visibleGallery = (media.gallery || [])
    .map((asset, index) => ({ asset, index }))
    .filter(({ asset }) => !asset.role || mediaConfig.roles.includes(asset.role));
  const cover = media.cover;
  const thumbnail = media.thumbnail;

  return (
    <section className="admin-project-media">
      <p className="admin-help">Upload files for {category}. Existing media for other categories is kept when you switch types.</p>
      <div className="admin-media-grid">
        {cover && <MediaCard asset={cover} onChange={(updated) => onChange({ ...media, cover: updated, main: updated })} onRemove={() => onChange({ ...media, cover: null, main: null })} />}
        {thumbnail && <MediaCard asset={thumbnail} onChange={(updated) => onChange({ ...media, thumbnail: updated })} onRemove={() => onChange({ ...media, thumbnail: null })} />}
        {visibleGallery.map(({ asset, index }) => (
          <MediaCard
            key={asset.id || asset.url}
            asset={asset}
            onChange={(updated) => onChange({ ...media, gallery: media.gallery.map((item, itemIndex) => itemIndex === index ? updated : item) })}
            onRemove={() => onChange({ ...media, gallery: media.gallery.filter((_, itemIndex) => itemIndex !== index) })}
          />
        ))}
        <div className="admin-upload-tile">
          <Upload size={22} aria-hidden="true" />
          <strong>{busy ? "Uploading…" : "Add media"}</strong>
          <small>{mediaConfig.allowVideo ? "Images or video, max 100 MB" : "Images, max 100 MB"}</small>
          <select aria-label="Media role" value={role} onChange={(event) => setSelectedRole(event.target.value)}>
            {mediaConfig.roles.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <label className="admin-file-picker">Choose file<input disabled={busy} type="file" accept={acceptedTypes} onChange={(event) => upload(event, role)} /></label>
        </div>
      </div>
      <div className="admin-media-upload-row">
        <label className="admin-cover-upload">
          <span>{cover ? `Replace ${mediaConfig.coverLabel.toLowerCase()}` : `Add ${mediaConfig.coverLabel.toLowerCase()}`} <small>{cover ? "A replacement uploads as a new Cloudinary asset." : "Required before publishing unless a visible video URL is provided."}</small></span>
          <input disabled={busy} type="file" accept={acceptedTypes} onChange={(event) => upload(event, "Main artwork / preview", "cover")} />
        </label>
        <label className="admin-cover-upload">
          <span>{thumbnail ? "Replace thumbnail" : "Add thumbnail"} <small>Optional image used as the project card preview.</small></span>
          <input disabled={busy} type="file" accept={IMAGE_TYPES} onChange={(event) => upload(event, "Thumbnail", "thumbnail")} />
        </label>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
    </section>
  );
}

function MediaCard({ asset, onChange, onRemove }) {
  const preview = asset.mediaType === "video" ? asset.thumbnailUrl : asset.url;
  return (
    <article className="admin-media-card">
      {preview ? <img src={preview} alt={asset.alt || asset.label} loading="lazy" /> : <video src={asset.url} controls preload="metadata" />}
      <div className="admin-media-fields">
        <input aria-label="Media label" value={asset.label || ""} onChange={(event) => onChange({ ...asset, label: event.target.value })} />
        <input aria-label="Image alternative text" placeholder="Alt text" value={asset.alt || ""} onChange={(event) => onChange({ ...asset, alt: event.target.value })} />
        <small>{asset.role} · {asset.mediaType}</small>
      </div>
      <button type="button" aria-label={`Remove ${asset.label || "media"}`} onClick={onRemove}><Trash2 size={16} /></button>
    </article>
  );
}
