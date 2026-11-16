const projectDetails = ["title", "slug", "category", "client", "completionDate", "description"];
const sharedContent = ["services", "tags"];
const caseStudyFields = ["challenge", "solution", "deliverables"];

const designMedia = {
  coverLabel: "Main artwork",
  roles: ["Mockup or detail", "Supporting image"],
  allowVideo: false,
};

export const PROJECT_CATEGORIES = ["Graphic Design", "Branding", "Web Development", "Video Editing", "Motion Graphics"];

const designConfig = {
  toolsLabel: "Design tools",
  media: designMedia,
  sections: [
    { title: "Project details", fields: projectDetails },
    { title: "Design details", fields: [...sharedContent, "tools", "brandColors", "typography"] },
    { title: "Case study", fields: caseStudyFields },
    { title: "Media & assets", media: true },
  ],
};

export const PROJECT_FORM_CONFIG = {
  "Graphic Design": designConfig,
  Branding: designConfig,
  "Web Development": {
    toolsLabel: "Technologies",
    media: {
      coverLabel: "Desktop screenshot / primary preview",
      roles: ["Desktop screenshot", "Tablet screenshot", "Mobile screenshot", "Supporting image"],
      allowVideo: false,
    },
    sections: [
      { title: "Project details", fields: projectDetails },
      { title: "Development details", fields: [...sharedContent, "tools", "features", "liveUrl", "githubUrl"] },
      { title: "Case study", fields: caseStudyFields },
      { title: "Media & screenshots", media: true },
    ],
  },
  "Video Editing": {
    toolsLabel: "Editing software",
    media: {
      coverLabel: "Video upload / primary preview",
      roles: ["Video upload", "Preview frame", "Supporting image"],
      allowVideo: true,
    },
    sections: [
      { title: "Project details", fields: projectDetails },
      { title: "Video details", fields: [...sharedContent, "tools", "features", "duration", "videoUrl"] },
      { title: "Case study", fields: caseStudyFields },
      { title: "Media & previews", media: true },
    ],
  },
  "Motion Graphics": {
    toolsLabel: "Software used",
    media: {
      coverLabel: "Motion video / primary preview",
      roles: ["Motion video", "Preview frame", "Supporting image"],
      allowVideo: true,
    },
    sections: [
      { title: "Project details", fields: projectDetails },
      { title: "Motion details", fields: [...sharedContent, "tools", "duration"] },
      { title: "Media & previews", media: true },
    ],
  },
};
