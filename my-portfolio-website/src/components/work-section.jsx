import { useEffect, useState, useTransition } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ExternalLink, X, Eye, Sparkles } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Thumbs } from "swiper/modules";
import sendMessage from "../utils/openWhatsapp";
import { Reveal } from "../hooks/reveal";
import "./work-section.css";
import portfolio1 from "../assets/images/work-image1.png";
import portfolio2 from "../assets/images/work-image2.png";
import portfolio3 from "../assets/images/work-image3.png";
import portfolio4 from "../assets/images/work-image4.png";
import portfolio5 from "../assets/images/work-image5.png";
import portfolio6 from "../assets/images/work-image6.png";
import Button from "./ui/button";

const portfolioWorks = [
  {
    id: 1,
    title: "Professional Event Flyer",
    category: "Marketing Design",
    description:
      "Eye-catching promotional flyer with modern typography and vibrant colors that drive engagement and conversions.",
    image: portfolio1,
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
    image: portfolio3,
    tags: ["Food Branding", "Marketing Design", "Print Design"],
  },
  {
    id: 4,
    title: "Re-Nutriv Cosmetic Design",
    category: "Product Design",
    description:
      "Luxury cosmetic product branding with premium golden aesthetics and elegant typography for high-end skincare products.",
    image: portfolio4,
    tags: ["Product Design", "Luxury Branding", "Cosmetics"],
  },
  {
    id: 5,
    title: "Ria Foods Menu Design",
    category: "Menu Design",
    description:
      "Comprehensive food menu design with organized layout showcasing diverse meal options and professional food photography presentation.",
    image: portfolio5,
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
    image: portfolio3,
    tags: ["Flyer Design", "Marketing", "Business Promotion"],
  },
  {
    id: 9,
    title: "Brand Identity Systems",
    category: "Brand Design",
    description:
      "Complete branding solutions including logos, business cards, letterheads, and brand guidelines.",
    image: portfolio4,
    tags: ["Brand Identity", "Corporate Design", "Business Materials"],
  },
  {
    id: 10,
    title: "Digital Marketing Graphics",
    category: "Digital Design",
    description:
      "Eye-catching social media graphics and digital marketing materials optimized for online platforms.",
    image: portfolio5,
    tags: ["Digital Design", "Social Media", "Online Marketing"],
  },
  {
    id: 11,
    title: "Professional Stationery",
    category: "Corporate Design",
    description:
      "Business cards, letterheads, and corporate stationery designs that reflect professionalism and brand identity.",
    image: portfolio6,
    tags: ["Stationery", "Corporate", "Business Cards"],
  },
];
function ViewDetails({ project, close }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  return (
    // OVERLAY FADE IN
    <div className="overlay-view-detail animate-fade-in">
      <div className="close-o-v ">
        <div className="close" onClick={close}>
          {X && <X className="close-i" />}
        </div>
        <div className="o-v-cont" key={project.title}>
          <div className="o-v-img-cont">
            <img src={project?.image} alt="" />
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
              fmw="fmw-580-o"
              onClick={() => {
                sendMessage();
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkSection({ workRef }) {
  const [thumb, setThumb] = useState(null);
  const [activeGall, setActiveGall] = useState(portfolioWorks[0]);
  const [selectView, setSelectView] = useState(null);
  const [clickGall, setClickGall] = useState(null);

  return (
    <section className="work-section" ref={workRef}>
      <div className="work-cont">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <div className="w-info">
            <h1>
              Featured <span className="w-section-span">Designs</span>
            </h1>
            <p>
              Explore my latest work and see how I transform ideas into stunning
              visual experiences.
            </p>
          </div>
        </Reveal>

        <Reveal animation="animate-slide-up" threshold={0.1}>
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
              className="work-swiper"
            >
              {portfolioWorks.map((work) => (
                <SwiperSlide key={work.name}>
                  <div className="w-card">
                    <img src={work?.image} alt="" />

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
                fmw="fmw-639"
              />
              <Button
                text="Get Similar Design"
                blink={true}
                icon={<Sparkles />}
                padding="cv-padding"
                fmw="fmw-580"
                onClick={() => sendMessage()}
              />
            </div>
          </div>
        </Reveal>
        {selectView && (
          <ViewDetails project={selectView} close={() => setSelectView(null)} />
        )}
        <Reveal animation="animate-scale-in" threshold={0.07}>
          <Swiper
            slidesPerView={3}
            spaceBetween={12}
            onSwiper={setThumb}
            watchSlidesProgress={true}
            freeMode={true}
            className="slide-w"
          >
            {portfolioWorks.map((w) => (
              <SwiperSlide key={w.name} className="slide">
                <img src={w.image} alt="" />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>

        <div className="discovery">
          <Reveal animation="animate-fade-in" threshold={0.08}>
            <div className="dis-info">
              <h3>
                More <span>Design Excellence</span>
              </h3>
              <p>
                Discover our diverse portfolio spanning logos, packaging,
                flyers, branding, and digital designs.
              </p>
            </div>
          </Reveal>

          <div className="gallery">
            {additionalDesigns.map((gall, i) => (
              <Reveal
                animation="animate-scale-in"
                threshold={0.08}
                delay={`${i * 0.1}s`}
                key={gall.title}
              >
                <div className="gallery-cont">
                  <div className="gall-img-cont">
                    <img
                      onClick={() => setClickGall(gall)}
                      src={gall?.image}
                      alt=""
                    />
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
              </Reveal>
            ))}
            {clickGall && (
              <ViewDetails
                project={clickGall}
                close={() => setClickGall(null)}
              />
            )}
          </div>
        </div>

        <Button
          text="Get Started Today"
          variant="accent"
          padding="cg-padding"
          onClick={() => sendMessage()}
        />
      </div>
    </section>
  );
}
