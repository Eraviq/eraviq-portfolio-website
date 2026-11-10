import { useRef } from "react";

export default function useScroll() {
  const aboutRef = useRef(null);
  const workRef = useRef(null);
  const contactRef = useRef(null);
  const serviceRef = useRef(null);

  const scrollTo = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return {
    aboutRef,
    workRef,
    contactRef,
    serviceRef,
    scrollTov: scrollTo,
    scrollTo,
  };
}
