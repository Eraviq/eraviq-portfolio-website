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
const fromFirestore = (snapshot) => {
  const data = snapshot.data();
  const media = data.media || {};
  const gallery = media.gallery || [];
  const main = media.main || media.cover;
  return {
    ...data,
    id: snapshot.id,
    category: normalizeCategory(data.category),
    image: media.cover?.url || main?.url || "",
    mainImage: main?.url || media.cover?.url || "",
    mainMediaType: main?.mediaType || "image",
    mainVideo: main?.mediaType === "video" ? main.url : undefined,
    mainPoster: main?.thumbnailUrl || undefined,
    showcaseImages: gallery.map((asset) => ({
      ...asset,
      image: asset.mediaType === "image" ? asset.url : undefined,
      video: asset.mediaType === "video" ? asset.url : undefined,
      poster: asset.thumbnailUrl || undefined,
      src: asset.url,
    })),
    gallery: gallery.map((asset) => asset.url),
    timeline: data.caseStudy?.timeline || "",
    challenge: data.caseStudy?.challenge || "",
    solution: data.caseStudy?.solution || "",
    deliverables: data.caseStudy?.deliverables || [],
    technologies: data.tools || [],
    liveDemo: data.links?.liveUrl || null,
    github: data.links?.githubUrl || null,
    externalWebsite: data.links?.externalUrl || null,
  };
};

export const projectService = {
  async getProjects(category = "All") {
    const [{ collection, getDocs, orderBy, query, where }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const constraints = [where("status", "==", "published"), orderBy("sortOrder", "asc")];
    if (category !== "All") constraints.unshift(where("category", "==", category));
    const result = await getDocs(query(collection(db, COLLECTION), ...constraints));
    return result.docs.map(fromFirestore);
  },
  async getProjectBySlug(slug) {
    const [{ collection, getDocs, query, where }, db] = await Promise.all([import("firebase/firestore"), getConfiguredDatabase()]);
    const result = await getDocs(query(collection(db, COLLECTION), where("slug", "==", slug), where("status", "==", "published")));
    if (result.empty) throw new Error(`Project with slug "${slug}" not found`);
    return fromFirestore(result.docs[0]);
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
    return { ...result.data(), id: result.id, category: normalizeCategory(result.data().category), status: normalizeAdminStatus(result.data().status) };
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
      category: normalizeCategory(fields.category),
      status: normalizeAdminStatus(fields.status),
      slug: fields.slug.trim(),
      title: fields.title.trim(),
      updatedAt: now,
      updatedBy: uid,
      ...(id ? {} : { createdAt: now, createdBy: uid }),
    };
    if (id) await updateDoc(doc(db, COLLECTION, id), payload);
    else await addDoc(collection(db, COLLECTION), payload);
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
