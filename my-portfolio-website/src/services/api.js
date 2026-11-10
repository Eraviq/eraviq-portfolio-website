/**
 * ERAVIQ API Service Layer
 * 
 * Centralized data fetching abstraction layer designed for future expansion:
 * - Headless CMS integration (e.g., Strapi, Sanity, Contentful)
 * - Cloud Backend / Database (e.g., Supabase, Firebase)
 * - Future Admin Dashboard CRUD endpoints
 */

import { projects } from "../data/projectsData";
import { services } from "../data/servicesData";
import { testimonials } from "../data/testimonialsData";
import { studioConfig } from "../data/studioData";

const USE_LOCAL_DATA = true; // Toggle to false when backend API is configured
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.eraviq.com/v1";

export const apiService = {
  /**
   * Fetch all portfolio projects (with optional category filter)
   */
  async getProjects(category = "All") {
    if (USE_LOCAL_DATA) {
      if (category === "All") return projects;
      return projects.filter((p) => p.category === category);
    }
    const response = await fetch(`${API_BASE_URL}/projects?category=${encodeURIComponent(category)}`);
    if (!response.ok) throw new Error("Failed to fetch projects");
    return response.json();
  },

  /**
   * Fetch a single project case study by slug
   */
  async getProjectBySlug(slug) {
    if (USE_LOCAL_DATA) {
      const match = projects.find((p) => p.slug === slug);
      if (!match) throw new Error(`Project with slug "${slug}" not found`);
      return match;
    }
    const response = await fetch(`${API_BASE_URL}/projects/${slug}`);
    if (!response.ok) throw new Error("Failed to fetch project details");
    return response.json();
  },

  /**
   * Fetch all studio services
   */
  async getServices() {
    if (USE_LOCAL_DATA) {
      return services;
    }
    const response = await fetch(`${API_BASE_URL}/services`);
    if (!response.ok) throw new Error("Failed to fetch services");
    return response.json();
  },

  /**
   * Fetch client testimonials and ratings
   */
  async getTestimonials() {
    if (USE_LOCAL_DATA) {
      return testimonials;
    }
    const response = await fetch(`${API_BASE_URL}/testimonials`);
    if (!response.ok) throw new Error("Failed to fetch testimonials");
    return response.json();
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
