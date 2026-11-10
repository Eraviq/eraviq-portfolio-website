/**
 * ERAVIQ Expansion Configuration & Roadmap
 * 
 * Defines feature flags and architecture readiness for:
 * - Admin Dashboard & CMS Management
 * - Authentication (Firebase / Supabase / Auth0)
 * - Dynamic Analytics
 * - Blog & Client Portal
 */

export const expansionConfig = {
  version: "2.0.0",
  features: {
    adminDashboard: {
      enabled: false,
      route: "/admin",
      authProvider: "Supabase / Firebase Auth ready",
      description: "Secure dashboard for managing case studies, testimonials, and leads.",
    },
    headlessCms: {
      enabled: false,
      recommendedAdapters: ["Strapi", "Sanity.io", "Contentful"],
      description: "Decoupled content repository for non-developer updates.",
    },
    blog: {
      enabled: false,
      route: "/journal",
      description: "Studio thought leadership articles and industry perspectives.",
    },
    clientPortal: {
      enabled: false,
      route: "/portal",
      description: "Secure client proofing, project timelines, and deliverable downloads.",
    },
    analytics: {
      enabled: true,
      provider: "GA4 / Web Vitals",
      measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || null,
    },
  },
};

export default expansionConfig;
