import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./hero-image-gallery.css";

import galleryimage1 from "../../assets/images/gallery-image1.png";
import galleryimage2 from "../../assets/images/gallery-image2.png";
import galleryimage3 from "../../assets/images/gallery-image3.png";

export default function HeroImageGallery() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const slides = gsap.utils.toArray(container.querySelectorAll("img"));
      if (!slides.length) return;

      gsap.set(slides, {
        opacity: 0,
        filter: "blur(5px)",
        scale: 1,
      });

      gsap.set(slides[0], {
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const imageTl = gsap.timeline({
        repeat: -1,
        defaults: {
          ease: "power2.inOut",
        },
      });

      slides.forEach((img, i) => {
        const next = slides[(i + 1) % slides.length];

        imageTl.to({}, { duration: 2.2 });
        imageTl.to(img, { opacity: 0, duration: 1 }, ">");
        imageTl.to(
          next,
          {
            opacity: 1,
            duration: 1.2,
            filter: "blur(0px)",
          },
          "<"
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const images = [galleryimage1, galleryimage2, galleryimage3];

  return (
    <div ref={containerRef} className="image-gallery-container" aria-label="ERAVIQ Studio Work Preview">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`ERAVIQ Studio Showcase ${i + 1}`}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}
