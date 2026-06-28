import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "../hooks/reveal";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./success-section.css";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "TechStart Inc.",
    rating: 5,
    text: "Clement transformed our brand identity completely. The designs are modern, professional, and perfectly capture our company vision. Outstanding work!",
    project: "Complete Brand Identity",
  },
  {
    name: "Michael Chen",
    company: "Blue Ocean Marketing",
    rating: 5,
    text: "Working with Dominion Tech Studio was a game-changer. The attention to detail and creative solutions exceeded all our expectations.",
    project: "Marketing Campaign Design",
  },
  {
    name: "Jessica Williams",
    company: "Creative Solutions LLC",
    rating: 4,
    text: "Professional, creative, and reliable. Clement delivered exactly what we needed on time and within budget. Highly recommended!",
    project: "Website & Print Design",
  },
  {
    name: "David Rodriguez",
    company: "NextGen Ventures",
    rating: 3,
    text: "The graphic designs created for our product launch were incredible. They helped us stand out in a competitive market.",
    project: "Product Launch Materials",
  },
];

const metric = [
  { metric: "98%", label: "Client Satisfaction" },
  { metric: "50+", label: "Successful Projects" },
  { metric: "24h", label: "Average Response Time" },
  { metric: "100%", label: "On-Time Delivery" },
];

export function SuccessSection() {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        fill={i < rating ? "gold" : "transparent"}
        stroke="gold"
        size={18}
      />
    ));
  };

  return (
    <section className="s-section">
      <div className="success-cont">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <div className="s-info">
            <h1>
              Success Stories & <span className="s-ection-span">Results</span>
            </h1>
            <p>
              Don't just take my word for it. Here's what my clients say about
              working with Dominion Tech Studio.
            </p>
          </div>
        </Reveal>

        <Reveal animation="animate-fade-in" threshold={0.08}>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="s-card-cont animate-slide-up"
          >
            {testimonials.map((testi) => (
              <SwiperSlide key={testi.name}>
                <div className="s-card shadow-glow ">
                  <div className="s-quote-text">
                    <div className="quote">
                      {Quote && (
                        <Quote
                          className="s-icon"
                          fill="none"
                          stroke="hsla(45, 100%, 55%, 0.76)"
                          size={40}
                        />
                      )}
                    </div>
                    <p className="testi-text">{testi.text}</p>
                  </div>
                  <div className="s-ratng-name">
                    <span className="rating">{renderStars(testi.rating)}</span>
                    <h4 className="testi-name">{testi.name}</h4>
                    <p className="testi-company">{testi.company}</p>
                    <span className="testi-project">{testi.project}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
        {/* Success metrics */}
        <Reveal animation="animate-fade-in" threshold={0.07}>
          <div className="metric-cont">
            {metric.map((item) => (
              <div className="metric" key={item.metric}>
                <div>{item.metric}</div>
                <div>{item.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
