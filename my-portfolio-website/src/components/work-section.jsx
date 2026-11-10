import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Autoplay } from "swiper/modules";
import { Eye, ArrowUpRight, Sparkles } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import ProjectCard from "./ui/ProjectCard";
import Button from "./ui/button";
import sendWhatsAppMessage from "../utils/whatsapp";
import { projects } from "../data/projectsData";
import "./work-section.css";

export function WorkSection({ workRef }) {
  const [thumb, setThumb] = useState(null);
  const featuredProjects = projects.filter((p) => p.featured);
  const additionalProjects = projects.filter((p) => !p.featured).slice(0, 4);

  return (
    <section className="work-section" ref={workRef} aria-label="ERAVIQ Featured Projects">
      <div className="work-cont">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <SectionHeader
            badge="SELECTED PORTFOLIO"
            titlePrefix="Featured"
            titleAccent="Studio"
            titleSuffix="Works"
            description="A curated selection of our iconic brand identities, bespoke web developments, and multimedia motion projects."
          />
        </Reveal>

        {/* Featured Showcase Swiper */}
        <Reveal animation="animate-slide-up" threshold={0.1}>
          <div className="w-card-cont">
            <Swiper
              modules={[Navigation, Thumbs, Autoplay]}
              thumbs={{ swiper: thumb && !thumb.destroyed ? thumb : null }}
              slidesPerView={1}
              spaceBetween={30}
              navigation={true}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              className="work-swiper"
            >
              {featuredProjects.map((work) => (
                <SwiperSlide key={work.slug}>
                  <div className="w-card">
                    <img src={work.image} alt={work.title} loading="lazy" />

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
                        <h2 className="title">{work.title}</h2>
                        <p className="des">{work.description}</p>
                      </div>

                      <div className="detail-btn">
                        <Button
                          to={`/projects/${work.slug}`}
                          text="View Case Study"
                          variant="accent"
                          size="md"
                          icon={<Eye size={16} />}
                        />
                        <Button
                          onClick={() =>
                            sendWhatsAppMessage(
                              `Hello ERAVIQ! I am interested in a project similar to "${work.title}".`
                            )
                          }
                          text="Inquire Similar"
                          variant="outline"
                          size="md"
                          icon={<Sparkles size={16} />}
                        />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Reveal>

        {/* Thumbs slider */}
        <Reveal animation="animate-scale-in" threshold={0.07}>
          <Swiper
            slidesPerView={4}
            spaceBetween={14}
            onSwiper={setThumb}
            watchSlidesProgress={true}
            className="slide-w"
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 8 },
              640: { slidesPerView: 3, spaceBetween: 12 },
              1024: { slidesPerView: 5, spaceBetween: 14 },
            }}
          >
            {featuredProjects.map((w) => (
              <SwiperSlide key={w.slug} className="slide">
                <img src={w.image} alt={w.title} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>

        {/* Additional Works Grid */}
        <div className="discovery">
          <Reveal animation="animate-fade-in" threshold={0.08}>
            <div className="dis-info">
              <h3>
                More <span>Creative Excellence</span>
              </h3>
              <p>
                Spanning packaging, motion graphics, automotive commercial video editing, and
                interactive applications.
              </p>
            </div>
          </Reveal>

          <div className="gallery-grid-preview">
            {additionalProjects.map((proj) => (
              <ProjectCard key={proj.slug} project={proj} />
            ))}
          </div>
        </div>

        {/* View All Projects CTA */}
        <div className="work-all-cta">
          <Button
            to="/projects"
            text="View Full Portfolio (10+ Projects)"
            variant="accent"
            size="lg"
            icon={<ArrowUpRight size={18} />}
            iconPosition="right"
          />
        </div>
      </div>
    </section>
  );
}

export default WorkSection;
