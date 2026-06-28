import { useRef, useState, useEffect } from "react";

export function Reveal({
  children,
  animation = "animate-fade-in",
  threshold = 0.1,
  delay = "0.1s",
  anyClass,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const refE = useRef(null);
  // console.log(threshold);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // console.log("IS VISIBLE?" + isVisible);
          // console.log("IS INTERSECTING " + entry.isIntersecting);
        }
      },
      { threshold, rootMargin: "0px 0px -100px 0px" },
    );

    if (refE.current) {
      observer.observe(refE.current);
    }
    // console.log(refE.current);

    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={refE}
      className={`${isVisible ? animation : ""} ${anyClass}`}
      style={{ animationDelay: isVisible ? `${delay}` : "" }}
    >
      {children}
    </div>
  );
}
