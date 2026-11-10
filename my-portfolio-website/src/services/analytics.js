/**
 * ERAVIQ Telemetry & Analytics Abstraction
 * 
 * Supports easy integration with Google Analytics 4, Plausible, PostHog, or custom event sinks.
 */

export const analytics = {
  pageView(path) {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "page_view", { page_path: path });
    }
  },

  trackEvent(eventName, properties = {}) {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", eventName, properties);
    }
    // Development logger
    if (import.meta.env.DEV) {
      // Clean silent development instrumentation
    }
  },

  trackProjectView(projectSlug, projectTitle) {
    this.trackEvent("view_case_study", {
      project_slug: projectSlug,
      project_title: projectTitle,
    });
  },

  trackInquirySubmission(serviceName) {
    this.trackEvent("submit_project_inquiry", {
      service: serviceName,
    });
  },

  trackWhatsAppClick(source) {
    this.trackEvent("click_whatsapp", {
      source,
    });
  },
};

export default analytics;
