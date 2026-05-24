import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./hero-image-gallery.css";

import galleryimage1 from "../../assets/images/gallery-image1.png";
import galleryimage2 from "../../assets/images/gallery-image2.png";
import galleryimage3 from "../../assets/images/photo-portfolio.png";

export default function HeroImageGallery() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const el = container.querySelectorAll("img");

    const slides = gsap.utils.toArray(el);

    if (!slides.length) return;

    gsap.set(slides, {
      opacity: 0,
      filter: "blur(5px)",
      scale: 1.08,
    });

    gsap.set(slides[0], {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
    });

    const imageTl = gsap.timeline({
      repeat: -1,

      defaults: {
        ease: "power2.inOut",
      },
    });

    slides.forEach((img, i) => {
      const next = slides[(i + 1) % slides.length];
      // console.log("current:", i, "next:", (i + 1) % slides.length);
      imageTl.to(
        {},
        {
          duration: 0.9,
        },
      );

      // fade current image out
      imageTl.to(
        img,
        {
          opacity: 0,
        },
        ">",
      );

      // fade next image in
      imageTl.to(
        next,

        {
          opacity: 1,
          scale: 1,
          duration: 1.5,
          filter: "blur(0px)",
        },

        "<",
      );
    });

    return () => {
      imageTl.kill();
    };
  }, []);

  const images = [galleryimage1, galleryimage2, galleryimage3];

  return (
    <div ref={containerRef} className="image-gallery-container">
      {images.map((img, i) => (
        <img key={i} src={img} loading={i === 0 ? "eager" : "lazy"} />
      ))}
    </div>
  );
}
