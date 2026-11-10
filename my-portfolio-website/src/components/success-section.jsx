import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import { testimonials, studioMetrics } from "../data/testimonialsData";
import "./success-section.css";

export function SuccessSection() {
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
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="s-card-cont animate-slide-up"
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
        </Reveal>

        {/* Metrics Grid */}
        <Reveal animation="animate-fade-in" threshold={0.07}>
          <div className="metric-cont">
            {studioMetrics.map((item, idx) => (
              <div className="metric card-blur" key={idx}>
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
