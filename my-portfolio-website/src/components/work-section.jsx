import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ExternalLink, X, Eye, Sparkles } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Thumbs } from "swiper/modules";
import "./work-section.css";
import portfolio1 from "../assets/images/gallery-image1.png";
import portfolio2 from "../assets/images/gallery-image2.png";
import portfolio3 from "../assets/images/photo-portfolio.png";
import Button from "./ui/button";

const portfolioWorks = [
  {
    id: 1,
    title: "Professional Event Flyer",
    category: "Marketing Design",
    description:
      "Eye-catching promotional flyer with modern typography and vibrant colors that drive engagement and conversions.",
    image: portfolio3,
    tags: ["Flyer Design", "Marketing", "Print Design"],
  },
  {
    id: 2,
    title: "Complete Brand Identity",
    category: "Brand Design",
    description:
      "Comprehensive brand identity package including logo, color palette, and brand guidelines for professional consistency.",
    image: portfolio2,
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
    image: portfolio1,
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
    image: portfolio2,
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
    image: portfolio1,
    tags: ["Stationery", "Corporate", "Business Cards"],
  },
];
function ViewDetails({ project, close }) {
  return (
    <div className="overlay-view-detail animate-fade-in">
      <div className="close-o-v ">
        <div className="close" onClick={close}>
          {X && <X className="close-i" />}
        </div>
        <div className="o-v-cont" key={project.title}>
          <div className="o-v-img-cont">
            <img src={project.image} alt="" />
          </div>
          <div className="o-v-info">
            <div className="o-v-cate">
              <p>{project.category}</p>
            </div>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="o-v-tag">
              {project.tags.map((tag, i) => (
                <p key={i}>{tag}</p>
              ))}
            </div>
            <Button
              text="Contact for Similar Project"
              variant="accent"
              padding="g-padding"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkSection() {
  const [thumb, setThumb] = useState(null);
  const [activeGall, setActiveGall] = useState(portfolioWorks[0]);
  const [selectView, setSelectView] = useState(null);

  return (
    <section className="work-section">
      <div className="work-cont">
        <div className="w-info">
          <h1>
            Featured <span className="w-section-span">Designs</span>
          </h1>
          <p>
            Explore my latest work and see how I transform ideas into stunning
            visual experiences.
          </p>
        </div>

        <div className="w-card-cont">
          <Swiper
            modules={[Navigation, Thumbs]}
            thumbs={{ swiper: thumb }}
            slidesPerView={1}
            spaceBetween={30}
            navigation={true}
            onSlideChange={(swiper) =>
              setActiveGall(portfolioWorks[swiper.activeIndex])
            }
          >
            {portfolioWorks.map((work) => (
              <SwiperSlide key={work.name}>
                <div className="w-card">
                  <img src={work.image} alt="" />
                  <div className="overlay-info">
                    <div className="w-tags-cont">
                      <div className="category">
                        <p>{work.category}</p>
                      </div>
                      <div className="tags">
                        {work.tags.slice(0, 2).map((tag, i) => (
                          <p key={i}>{tag}</p>
                        ))}
                      </div>
                    </div>
                    <div className="text-info">
                      <h1 className="title">{work.title}</h1>
                      <p className="des">{work.description}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="detail-btn">
            <Button
              text="View Details"
              variant="accent"
              icon={<Eye />}
              padding="c-padding"
              onClick={() => setSelectView(activeGall)}
            />
            <Button
              text="Get Similar Design"
              blink={true}
              icon={<Sparkles />}
              padding="cv-padding"
            />
          </div>
        </div>
        {selectView && (
          <ViewDetails project={selectView} close={() => setSelectView(null)} />
        )}

        <Swiper
          // slidesPerView={4}
          spaceBetween={12}
          onSwiper={setThumb}
          watchSlidesProgress
          className="slide-w"
        >
          {portfolioWorks.map((w) => (
            <SwiperSlide key={w.name} className="slide">
              <img src={w.image} alt="" />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="discovery">
          <div className="dis-info">
            <h3>
              More <span>Design Excellence</span>
            </h3>
            <p>
              Discover our diverse portfolio spanning logos, packaging, flyers,
              branding, and digital designs.
            </p>
          </div>
          <div className="gallery">
            {additionalDesigns.map((gall) => (
              <div className="gallery-cont" key={gall.title}>
                <div className="gall-img-cont">
                  <img src={gall.image} alt="" />
                  <div className="overlay-tag-cate">
                    <p>{gall.category}</p>
                  </div>
                  <div className="overlay-tag-title">
                    <h2>{gall.title}</h2>
                  </div>
                </div>
                <div className="gall-des">
                  <div className="gall-tag">
                    {gall.tags.slice(0, 2).map((tag, i) => (
                      <p key={i}>{tag}</p>
                    ))}
                  </div>
                  <p className="gall-parag">{gall.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Button
          text="Get Started Today"
          variant="accent"
          padding="cg-padding"
        />
      </div>
    </section>
  );
}
