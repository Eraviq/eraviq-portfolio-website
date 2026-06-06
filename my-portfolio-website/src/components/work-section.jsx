import "./work-secction.css";

const portfolioWorks = [
  {
    id: 1,
    title: "Professional Event Flyer",
    category: "Marketing Design",
    description:
      "Eye-catching promotional flyer with modern typography and vibrant colors that drive engagement and conversions.",
    image: portfolio4,
    tags: ["Flyer Design", "Marketing", "Print Design"],
  },
  {
    id: 2,
    title: "Complete Brand Identity",
    category: "Brand Design",
    description:
      "Comprehensive brand identity package including logo, color palette, and brand guidelines for professional consistency.",
    image: portfolio5,
    tags: ["Brand Identity", "Logo Design", "Corporate"],
  },
  {
    id: 3,
    title: "Mama-G Delicacy Branding",
    category: "Restaurant Branding",
    description:
      "Complete brand identity and marketing materials for a traditional home-cooked food business featuring vibrant colors and appetizing visuals.",
    image: portfolio1,
    tags: ["Food Branding", "Marketing Design", "Print Design"],
  },
  {
    id: 4,
    title: "Re-Nutriv Cosmetic Design",
    category: "Product Design",
    description:
      "Luxury cosmetic product branding with premium golden aesthetics and elegant typography for high-end skincare products.",
    image: portfolio2,
    tags: ["Product Design", "Luxury Branding", "Cosmetics"],
  },
  {
    id: 5,
    title: "Ria Foods Menu Design",
    category: "Menu Design",
    description:
      "Comprehensive food menu design with organized layout showcasing diverse meal options and professional food photography presentation.",
    image: portfolio3,
    tags: ["Menu Design", "Food Photography", "Layout Design"],
  },
];

const additionalDesigns = [
  {
    id: 6,
    title: "Premium Logo Collection",
    category: "Logo Design",
    description:
      "Modern logo designs featuring clean typography and memorable symbols for various industries.",
    image: portfolio5,
    tags: ["Logo Design", "Branding", "Corporate Identity"],
  },
  {
    id: 7,
    title: "Product Packaging Suite",
    category: "Packaging Design",
    description:
      "Attractive product packaging designs that stand out on shelves and communicate brand values effectively.",
    image: portfolio2,
    tags: ["Packaging", "Product Design", "Retail"],
  },
  {
    id: 8,
    title: "Business Marketing Flyers",
    category: "Marketing Materials",
    description:
      "Professional flyer designs for business promotion with clear messaging and compelling visual hierarchy.",
    image: portfolio4,
    tags: ["Flyer Design", "Marketing", "Business Promotion"],
  },
  {
    id: 9,
    title: "Brand Identity Systems",
    category: "Brand Design",
    description:
      "Complete branding solutions including logos, business cards, letterheads, and brand guidelines.",
    image: portfolio1,
    tags: ["Brand Identity", "Corporate Design", "Business Materials"],
  },
  {
    id: 10,
    title: "Digital Marketing Graphics",
    category: "Digital Design",
    description:
      "Eye-catching social media graphics and digital marketing materials optimized for online platforms.",
    image: portfolio3,
    tags: ["Digital Design", "Social Media", "Online Marketing"],
  },
  {
    id: 11,
    title: "Professional Stationery",
    category: "Corporate Design",
    description:
      "Business cards, letterheads, and corporate stationery designs that reflect professionalism and brand identity.",
    image: portfolio5,
    tags: ["Stationery", "Corporate", "Business Cards"],
  },
];

export function WorkSection() {
  return <section className="work-section"></section>;
}
