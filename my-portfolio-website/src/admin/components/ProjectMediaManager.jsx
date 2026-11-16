import { useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { uploadMedia } from "../services/cloudinaryService";

const ROLES = ["Main artwork / preview", "Mockup or detail", "Desktop screenshot", "Tablet screenshot", "Mobile screenshot", "Thumbnail", "Preview frame", "Supporting image"];
export default function ProjectMediaManager({ media, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [role, setRole] = useState("Mockup or detail");
  const upload = async (event, role) => {
    const file = event.target.files?.[0]; event.target.value = ""; if (!file) return;
    setBusy(true); setError("");
    try {
      const asset = await uploadMedia(file, role);
      if (role === "Main artwork / preview") onChange({ ...media, cover: asset, main: asset });
      else onChange({ ...media, gallery: [...(media.gallery || []), asset] });
    } catch (uploadError) { setError(uploadError.message); }
    finally { setBusy(false); }
  };
  const cover = media.cover;
  return <section className="admin-form-section"><div className="admin-section-heading"><div><h2>Media</h2><p>Files upload to Cloudinary; only URLs and metadata are saved in Firestore.</p></div></div>
    <div className="admin-media-grid">
      {cover && <MediaCard asset={cover} onChange={(updated) => onChange({ ...media, cover: updated, main: updated })} onRemove={() => onChange({ ...media, cover: null, main: null })}/>}
      {(media.gallery || []).map((asset, index) => <MediaCard key={asset.id || asset.url} asset={asset} onChange={(updated) => onChange({ ...media, gallery: media.gallery.map((item, i) => i === index ? updated : item) })} onRemove={() => onChange({ ...media, gallery: media.gallery.filter((_, i) => i !== index) })}/>)}
      <div className="admin-upload-tile"><Upload size={22}/><strong>{busy ? "Uploading…" : "Add project media"}</strong><small>Images or video, max 100 MB</small><select aria-label="Media role" value={role} onChange={(event) => setRole(event.target.value)}>{ROLES.filter((item) => item !== "Main artwork / preview").map((item) => <option key={item}>{item}</option>)}</select><label className="admin-file-picker">Choose file<input disabled={busy} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime" onChange={(event) => upload(event, role)}/></label></div>
    </div>
    <label className="admin-cover-upload"><span>{cover ? "Replace main artwork / preview" : "Add main artwork or video preview"} <small>{cover ? "A replacement uploads as a new Cloudinary asset." : "(required for publishing)"}</small></span><input disabled={busy} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime" onChange={(event) => upload(event, "Main artwork / preview")}/></label>
    {error && <p className="admin-error" role="alert">{error}</p>}
  </section>;
}

function MediaCard({ asset, onChange, onRemove }) {
  const preview = asset.mediaType === "video" ? asset.thumbnailUrl : asset.url;
  return <article className="admin-media-card">{preview ? <img src={preview} alt={asset.alt || asset.label}/> : <video src={asset.url} controls/>}<div className="admin-media-fields"><input aria-label="Media label" value={asset.label || ""} onChange={(event) => onChange({ ...asset, label: event.target.value })}/><input aria-label="Image alternative text" placeholder="Alt text" value={asset.alt || ""} onChange={(event) => onChange({ ...asset, alt: event.target.value })}/><small>{asset.role} · {asset.mediaType}</small></div><button type="button" aria-label={`Remove ${asset.label}`} onClick={onRemove}><Trash2 size={16}/></button></article>;
}
