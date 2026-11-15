import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import "swiper/css";

import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import { testimonials, studioMetrics } from "../data/testimonialsData";
import "./success-section.css";

export function SuccessSection() {
  const [swiper, setSwiper] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () => motionPreference.removeEventListener("change", updatePreference);
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        fill={i < rating ? "var(--accent)" : "transparent"}
        stroke="var(--accent)"
        size={16}
      />
    ));
  };

  return (
    <section className="s-section" aria-label="Client Testimonials and Track Record">
      <div className="success-cont">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <SectionHeader
            badge="CLIENT ENDORSEMENTS"
            titlePrefix="Client"
            titleAccent="Success"
            titleSuffix="Stories"
            description="Read how our strategic design and digital execution helped clients transform perception, build trust, and drive meaningful growth."
          />
        </Reveal>

        <Reveal animation="animate-fade-in" threshold={0.08}>
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            autoplay={
              prefersReducedMotion
                ? false
                : { delay: 5000, disableOnInteraction: false }
            }
            className="s-card-cont animate-slide-up"
            onSwiper={setSwiper}
            onSlideChange={(instance) => setActiveSlide(instance.realIndex)}
          >
            {testimonials.map((testi, idx) => (
              <SwiperSlide key={idx}>
                <div className="s-card card-blur">
                  <div className="s-quote-text">
                    <div className="quote-box">
                      <Quote className="quote-icon" size={36} />
                    </div>
                    <p className="testi-text">"{testi.text}"</p>
                  </div>
                  <div className="s-ratng-name">
                    <div className="rating" aria-label={`${testi.rating} out of 5 stars`}>
                      {renderStars(testi.rating)}
                    </div>
                    <h4 className="testi-name">{testi.name}</h4>
                    <p className="testi-company">
                      {testi.role} • {testi.company}
                    </p>
                    <span className="testi-project">{testi.project}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonial-controls" aria-label="Testimonial navigation">
            <button
              type="button"
              className="testimonial-arrow"
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous testimonial"
              disabled={!swiper || testimonials.length < 2}
            >
              <ChevronLeft size={18} />
            </button>
            <div className="testimonial-pagination">
              {testimonials.map((testi, index) => (
                <button
                  type="button"
                  key={testi.name}
                  className={`testimonial-dot ${activeSlide === index ? "active" : ""}`}
                  onClick={() => swiper?.slideTo(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              className="testimonial-arrow"
              onClick={() => swiper?.slideNext()}
              aria-label="Next testimonial"
              disabled={!swiper || testimonials.length < 2}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>

        {/* Metrics Grid */}
        <Reveal animation="animate-fade-in" threshold={0.07}>
          <div className="metric-cont">
            {studioMetrics.map((item, idx) => (
              <div className="metric" key={idx}>
                <div className="metric-num">{item.metric}</div>
                <div className="metric-lbl">{item.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default SuccessSection;
