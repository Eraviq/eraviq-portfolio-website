import { useEffect, useState } from "react";
import { HeroSection } from "./components/hero-section";
import { AboutSession } from "./components/about-section";
import { ServicSection } from "./components/services-section";
import { SuccessSection } from "./components/success-section";
import { WorkSection } from "./components/work-section";
import { ContactSection } from "./components/contact-section";
import useScroll from "./utils/scrollToSetions";

function ViewportInfo() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const log = () => {
      console.clear();
      console.log({
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        outerWidth: window.outerWidth,
        outerHeight: window.outerHeight,
        visualWidth: window.visualViewport?.width,
        visualHeight: window.visualViewport?.height,
      });
    };
    log();
    window.addEventListener("resize", log);
    window.visualViewport?.addEventListener("resize", log);
    return () => {
      window.removeEventListener("resize", log);
      window.visualViewport?.removeEventListener("resize", log);
    };
  }, []);
  return (
    <div
      style={{
        position: "fixed",
        top: 10,
        left: 10,
        background: "#000",
        color: "#fff",
        padding: "8px 12px",
        zIndex: 99999,
        fontSize: "14px",
      }}
    >
      {width}px
    </div>
  );
}

function App() {
  // const aboutRef = useRef();
  const { aboutRef, workRef, contactRef, serviceRef, scrollTov } = useScroll();
  // const scrollToContact = () => {
  //   aboutRef.current?.scrollIntoView({ behavior: "smooth" });
  // };
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ViewportInfo />
      <HeroSection
        scrollTov={scrollTov}
        aboutRef={aboutRef}
        workRef={workRef}
        contactRef={contactRef}
      />
      <AboutSession aboutRef={aboutRef} />
      <ServicSection serviceRef={serviceRef} />
      <SuccessSection />
      <WorkSection workRef={workRef} />
      <ContactSection
        scrollTov={scrollTov}
        serviceRef={serviceRef}
        contactRef={contactRef}
      />
    </>
  );
}

export default App;
