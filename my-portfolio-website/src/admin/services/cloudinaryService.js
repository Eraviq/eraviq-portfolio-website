const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export async function uploadMedia(file, role, onProgress = () => {}) {
  if (!cloudName || !uploadPreset) throw new Error("Cloudinary upload settings are not configured.");
  const isVideo = file.type.startsWith("video/");
  const allowed = isVideo ? ["video/mp4", "video/webm", "video/quicktime"] : ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowed.includes(file.type)) throw new Error("Choose a JPG, PNG, WebP, GIF, MP4, WebM, or MOV file.");
  if (file.size > 100 * 1024 * 1024) throw new Error("Media files must be smaller than 100 MB.");

  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", uploadPreset);
  body.append("folder", "eraviq/projects");
  body.append("context", `role=${role}`);
  onProgress("uploading");
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${isVideo ? "video" : "image"}/upload`, { method: "POST", body });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || "Cloudinary upload failed.");
  return {
    id: result.asset_id,
    role,
    mediaType: isVideo ? "video" : "image",
    url: result.secure_url,
    publicId: result.public_id,
    thumbnailUrl: isVideo ? result.secure_url.replace(/\.[^/.]+$/, ".jpg") : null,
    alt: "",
    label: file.name.replace(/\.[^.]+$/, ""),
    width: result.width || null,
    height: result.height || null,
    format: result.format || null,
    bytes: result.bytes || file.size,
    sortOrder: Date.now(),
  };
}
