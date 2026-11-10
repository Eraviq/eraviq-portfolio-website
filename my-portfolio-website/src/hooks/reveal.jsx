import { useRef, useState, useEffect } from "react";

export function Reveal({
  children,
  animation = "animate-fade-in",
  threshold = 0.1,
  delay = "0.1s",
  anyClass = "",
  className = "",
}) {
  const [isVisible, setIsVisible] = useState(false);
  const refE = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );

    if (refE.current) {
      observer.observe(refE.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const combinedClass = `${isVisible ? animation : "opacity-0"} ${anyClass} ${className}`.trim();

  return (
    <div
      ref={refE}
      className={combinedClass}
      style={{
        animationDelay: isVisible ? delay : "0s",
        animationFillMode: "forwards",
      }}
    >
      {children}
    </div>
  );
}

export default Reveal;
