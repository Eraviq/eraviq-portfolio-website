const projectDetails = ["title", "slug", "client", "year", "timeline", "category", "subcategory", "completionDate", "description"];
const caseStudyFields = ["challenge", "solution", "deliverables"];
const designServices = ["services", "tags", "tools"];
const imageSection = (key, title, role = title, options = {}) => ({ key, title, role, multiple: true, allowVideo: false, ...options });
const singleImageSection = (key, title, role = title, options = {}) => ({ key, title, role, multiple: false, allowVideo: false, ...options });
const mockupTypes = ["Business card", "Letterhead", "Billboard", "Packaging", "T-shirt / apparel", "Book", "Device", "Signage", "Social media", "Other"];

export const PROJECT_CATEGORIES = ["Graphic Design", "Branding", "Web Development", "Video Editing", "Motion Graphics"];

const graphicSubcategories = [
  {
    value: "Brand Identity",
    sections: [
      { title: "Brand system", fields: [...designServices, "brandColors", "typography", "brandGuidelines"] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Main design", primaryRequired: true, coverLabel: "Main design",
      sections: [
        imageSection("logoVariations", "Logo variations"),
        imageSection("mockups", "Mockups", "Mockup", { kinds: mockupTypes }),
        imageSection("brandAssets", "Brand assets"),
      ],
    },
  },
  {
    value: "Book Cover Design",
    sections: [
      { title: "Book details", fields: designServices },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Main image", primaryRequired: true, coverLabel: "Main image",
      sections: [
        singleImageSection("frontCover", "Front cover"),
        singleImageSection("backCover", "Back cover"),
        singleImageSection("spine", "Spine"),
        singleImageSection("fullCover", "Full cover layout"),
        imageSection("bookMockups", "Book mockups", "Book mockup", { kinds: ["Hardcover", "Paperback", "Open book", "Other"] }),
        imageSection("detailImages", "Detail images"),
      ],
    },
  },
  {
    value: "Social Media Design",
    sections: [
      { title: "Social content", fields: [...designServices, "features"] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Main design", primaryRequired: true, coverLabel: "Main social design",
      sections: [
        imageSection("postDesigns", "Post designs"),
        imageSection("carouselSlides", "Carousel slides"),
        imageSection("storyDesigns", "Story designs"),
        imageSection("mockups", "Mockups (optional)", "Mockup", { kinds: ["Phone", "Social feed", "Other"] }),
        imageSection("supportingImages", "Supporting images"),
      ],
    },
  },
  {
    value: "Flyer / Poster Design",
    sections: [
      { title: "Design details", fields: [...designServices] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Main design", primaryRequired: true, coverLabel: "Main flyer / poster design",
      sections: [
        imageSection("mockups", "Mockup (optional)", "Mockup", { kinds: mockupTypes }),
        imageSection("detailImages", "Detail / close-up images"),
        imageSection("supportingImages", "Supporting images"),
      ],
    },
  },
  {
    value: "Packaging Design",
    sections: [
      { title: "Packaging details", fields: [...designServices, "brandColors"] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Main design", primaryRequired: true, coverLabel: "Main packaging design",
      sections: [
        imageSection("packagingMockups", "Packaging mockups", "Packaging mockup", { kinds: ["Box", "Bottle", "Pouch", "Label", "Other"] }),
        imageSection("productMockups", "Product mockups", "Product mockup", { kinds: ["Bottle", "Jar", "Box", "Bag", "Other"] }),
        imageSection("detailImages", "Detail images"),
        imageSection("supportingImages", "Supporting images"),
      ],
    },
  },
  {
    value: "Logo Design",
    sections: [
      { title: "Logo details", fields: [...designServices, "brandColors", "typography"] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Primary logo", primaryRequired: true, coverLabel: "Primary logo",
      sections: [
        imageSection("logoVariations", "Logo variations"),
        singleImageSection("iconMark", "Icon mark"),
        imageSection("colourVersions", "Colour versions"),
        imageSection("mockups", "Mockups (optional)", "Mockup", { kinds: mockupTypes }),
        imageSection("brandPresentation", "Brand presentation images"),
      ],
    },
  },
];

const webSubcategories = ["Business Website", "Portfolio Website", "Landing Page", "E-commerce", "Web Application", "Dashboard"];
const videoSubcategories = ["AI Video Advert", "Product Advert", "Trailer", "Event Video", "Social Media Reel", "YouTube Video"];
const motionSubcategories = ["Logo Animation", "Promotional Motion Design", "Explainer Animation", "Social Media Motion"];

function createWebSubcategory(value) {
  return {
    value,
    sections: [
      { title: "Development details", fields: [...designServices, "tools", "features", "liveUrl", "githubUrl"] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Main preview", primaryRequired: true, coverLabel: "Main preview / desktop screenshot",
      sections: [
        singleImageSection("screenshots.desktop", "Desktop screenshot", "Desktop screenshot"),
        singleImageSection("screenshots.tablet", "Tablet screenshot", "Tablet screenshot"),
        singleImageSection("screenshots.mobile", "Mobile screenshot", "Mobile screenshot"),
        imageSection("supportingImages", "Supporting images"),
      ],
    },
  };
}

function createVideoSubcategory(value) {
  return {
    value,
    sections: [
      { title: "Video details", fields: [...designServices, "tools", "duration"] },
      { title: "Case study", fields: caseStudyFields },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Video preview", primaryRequired: false, requireVideo: true, coverLabel: "Video thumbnail / poster",
      sections: [
        singleImageSection("video", "Video upload", "Video", { allowVideo: true }),
        imageSection("previewFrames", "Preview frames", "Preview frame"),
        imageSection("supportingImages", "Supporting images"),
      ],
    },
  };
}

function createMotionSubcategory(value) {
  return {
    value,
    sections: [
      { title: "Motion details", fields: [...designServices, "tools", "duration"] },
    ],
    media: {
      primaryKey: "cover", primaryLabel: "Motion preview", primaryRequired: false, requireVideo: true, coverLabel: "Motion thumbnail / poster",
      sections: [
        singleImageSection("video", "Motion video", "Motion video", { allowVideo: true }),
        imageSection("previewFrames", "Preview frames", "Preview frame"),
        imageSection("supportingImages", "Supporting visuals"),
      ],
    },
  };
}

const brandingAlias = { ...graphicSubcategories[0], value: "Brand Identity" };
const baseMediaSections = [
  imageSection("supportingImages", "Supporting images"),
  singleImageSection("video", "Optional video upload", "Video", { allowVideo: true }),
];
const withBaseMedia = (subcategory) => {
  const additions = subcategory.media.sections.filter((section) => !baseMediaSections.some((base) => base.key === section.key));
  return {
    ...subcategory,
    media: {
      ...subcategory.media,
      primaryKey: "cover",
      primaryLabel: "Main image",
      primaryRequired: true,
      coverLabel: "Main image",
      sections: [...baseMediaSections, ...additions],
    },
  };
};

export const PROJECT_FORM_CONFIG = {
  "Graphic Design": { commonFields: projectDetails, subcategories: graphicSubcategories.map(withBaseMedia) },
  Branding: { commonFields: projectDetails, subcategories: [withBaseMedia(brandingAlias)] },
  "Web Development": { commonFields: projectDetails, subcategories: webSubcategories.map(createWebSubcategory).map(withBaseMedia) },
  "Video Editing": { commonFields: projectDetails, subcategories: videoSubcategories.map(createVideoSubcategory).map(withBaseMedia) },
  "Motion Graphics": { commonFields: projectDetails, subcategories: motionSubcategories.map(createMotionSubcategory).map(withBaseMedia) },
};
