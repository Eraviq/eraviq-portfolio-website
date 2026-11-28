/**
 * ERAVIQ API Service Layer
 * 
 * Centralized data fetching abstraction layer designed for future expansion:
 * - Headless CMS integration (e.g., Strapi, Sanity, Contentful)
 * - Cloud Backend / Database (e.g., Supabase, Firebase)
 * - Future Admin Dashboard CRUD endpoints
 */

import { services } from "../data/servicesData";
import { testimonials } from "../data/testimonialsData";
import { studioConfig } from "../data/studioData";

const COLLECTION = "projects";
const getConfiguredDatabase = async () => {
  const { db, isFirebaseConfigured } = await import("../firebase/firebase");
  if (!isFirebaseConfigured || !db) throw new Error("Firebase is not configured for project data.");
  return db;
};
const normalizeCategory = (category) => category === "Brand Identity" ? "Branding" : category;
const normalizeAdminStatus = (status) => String(status || "draft").toLowerCase() === "published" ? "published" : "draft";
const normalizeList = (value) => {
  const values = Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [];
  return [...new Set(values.map((item) => String(item).trim()).filter(Boolean))];
};
const isMediaAsset = (value) => value && typeof value === "object" && typeof value.url === "string";
const collectMediaAssets = (value, role = "Supporting image", result = []) => {
  if (Array.isArray(value)) {
    value.forEach((item) => collectMediaAssets(item, role, result));
  } else if (isMediaAsset(value)) {
    result.push({ ...value, role: value.role || role });
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => collectMediaAssets(item, key, result));
  }
  return result;
};
const fromFirestore = (snapshot) => {
  const data = snapshot.data();
  const media = data.media || {};
  const category = normalizeCategory(data.service || data.category);
  const legacyGallery = Array.isArray(media.gallery) ? media.gallery : [];
  const isVideoProject = category === "Video Editing" || category === "Motion Graphics";
  const videoAsset = media.video;
  const main = (isVideoProject && isMediaAsset(videoAsset) ? videoAsset : null)
    || media.main || media.frontCover || media.cover;
  const videoUrl = data.links?.videoUrl;
  const posterAsset = media.thumbnail || media.cover || media.frontCover;
  const mainPoster = main?.thumbnailUrl || (main?.mediaType === "image" ? main.url : undefined);
  const displayImage = media.thumbnail?.url || (posterAsset?.mediaType === "video" ? posterAsset.thumbnailUrl : posterAsset?.url) || mainPoster || "";
  const cardCoverImage = (media.main?.mediaType === "image" ? media.main.url : "")
    || media.cover?.url
    || media.frontCover?.url
    || (main?.mediaType === "video" ? mainPoster : main?.url)
    || displayImage;
  const structuredAssets = collectMediaAssets(Object.fromEntries(
    Object.entries(media).filter(([key]) => !["main", "cover", "thumbnail", "gallery", "videoReferences"].includes(key)),
  ));
  const seenUrls = new Set([main?.url, media.main?.url, media.cover?.url, media.frontCover?.url].filter(Boolean));
  const gallery = [...legacyGallery, ...structuredAssets].filter((asset) => {
    if (!asset?.url || seenUrls.has(asset.url)) return false;
    seenUrls.add(asset.url);
    return true;
  });
  return {
    ...data,
    id: snapshot.id,
    featured: data.featured === true || data.featured === "true" || data.featured === 1,
    service: category,
    category,
    subcategory: data.subcategory || "",
    image: displayImage,
    coverImage: cardCoverImage,
    thumbnailImage: media.thumbnail?.url || "",
    animatedCover: data.animatedCover === true,
    mainImage: main?.mediaType === "video" ? mainPoster || "" : main?.url || media.cover?.url || media.frontCover?.url || "",
    mainMediaType: videoUrl || main?.mediaType === "video" ? "video" : main?.mediaType || "image",
    mainVideo: videoUrl || (main?.mediaType === "video" ? main.url : undefined),
    mainPoster,
    showcaseImages: gallery.map((asset) => ({
      ...asset,
      type: asset.kind || asset.role || "Supporting image",
      label: asset.label || asset.kind || asset.role || "Supporting image",
      image: asset.mediaType === "image" ? asset.url : undefined,
      video: asset.mediaType === "video" ? asset.url : undefined,
      poster: asset.thumbnailUrl || undefined,
      src: asset.url,
    })),
    gallery: gallery.map((asset) => asset.url),
    timeline: data.caseStudy?.timeline || "",
    tags: normalizeList(data.tags),
    challenge: data.caseStudy?.challenge || "",
    solution: data.caseStudy?.solution || "",
    deliverables: data.caseStudy?.deliverables || [],
    features: normalizeList(data.features),
    brandColors: normalizeList(data.brandColors),
    typography: normalizeList(data.typography),
    duration: data.duration || "",
    technologies: normalizeList(data.tools),
    liveDemo: data.links?.liveUrl || null,
    github: data.links?.githubUrl || null,
    externalWebsite: data.links?.externalUrl || null,
  };
};

