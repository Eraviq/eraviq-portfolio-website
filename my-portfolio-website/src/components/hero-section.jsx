import { ChevronDown, ArrowUpRight, Sparkles } from "lucide-react";
import HeroImageGallery from "./ui/hero-image-gallery";
import Button from "./ui/button";
import directorImg from "../assets/images/my-portfolio-image1.png";
import { studioConfig } from "../data/studioData";
import "./hero-section.css";

export function HeroSection({ onScrollClick }) {
  return (
    <section className="hero-section" aria-label="ERAVIQ Studio Hero">
      <div className="right-animation-float" aria-hidden="true" />
      <div className="left-animation-float" aria-hidden="true" />

      <div className="hero-container">
        {/* Left Column: Creative Director Showcase */}
        <div className="image-wrapper">
          <div className="image-container animate-slide-up">
            <img
              src={directorImg}
              alt={`${studioConfig.founder} — ${studioConfig.founderRole}`}
              loading="eager"
            />
            <div className="image-name">
              <h3>{studioConfig.founder}</h3>
              <p>{studioConfig.founderRole}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Headline & Direct CTAs */}
        <div className="right-hero-info animate-fade-in">
          <div className="right-hero-info-text">
            <div className="hero-studio-badge">
              {/* <Sparkles size={14} className="badge-icon" /> */}
              <span>Independent Creative Studio</span>
            </div>

            <h1 className="hero-main-title">
              Shaping iconic brands through{" "}
              <span className="h1-accent">vision</span> & motion.
            </h1>

            <span className="prof-subheading-text">
              Brand Identity • Web Development • Motion Graphics
            </span>

            <p className="hero-description">
              Welcome to <span>{studioConfig.name}</span>. We partner with
              ambitious leaders and disruptive brands to engineer captivating
              identities, high-performance web experiences, and cinematic video
              storytelling.
            </p>

            <div className="btn-flex">
              <Button
                to="/projects"
                text="Explore Portfolio"
                variant="accent"
                size="lg"
                icon={<ArrowUpRight size={18} />}
                iconPosition="right"
              />
              <Button
                to="/contact"
                text="Start a Project"
                variant="outline"
                size="lg"
              />
            </div>
          </div>

          <HeroImageGallery />
        </div>
      </div>

      {onScrollClick && (
        <div className="dropdown-cont">
          <button
            className="bounce-btn"
            onClick={onScrollClick}
            aria-label="Scroll to discover studio"
          >
            <ChevronDown className="drop-down" size={24} />
          </button>
        </div>
      )}
    </section>
  );
}

export default HeroSection;
