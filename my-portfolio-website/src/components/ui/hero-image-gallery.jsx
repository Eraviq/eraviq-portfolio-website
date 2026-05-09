import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./hero-image-gallery.css";
import galleryimage1 from "../../assets/images/gallery-image1.png";
import galleryimage2 from "../../assets/images/gallery-image2.png";
import galleryimage3 from "../../assets/images/gallery-image3.png";

export default function HeroImageGallery() {
  const imageRef = useRef([]);
  useEffect(() => {
    const images = imageRef.current;
    if (!images.length) return;

    gsap.set(images, {
      opacity: 0,
      scale: 1.15,
      filter: "blur(5px)",
    });

    gsap.set(images[0], {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    });

    const tl = gsap.timeline({
      repeat: -1,
      defaults: {
        duration: 1.5,
        ease: "power3.inOut",
      },
    });

    images.forEach((img, index) => {
      const nextImage = images[(index + 1) % images.length];

      tl.to(img, {
        opacity: 0,
        scale: 1.2,
        filter: "blur(4px)",
      });

      tl.fromTo(
        nextImage,
        {
          opacity: 0,
          scale: 1.1,
          filter: "blur(5px)",
        },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        },
        "-=1.2",
      );

      tl.to({}, { duration: 1.2 });
    });
  }, []);

  const images = [galleryimage1, galleryimage2, galleryimage3];

  return (
    <div className="image-gallery-container">
      {images.map((img, index) => (
        <img
          key={index}
          ref={(el) => {
            imageRef.current[index] = el;
          }}
          src={img}
        />
      ))}
    </div>
  );
}
