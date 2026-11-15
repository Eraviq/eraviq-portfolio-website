import work1 from "../assets/images/work-image1.png";
import work2 from "../assets/images/work-image2.png";
import work3 from "../assets/images/work-image3.png";
import work4 from "../assets/images/work-image4.png";
import work5 from "../assets/images/work-image5.png";
import work6 from "../assets/images/work-image6.png";
import work7 from "../assets/images/work-image7.png";
import work8 from "../assets/images/work-image8.png";
import work9 from "../assets/images/work-image9.png";
import work10 from "../assets/images/work-image10.jpeg";
import gallery1 from "../assets/images/gallery-image1.png";
import gallery2 from "../assets/images/gallery-image2.png";
import gallery3 from "../assets/images/gallery-image3.png";

const createShowcaseImages = (images) =>
  [...new Set(images)].map((image, index) => ({
    id: `supporting-${index + 1}`,
    type: "supporting",
    mediaType: "image",
    image,
    label: `Supporting view ${String(index + 1).padStart(2, "0")}`,
    alt: `Supporting project visual ${index + 1}`,
  }));

export const projects = [
  {
    id: 1,
    slug: "nexus-tech-summit",
    title: "Nexus Tech Summit Visual Identity",
    category: "Brand Identity",
    featured: true,
    year: "2026",
    client: "Nexus Global Conferences",
    timeline: "4 Weeks",
    image: work1,
    gallery: [work1, gallery1, gallery2],
    mainImage: work1,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery1, gallery2]),
    description:
      "A forward-looking event identity and collateral design system for a premier international technology conference.",
    challenge:
      "The client required an electrifying brand identity that could unite 5,000+ global technologists, stand out across digital feeds, and scale effortlessly across 12-meter stage backdrops and print merchandise.",
    solution:
      "ERAVIQ engineered a modular visual language rooted in kinetic geometry, dynamic gradient maps, and high-contrast typography, creating a cohesive brand experience across all physical and virtual touchpoints.",
    deliverables: [
      "Keynote Stage & LED Backdrop Designs",
      "Dynamic Social Media Promotion Kit",
      "VIP Badges, Lanyards & Physical Collateral",
      "Speaker Presentation Master Templates",
      "Event Brand Style Guide & Guidelines",
    ],
    technologies: ["Adobe Illustrator", "Photoshop", "Figma", "After Effects"],
    liveDemo: "https://eraviq.com/projects/nexus-tech-summit",
    github: null,
    externalWebsite: "https://conference.example.com",
    tags: ["Event Identity", "Brand System", "Stage Design", "Print & Digital"],
  },
  {
    id: 2,
    slug: "aurora-fintech-ecosystem",
    title: "Aurora Fintech Brand & Web Experience",
    category: "Web Development",
    featured: true,
    year: "2026",
    client: "Aurora Financial Technologies",
    timeline: "6 Weeks",
    image: work2,
    gallery: [work2, gallery2, gallery3],
    mainImage: work2,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery2, gallery3]),
    description:
      "Modern digital banking platform branding and interactive high-performance marketing web experience.",
    challenge:
      "Traditional financial marketing often feels dry and detached. Aurora needed to build trust with enterprise clients while communicating velocity, security, and next-generation ease of use.",
    solution:
      "We crafted a sophisticated dark-mode digital presence featuring micro-interactions, responsive data visualization components, and an accessible, lightning-fast React architecture.",
    deliverables: [
      "Responsive Web Application & Marketing Portal",
      "Design System & Interactive Component Library",
      "Brand Identity & Corporate Collateral",
      "3D Product Renderings & Motion Teasers",
    ],
    technologies: ["React", "JavaScript", "GSAP", "Vite", "Figma", "CSS3"],
    liveDemo: "https://aurora.example.com",
    github: "https://github.com/eraviq/aurora-fintech",
    externalWebsite: "https://aurora.example.com",
    tags: ["Web Development", "Fintech", "Interactive", "Brand Identity"],
  },
  {
    id: 3,
    slug: "mama-g-delicacy-culinary",
    title: "Mama-G Culinary Arts & Packaging",
    category: "Graphic Design",
    featured: true,
    year: "2025",
    client: "Mama-G Gourmet Group",
    timeline: "3 Weeks",
    image: work3,
    gallery: [work3, gallery1, gallery3],
    mainImage: work3,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery1, gallery3]),
    description:
      "Heartwarming traditional culinary branding, tactile packaging systems, and mouth-watering social promotion.",
    challenge:
      "Mama-G wanted to scale from a beloved artisanal local kitchen into regional retail shelves without losing the authentic, handcrafted soul that first gained them devoted patrons.",
    solution:
      "ERAVIQ designed warm, appetizing visual assets pairing rich earthy color palettes with bold, welcoming typography and custom food packaging that leaps off the retail shelf.",
    deliverables: [
      "Artisanal Food Packaging Suite & Labels",
      "In-Store Display Signage & Menus",
      "Digital Marketing & Instagram Launch Campaign",
      "Brand Mascot & Vector Iconography",
    ],
    technologies: ["Adobe Illustrator", "Photoshop", "InDesign"],
    liveDemo: null,
    github: null,
    externalWebsite: "https://mamagfoods.example.com",
    tags: ["Packaging", "Graphic Design", "Food & Beverage", "Print"],
  },
  {
    id: 4,
    slug: "renutriv-luxury-skincare",
    title: "Re-Nutriv Haute Cosmetic Packaging",
    category: "Graphic Design",
    featured: true,
    year: "2025",
    client: "L'Aura Skincare Laboratories",
    timeline: "4 Weeks",
    image: work4,
    gallery: [work4, gallery2, gallery1],
    mainImage: work4,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery2, gallery1]),
    description:
      "Prestige cosmetic line branding characterized by subtle gold foiling, minimalist typography, and bespoke bottles.",
    challenge:
      "Entering an oversaturated luxury skincare category with demanding retail buyers requiring packaging that conveys botanical science and pure luxury at a glance.",
    solution:
      "Developed an understated, sculptural design identity using balanced negative space, embossed gold accents, and tactile matte surfaces that elevate the tactile unboxing journey.",
    deliverables: [
      "Glass Bottle & Jar Silk-screen Prints",
      "Embossed Rigid Box Packaging System",
      "Retail POP Display Mockups & Guidelines",
      "High-Resolution 3D Product Renders",
    ],
    technologies: ["Adobe Illustrator", "Photoshop", "Dimension", "InDesign"],
    liveDemo: null,
    github: null,
    externalWebsite: "https://renutriv.example.com",
    tags: ["Luxury", "Packaging", "Cosmetics", "Graphic Design"],
  },
  {
    id: 5,
    slug: "ria-foods-restaurant-system",
    title: "Ria Gourmet Editorial Menu & Spatial Identity",
    category: "Graphic Design",
    featured: true,
    year: "2025",
    client: "Ria Gourmet Hospitality",
    timeline: "2 Weeks",
    image: work5,
    gallery: [work5, gallery3, gallery2],
    mainImage: work5,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery3, gallery2]),
    description:
      "Comprehensive editorial dining menu design with intuitive culinary categorization and immaculate layout hierarchy.",
    challenge:
      "A 60+ item multi-course menu was causing customer decision fatigue and ordering bottlenecks during peak dining hours due to poorly organized legacy menus.",
    solution:
      "Architected a grid-based typographic hierarchy highlighting chef specialties with curated food photography placement, reducing average guest ordering time while boosting premium course orders by 24%.",
    deliverables: [
      "Laminated Dine-In Master Menus",
      "Takeaway & QR Code Mobile Digital Menus",
      "Cocktail & Dessert Table Tent Cards",
      "Custom Food Iconography Set",
    ],
    technologies: ["InDesign", "Illustrator", "Photoshop"],
    liveDemo: null,
    github: null,
    externalWebsite: null,
    tags: ["Menu Design", "Editorial", "Typography", "Graphic Design"],
  },
  {
    id: 6,
    slug: "lumina-motion-brand-reel",
    title: "Lumina Studio Brand Reveal & Motion Graphics",
    category: "Motion Graphics",
    featured: false,
    year: "2026",
    client: "Lumina Architectural Lighting",
    timeline: "3 Weeks",
    image: work6,
    gallery: [work6, gallery1, gallery2],
    mainImage: work6,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery1, gallery2]),
    description:
      "Captivating brand reveal stingers and 2D/3D kinetic typography sequences for architectural lighting products.",
    challenge:
      "Translating the ethereal experience of architectural light diffusion into compelling motion graphics for digital billboards and product launch events.",
    solution:
      "Orchestrated fluid kinetic motion animations balancing lighting ray simulations with sleek geometric transitions and synchronized sound design.",
    deliverables: [
      "4K Animated Brand Logo Stingers (16:9 and 9:16)",
      "Kinetic Product Feature Explainers",
      "Looping LED Wall Motion Graphics",
      "Full Audio Master & Foley Design",
    ],
    technologies: ["After Effects", "Cinema 4D", "Premiere Pro", "Illustrator"],
    liveDemo: "https://eraviq.com/projects/lumina-motion-brand-reel",
    github: null,
    externalWebsite: null,
    tags: ["Motion Graphics", "Animation", "Kinetic Typography", "3D"],
  },
  {
    id: 7,
    slug: "zenith-cinematic-campaign",
    title: "Zenith Automotive Commercial Video Editing",
    category: "Video Editing",
    featured: false,
    year: "2026",
    client: "Zenith EV Dynamics",
    timeline: "3 Weeks",
    image: work7,
    gallery: [work7, gallery2, gallery3],
    mainImage: work7,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery2, gallery3]),
    description:
      "Fast-paced cinematic editorial, precision color grading, and sound design for next-generation electric vehicle launch.",
    challenge:
      "Raw multi-cam track footage shot across various daylight and night conditions required unified cinematic grading and high-energy rhythm to match modern sports car standards.",
    solution:
      "Cut an adrenaline-fueled commercial combining dynamic speed-ramping, bespoke LUT color grading, and impactful rhythmic pacing synced to an orchestral hybrid soundtrack.",
    deliverables: [
      "60-second Broadcast Master Commercial",
      "30-second & 15-second Social Media Cutdowns",
      "DaVinci Resolve Rec.709 & HDR Color Grade",
      "Subtitled International Distribution Masters",
    ],
    technologies: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    liveDemo: null,
    github: null,
    externalWebsite: "https://zenith-ev.example.com",
    tags: ["Video Editing", "Color Grading", "Commercial", "Automotive"],
  },
  {
    id: 8,
    slug: "solaris-clean-energy-platform",
    title: "Solaris Clean Energy Corporate Web App",
    category: "Web Development",
    featured: false,
    year: "2026",
    client: "Solaris Renewable Systems",
    timeline: "5 Weeks",
    image: work8,
    gallery: [work8, gallery1, gallery3],
    mainImage: work8,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery1, gallery3]),
    description:
      "Interactive solar energy estimation platform and responsive client dashboard engineered for optimal conversion.",
    challenge:
      "Homeowners were confused by complex solar yield calculations. The client needed a friction-free calculator that works seamlessly across mobile devices.",
    solution:
      "Created an interactive slider-based calculator with real-time ROI visualization, resulting in a 42% increase in qualified homeowner lead submissions.",
    deliverables: [
      "Responsive Interactive Web Application",
      "Real-time ROI Calculation Engine",
      "Lead Capture & CRM Automation Hook",
      "Accessibility & Performance Auditing (100 Lighthouse)",
    ],
    technologies: ["React", "JavaScript", "GSAP", "Vite", "Node.js"],
    liveDemo: "https://solaris.example.com",
    github: "https://github.com/eraviq/solaris-clean-energy",
    externalWebsite: "https://solaris.example.com",
    tags: ["Web Development", "Clean Energy", "Calculator", "React"],
  },
  {
    id: 9,
    slug: "verve-apparel-streetwear-identity",
    title: "VERVE Streetwear Identity & Editorial",
    category: "Brand Identity",
    featured: false,
    year: "2025",
    client: "VERVE London",
    timeline: "3 Weeks",
    image: work9,
    gallery: [work9, gallery2, gallery1],
    mainImage: work9,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery2, gallery1]),
    description:
      "Edgy typography-driven streetwear visual identity, garment tags, lookbook layout, and e-commerce aesthetic.",
    challenge:
      "VERVE wanted to bridge brutalist underground club aesthetics with luxury contemporary fashion sensibilities for discerning Gen-Z consumers.",
    solution:
      "Crafted an unapologetic, high-contrast visual language with custom display lettering, metallic garment labeling, and a striking print lookbook.",
    deliverables: [
      "Custom Wordmark & Monogram Iconography",
      "Garment Woven Tags & Care Label Specifications",
      "Seasonal Editorial Lookbook Catalog (Print & PDF)",
      "E-commerce Visual Art Direction Guidelines",
    ],
    technologies: ["Adobe Illustrator", "Photoshop", "InDesign"],
    liveDemo: null,
    github: null,
    externalWebsite: "https://verve.example.com",
    tags: ["Fashion", "Streetwear", "Brand Identity", "Editorial"],
  },
  {
    id: 10,
    slug: "apex-creative-motion-identity",
    title: "Apex Media Dynamic Broadcast Package",
    category: "Motion Graphics",
    featured: false,
    year: "2025",
    client: "Apex Broadcasting Network",
    timeline: "4 Weeks",
    image: work10,
    gallery: [work10, gallery3, gallery1],
    mainImage: work10,
    mainMediaType: "image",
    showcaseImages: createShowcaseImages([gallery3, gallery1]),
    description:
      "Broadcast graphics toolkit featuring animated lower-thirds, bumper transitions, split-screens, and title sequences.",
    challenge:
      "The network's editorial team required ready-to-use motion graphic templates (MOGRTs) that editors could customize without breaking brand rules.",
    solution:
      "Engineered flexible, responsive After Effects MOGRTs with automated layout adjustments based on headline length, speeding up broadcast turnaround by 60%.",
    deliverables: [
      "Complete Suite of 14 After Effects MOGRT Templates",
      "Custom Lower-Thirds, Corner Bugs, & Topic Cards",
      "Show Intro & Outro Stinger Animations",
      "Broadcast Technical Documentation & Training Guide",
    ],
    technologies: ["After Effects", "Premiere Pro", "Illustrator"],
    liveDemo: null,
    github: null,
    externalWebsite: null,
    tags: ["Broadcast", "Motion Graphics", "MOGRT", "Video"],
  },
];

export const projectCategories = [
  "All",
  "Brand Identity",
  "Graphic Design",
  "Web Development",
  "Video Editing",
  "Motion Graphics",
];
