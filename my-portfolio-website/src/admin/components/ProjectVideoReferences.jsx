import { useLayoutEffect, useRef, useState } from "react";
import { projectService } from "../../services/api";
import AdminConfirmDialog from "./AdminConfirmDialog";

const createVideoReferenceId = () =>
  globalThis.crypto?.randomUUID?.() ||
  `video-reference-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export default function ProjectVideoReferences({ media, projectId, onChange }) {
  const mediaRef = useRef(media);
  useLayoutEffect(() => {
    mediaRef.current = media;
  }, [media]);
  const [removing, setRemoving] = useState({});
  const [error, setError] = useState("");
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const references = Array.isArray(media.videoReferences) ? media.videoReferences : [];

  const updateReferences = (nextReferences) => {
    const updated = { ...mediaRef.current, videoReferences: nextReferences };
    mediaRef.current = updated;
    onChange(updated);
  };

  const addReference = () => {
    if (references.length >= 3) return;
    const id = createVideoReferenceId();
    updateReferences([...references, { id, url: "", title: "", description: "", thumbnail: "" }]);
  };

  const removeReference = async (reference, index) => {
    const key = reference.id || reference.url || String(index);
    setRemoving((current) => ({ ...current, [key]: true }));
    setError("");
    try {
      if (projectId) await projectService.deleteVideoReference(projectId, reference);
      let didRemove = false;
      const latest = Array.isArray(mediaRef.current.videoReferences) ? mediaRef.current.videoReferences : [];
      updateReferences(latest.filter((item, itemIndex) => {
        const matches = reference.id ? item.id === reference.id : item.url === reference.url;
        if (!didRemove && (matches || (!reference.id && itemIndex === index))) {
          didRemove = true;
          return false;
        }
        return true;
      }));
    } catch (removeError) {
      setError(removeError.message || "Could not remove the video reference.");
    } finally {
      setRemoving((current) => ({ ...current, [key]: false }));
    }
  };

  const updateReference = (index, patch) => updateReferences(references.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item));

  return (
    <section className="admin-media-bucket admin-video-reference-manager">
      <div className="admin-media-bucket-heading">
        <div><h3>Video References</h3><p>Add up to 3 YouTube or external video links to the project preview.</p></div>
        <button className="admin-secondary" type="button" onClick={addReference} disabled={references.length >= 3}>Add video reference</button>
      </div>
      {references.length > 0 && <div className="admin-video-reference-list">
        {references.map((reference, index) => {
          const key = reference.id || reference.url || String(index);
          return <article className="admin-video-reference-row" key={key}>
            <div className="admin-video-reference-fields">
              <label>Video URL<input type="url" required value={reference.url || ""} placeholder="https://www.youtube.com/watch?v=…" onChange={(event) => updateReference(index, { url: event.target.value })} /></label>
              <label>Title <span>(optional)</span><input type="text" maxLength={100} value={reference.title || ""} placeholder="YouTube reference" onChange={(event) => updateReference(index, { title: event.target.value })} /></label>
              <label>Short description<input type="text" maxLength={180} value={reference.description || ""} placeholder="Reference used during the creative process." onChange={(event) => updateReference(index, { description: event.target.value })} /></label>
              <label className="admin-video-reference-poster">Poster image URL <span>(optional)</span><input type="url" value={reference.thumbnail || ""} placeholder="https://…" onChange={(event) => updateReference(index, { thumbnail: event.target.value })} /></label>
            </div>
            <button className="admin-danger" type="button" disabled={removing[key]} onClick={() => setPendingRemoval({ reference, index, key })}>{removing[key] ? "Removing…" : "Remove"}</button>
          </article>;
        })}
      </div>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      {pendingRemoval && <AdminConfirmDialog
        title={`Delete “${pendingRemoval.reference.title || "this video reference"}”?`}
        description="This video reference will be removed from the project and its saved record."
        confirmLabel="Delete video"
        busy={Boolean(removing[pendingRemoval.key])}
        onCancel={() => setPendingRemoval(null)}
        onConfirm={async () => {
          await removeReference(pendingRemoval.reference, pendingRemoval.index);
          setPendingRemoval(null);
        }}
      />}
    </section>
  );
}
