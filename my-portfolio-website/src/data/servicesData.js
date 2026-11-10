import { Palette, Layers, Code, Film, Sparkles } from "lucide-react";

export const services = [
  {
    id: "brand-identity",
    icon: Palette,
    title: "Brand Identity",
    tagline: "Unforgettable, iconic brand systems that command attention.",
    description:
      "We build complete corporate and product identity ecosystems that differentiate your brand in crowded markets and resonate deeply with your audience.",
    deliverables: [
      "Bespoke Primary & Secondary Logo Suites",
      "Comprehensive Brand Style Guide & Rules",
      "Typography Hierarchy & Color Science",
      "Stationery, Business Cards & Print Assets",
      "Digital Brand Guidelines & Asset Packs",
    ],
    popular: false,
    process: [
      "Discovery & Competitor Analysis",
      "Concept Development & Visual Direction",
      "Refinement & Feedback Loops",
      "Asset Production & Final Master Handoff",
    ],
  },
  {
    id: "graphic-design",
    icon: Layers,
    title: "Graphic Design",
    tagline: "High-impact visual communication for print and digital.",
    description:
      "From retail packaging and marketing collateral to digital banners and editorial publications, we design visuals that capture eyes and drive conversions.",
    deliverables: [
      "Product Packaging & Label Design",
      "Event Posters, Flyers & Banners",
      "Editorial Catalogs, Menus & Magazines",
      "Social Media Campaign Design Systems",
      "Vector Illustrations & Custom Graphics",
    ],
    popular: true,
    process: [
      "Creative Brief & Visual Strategy",
      "Layout & Typographic Composition",
      "Pre-press Print Preparation & Proofing",
      "Multi-format Digital File Delivery",
    ],
  },
  {
    id: "web-development",
    icon: Code,
    title: "Web Development",
    tagline: "Bespoke, high-performance web experiences built for scale.",
    description:
      "We design and engineer bespoke web platforms and creative studio sites using modern React architectures, fluid animations, and lightning-fast optimization.",
    deliverables: [
      "Custom Modern React Applications",
      "Fluid GSAP Motion & Micro-interactions",
      "Responsive Desktop, Tablet & Mobile Views",
      "SEO, Accessibility & Lighthouse 95+ Scores",
      "Clean Reusable Component Architecture",
    ],
    popular: false,
    process: [
      "Information Architecture & Wireframing",
      "Interactive UI Prototyping",
      "React Engineering & Performance Tuning",
      "Cross-browser QA & Production Deployment",
    ],
  },
  {
    id: "video-editing",
    icon: Film,
    title: "Video Editing",
    tagline: "Cinematic rhythm, compelling storytelling, and pristine color.",
    description:
      "Transforming raw multicam footage into cinematic commercials, brand documentaries, promotional videos, and high-retention social content.",
    deliverables: [
      "Commercial & Brand Video Editorial",
      "Professional DaVinci Color Grading",
      "Pacing, Dynamic Rhythms & Speed Ramping",
      "Multi-format Cutdowns (16:9, 9:16, 1:1)",
      "Audio Cleanup, Mixing & Sound Design",
    ],
    popular: false,
    process: [
      "Footage Ingest, Logging & Selection",
      "Story Pacing & Assembly Rough Cut",
      "Color Grade, Sound Mixing & VFX Polish",
      "Final 4K Master Render & Delivery",
    ],
  },
  {
    id: "motion-graphics",
    icon: Sparkles,
    title: "Motion Graphics",
    tagline: "Kinetic animations that bring your brand to life dynamically.",
    description:
      "Add life and dimension to your message through captivating kinetic typography, 2D/3D logo animations, product explainers, and broadcast toolkits.",
    deliverables: [
      "Animated Logo Ident Stingers",
      "Kinetic Typography Sequences",
      "Product Demo & Explainer Graphics",
      "Broadcast MOGRT Templates for Premiere",
      "Social Media Motion Templates",
    ],
    popular: false,
    process: [
      "Storyboard & Styleframe Concepting",
      "Animatic & Motion Timing Tests",
      "Full Animation & Visual Effects Rendering",
      "Sound Design Synchronization & Delivery",
    ],
  },
];
