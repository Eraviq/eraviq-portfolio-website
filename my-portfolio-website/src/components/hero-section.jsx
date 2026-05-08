import Button from "./ui/button";
import "./hero-section.css";

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="image-container">
          <img
            src="src/assets/images/my-portfolio-image.png"
            alt="My-portfolio-image"
          />
        </div>
        <div className="right-hero-info">
          <h1>
            Hi,I'm <span>Clement</span>
          </h1>
          <span className="prof-subheading-text">
            Professional Graphic Designer
          </span>
          <p>
            from <span>Dominion Tech Studio</span>. I transform your brand
            vision into stunning visual experiences that captivate and convert.
          </p>
          <div className="btn-flex">
            <Button text="Explore My Work" variant="primary" />
            <Button text="Get In Touch" variant="accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
