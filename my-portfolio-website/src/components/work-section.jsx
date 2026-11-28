import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, Autoplay } from "swiper/modules";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import "swiper/css";
import "swiper/css/thumbs";

import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import ProjectCard from "./ui/ProjectCard";
import ProjectCardMedia from "./ui/ProjectCardMedia";
import { ProjectCardSkeleton, SkeletonBlock } from "./ui/Skeletons";
import Button from "./ui/button";
import sendWhatsAppMessage from "../utils/whatsapp";
import { projectService } from "../services/api";
import "./work-section.css";

export function WorkSection({ workRef }) {
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);
  const [thumb, setThumb] = useState(null);
  const [featuredSwiper, setFeaturedSwiper] = useState(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const featuredProjects = projects.filter((p) => p.featured);
  const additionalProjects = projects.filter((p) => !p.featured).slice(0, 4);

  useEffect(() => {
    let active = true;
    const load = () => {
      if (active) setProjectsLoading(true);
      return projectService
        .getProjects()
        .then((items) => {
          if (active) {
            setProjects(items);
            setProjectsError(false);
          }
        })
        .catch(() => {
          if (active) setProjectsError(true);
        })
        .finally(() => {
          if (active) setProjectsLoading(false);
        });
    };
    load();
    window.addEventListener("online", load);
    return () => {
      active = false;
      window.removeEventListener("online", load);
    };
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!featuredSwiper || featuredSwiper.destroyed) return;

    if (prefersReducedMotion) {
      featuredSwiper.autoplay.stop();
    } else {
      featuredSwiper.autoplay.start();
    }
  }, [featuredSwiper, prefersReducedMotion]);

  return (
    <section
      className="work-section"
      ref={workRef}
      aria-label="ERAVIQ Featured Projects"
    >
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
              modules={[Thumbs, Autoplay]}
              thumbs={{ swiper: thumb && !thumb.destroyed ? thumb : null }}
              slidesPerView={1}
              loop={featuredProjects.length > 1}
              autoplay={
                prefersReducedMotion
                  ? false
                  : { delay: 5000, disableOnInteraction: false }
              }
              onSwiper={setFeaturedSwiper}
              className="work-swiper"
            >
              {projectsLoading ? (
                <SwiperSlide>
                  <div className="w-card">
                    <SkeletonBlock className="skeleton-fill" />
                    <div className="overlay-info">
                      <SkeletonBlock className="skeleton-tag" />
                      <SkeletonBlock className="skeleton-heading skeleton-heading--large" />
                      <SkeletonBlock className="skeleton-line" />
                    </div>
                  </div>
                </SwiperSlide>
              ) : featuredProjects.length > 0 ? (
                featuredProjects.map((work, index) => (
                  <SwiperSlide key={work.slug}>
                    <div className="w-card">
                      <ProjectCardMedia
                        key={`${work.coverImage || work.image || ""}:${work.thumbnailImage || ""}:${work.animatedCover === true}`}
                        mainImage={work.coverImage || work.image}
                        thumbnailImage={work.thumbnailImage}
                        animated={work.animatedCover === true}
                        title={work.title}
                        priority={index === 0}
                      />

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
                                `Hello ERAVIQ! I am interested in a project similar to "${work.title}".`,
                              )
                            }
                            text="Inquire Similar"
                            variant="outline"
                            size="md"
                            className="inquire-btn-blink"
                            icon={<Sparkles size={16} />}
                          />
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))
              ) : (
                <SwiperSlide>
                  <div className="w-card work-empty-state" role={projectsError ? "alert" : "status"}>
                    <p>{projectsError ? "Projects are temporarily unavailable." : "Featured projects are being curated. Explore published work below."}</p>
                  </div>
                </SwiperSlide>
              )}
            </Swiper>
            {featuredProjects.length > 0 && !projectsError && <div
              className="work-carousel-controls"
              role="group"
              aria-label="Featured project navigation"
            >
              <div className="work-carousel-arrows">
                <button
                  type="button"
                  className="work-carousel-arrow"
                  onClick={() => featuredSwiper?.slidePrev()}
                  aria-label="Previous featured project"
                  disabled={!featuredSwiper || featuredProjects.length < 2}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="work-carousel-arrow"
                  onClick={() => featuredSwiper?.slideNext()}
                  aria-label="Next featured project"
                  disabled={!featuredSwiper || featuredProjects.length < 2}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>}
          </div>
        </Reveal>

        {/* Thumbs slider */}
        {(projectsLoading || featuredProjects.length > 0) && <Reveal animation="animate-scale-in" threshold={0.07}>
          <Swiper
            slidesPerView="auto"
            spaceBetween={6}
            onSwiper={setThumb}
            watchSlidesProgress={true}
            className="slide-w"
            breakpoints={{
              481: { spaceBetween: 10 },
            }}
            aria-label="Choose a featured project"
          >
            {projectsLoading
              ? Array.from({ length: 4 }, (_, index) => (
                  <SwiperSlide key={`loading-thumb-${index}`} className="slide">
                    <SkeletonBlock className="skeleton-fill" />
                  </SwiperSlide>
                ))
              : featuredProjects.map((w) => (
                  <SwiperSlide key={w.slug} className="slide">
                    <img
                      src={w.coverImage || w.image}
                      alt={w.title}
                      loading="lazy"
                    />
                  </SwiperSlide>
              ))}
          </Swiper>
        </Reveal>}

        {/* Additional Works Grid */}
        <div className="discovery">
          <Reveal animation="animate-fade-in" threshold={0.08}>
            <div className="dis-info">
              <h3>
                More <span>Creative Excellence</span>
              </h3>
              <p>
                Spanning packaging, motion graphics, automotive commercial video
                editing, and interactive applications.
              </p>
            </div>
          </Reveal>

          <div className="gallery-grid-preview">
            {projectsLoading
              ? Array.from({ length: 3 }, (_, index) => (
                  <ProjectCardSkeleton key={index} />
                ))
              : additionalProjects.length > 0 ? additionalProjects.map((proj) => (
                  <ProjectCard
                    key={proj.slug}
                    project={proj}
                    allowAnimatedCover
                  />
                )) : (
                  <p className="gallery-empty-state" role={projectsError ? "alert" : "status"}>
                    {projectsError ? "Projects are temporarily unavailable." : "No additional projects to show yet. Check back soon or view the full portfolio."}
                  </p>
                )}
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