const fetchPublishedProjects = async () => {
  try {
    const [{ collection, getDocs, query, where }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const result = await getDocs(query(collection(db, COLLECTION), where("status", "==", "published")));
    const projects = result.docs
      .map(fromFirestore)
      .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));

    if (import.meta.env.DEV) {
      console.info("[ERAVIQ] Published projects fetched from Firestore:", projects);
      console.info(`[ERAVIQ] Published projects returned: ${projects.length}`);
    }
    return projects;
  } catch (error) {
    if (import.meta.env.DEV) console.error("[ERAVIQ] Firestore published-project query failed:", error);
    throw error;
  }
};

export const projectService = {
  async getProjects(category = "All") {
    const projects = await fetchPublishedProjects();
    return category === "All" ? projects : projects.filter((project) => project.category === normalizeCategory(category));
  },
  async getProjectBySlug(slug) {
    const project = (await fetchPublishedProjects()).find((item) => item.slug === slug);
    if (!project) throw new Error(`Project with slug "${slug}" not found`);
    return project;
  },
  async listAdminProjects() {
    const [{ collection, getDocs, orderBy, query }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const result = await getDocs(query(collection(db, COLLECTION), orderBy("updatedAt", "desc")));
    return result.docs.map((snapshot) => ({ ...fromFirestore(snapshot), status: normalizeAdminStatus(snapshot.data().status) }));
  },
  async getAdminProject(id) {
    const [{ doc, getDoc }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const result = await getDoc(doc(db, COLLECTION, id));
    if (!result.exists()) throw new Error("Project not found");
    return {
      ...result.data(),
      id: result.id,
      category: normalizeCategory(result.data().service || result.data().category),
      service: normalizeCategory(result.data().service || result.data().category),
      status: normalizeAdminStatus(result.data().status),
      services: normalizeList(result.data().services),
      tags: normalizeList(result.data().tags),
      tools: normalizeList(result.data().tools),
    };
  },
  async slugExists(slug, excludeId) {
    const [{ collection, getDocs, query, where }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const result = await getDocs(query(collection(db, COLLECTION), where("slug", "==", slug)));
    return result.docs.some((snapshot) => snapshot.id !== excludeId);
  },
  async saveProject(project, id, uid) {
    const [{ addDoc, collection, doc, serverTimestamp, updateDoc }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const fields = { ...project };
    delete fields.id;
    delete fields.createdAt;
    delete fields.updatedAt;
    const now = serverTimestamp();
    const payload = {
      ...fields,
      category: normalizeCategory(fields.service || fields.category),
      service: normalizeCategory(fields.service || fields.category),
      subcategory: String(fields.subcategory || "").trim(),
      status: normalizeAdminStatus(fields.status),
      services: normalizeList(fields.services),
      tags: normalizeList(fields.tags),
      tools: normalizeList(fields.tools),
      slug: fields.slug.trim(),
      title: fields.title.trim(),
      updatedAt: now,
      updatedBy: uid,
      ...(id ? {} : { createdAt: now, createdBy: uid }),
    };
    if (id) await updateDoc(doc(db, COLLECTION, id), payload);
    else await addDoc(collection(db, COLLECTION), payload);
  },
  async deleteVideoReference(projectId, reference) {
    const [{ doc, runTransaction }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const projectRef = doc(db, COLLECTION, projectId);
    const identity = reference?.id ? (item) => item?.id === reference.id : (item) => item?.url === reference?.url;
    return runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(projectRef);
      if (!snapshot.exists()) throw new Error("Project could not be found.");
      const media = snapshot.data().media || {};
      const references = Array.isArray(media.videoReferences) ? media.videoReferences : [];
      let removed = false;
      const nextReferences = references.filter((item) => {
        if (!removed && identity(item)) { removed = true; return false; }
        return true;
      });
      if (removed) transaction.update(projectRef, { "media.videoReferences": nextReferences });
      return removed;
    });
  },
  async deleteProject(id) {
    const [{ deleteDoc, doc }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    await deleteDoc(doc(db, COLLECTION, id));
  },
};

export const apiService = {
  /**
   * Fetch all portfolio projects (with optional category filter)
   */
  async getProjects(category = "All") {
    return projectService.getProjects(category);
  },

  /**
   * Fetch a single project case study by slug
   */
  async getProjectBySlug(slug) {
    return projectService.getProjectBySlug(slug);
  },

  /**
   * Fetch all studio services
   */
  async getServices() {
    return services;
  },

  /**
   * Fetch client testimonials and ratings
   */
  async getTestimonials() {
    return testimonials;
  },

  /**
   * Submit project inquiry
   */
  async submitInquiry(inquiryData) {
    const payload = new FormData();
    payload.append("access_key", studioConfig.web3FormsKey);
    Object.entries(inquiryData).forEach(([key, value]) => {
      payload.append(key, value);
    });

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: payload,
    });
    return response.json();
  },
};

export default apiService;
