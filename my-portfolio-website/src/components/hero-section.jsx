import { ChevronDown } from "lucide-react";
import HeroImageGallery from "./ui/hero-image-gallery";
import Button from "./ui/button";
import "./hero-section.css";

export function HeroSection({ scrollToContact }) {
  const DropDown = ChevronDown;

  return (
    <section className="hero-section">
      <div className="right-animation-float"></div>
      <div className="left-animation-float"></div>

      <div className="hero-container">
        <div className="image-wrapper">
          <div className="image-container animate-slide-up">
            <img
              src="src/assets/images/my-portfolio-image1.png"
              alt="My-portfolio-image"
            />
            <div className="image-name">
              <h3>Clement Timothy</h3>
              <p>Creative Director</p>
            </div>
          </div>
        </div>

        <div className="right-hero-info animate-fade-in">
          <div className="right-hero-info-text">
            <h1>
              Hi,I'm <span>Clement</span>
            </h1>
            <span className="prof-subheading-text">
              Professional Graphic Designer
            </span>
            <p>
              from <span>Dominion Tech Studio</span>. I transform your brand
              vision into stunning visual experiences that captivate and
              convert.
            </p>
            <div className="btn-flex">
              <Button
                text="Explore My Work"
                variant="primary"
                padding="g-padding"
                fmw="fmw"
              />
              <Button
                text="Get In Touch"
                variant="accent"
                padding="g-padding"
                fmw="fmw"
              />
            </div>
          </div>

          <HeroImageGallery />
        </div>
      </div>
      <div className="dropdown-cont">
        <button className="bounce-btn" onClick={scrollToContact}>
          {DropDown && <DropDown className="drop-down" />}
        </button>
      </div>
    </section>
  );
}
