import { projects as legacyProjects } from "../migration/legacyProjects";
import { uploadMedia } from "./cloudinaryService";
import { projectService } from "../../services/api";

const list = (value) => {
  const values = Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [];
  return [...new Set(values.map((item) => String(item).trim()).filter(Boolean))];
};

const imageUploads = new Map();

async function uploadLegacyImage(source, slug, label, role, sortOrder) {
  let uploaded = imageUploads.get(source);
  if (!uploaded) {
    const response = await fetch(source);
    if (!response.ok) throw new Error(`Could not read the existing image for ${slug}.`);
    const blob = await response.blob();
    const extension = new URL(source, window.location.href).pathname.split(".").pop()?.toLowerCase() || "png";
    const mimeType = blob.type || (extension === "jpg" || extension === "jpeg" ? "image/jpeg" : "image/png");
    const file = new File([blob], `${slug}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${extension}`, { type: mimeType });
    uploaded = await uploadMedia(file, role);
    imageUploads.set(source, uploaded);
  }
  return { ...uploaded, role, label, alt: `${slug.replaceAll("-", " ")} ${label.toLowerCase()}`, sortOrder };
}

function getGallerySources(project, coverSource) {
  const sources = (project.gallery || project.showcaseImages?.map((item) => item.image) || [])
    .map((item) => typeof item === "string" ? item : item?.image)
    .filter((source) => source && source !== coverSource);
  return [...new Set(sources)];
}

export async function migrateLegacyProjects(uid, onProgress = () => {}) {
  const summary = { total: legacyProjects.length, migrated: 0, skipped: 0, failed: [] };

  for (const [index, legacy] of legacyProjects.entries()) {
    onProgress({ current: index + 1, total: legacyProjects.length, title: legacy.title });
    try {
      if (await projectService.slugExists(legacy.slug)) {
        summary.skipped += 1;
        continue;
      }

      const coverSource = legacy.image || legacy.mainImage;
      if (!coverSource) throw new Error("The legacy project has no cover image.");
      const cover = await uploadLegacyImage(coverSource, legacy.slug, "Main artwork", "Main artwork / preview", 0);
      const gallerySources = getGallerySources(legacy, coverSource);
      const gallery = await Promise.all(gallerySources.map((source, galleryIndex) =>
        uploadLegacyImage(source, legacy.slug, `Supporting view ${galleryIndex + 1}`, "Mockup or detail", galleryIndex + 1),
      ));
      const category = legacy.category === "Brand Identity" ? "Branding" : legacy.category;

      await projectService.saveProject({
        title: legacy.title,
        slug: legacy.slug,
        category,
        description: legacy.description || "",
        client: legacy.client || "",
        year: Number(legacy.year) || new Date().getFullYear(),
        services: list(legacy.services?.length ? legacy.services : [category]),
        tags: list(legacy.tags),
        tools: list(legacy.technologies || legacy.tools),
        featured: Boolean(legacy.featured),
        status: "published",
        sortOrder: Number(legacy.id) || index + 1,
        media: { cover, main: cover, gallery },
        links: {
          liveUrl: legacy.liveDemo || "",
          githubUrl: legacy.github || "",
          externalUrl: legacy.externalWebsite || "",
        },
        caseStudy: {
          challenge: legacy.challenge || "",
          solution: legacy.solution || "",
          deliverables: list(legacy.deliverables),
          timeline: legacy.timeline || "",
        },
      }, null, uid);
      summary.migrated += 1;
    } catch (error) {
      summary.failed.push({ title: legacy.title, message: error.message || "Migration failed." });
    }
  }

  return summary;
}
