import { useEffect, useRef } from "react";
import { HeroSection } from "./components/hero-section";
import { AboutSession } from "./components/about-section";
import { ServicSection } from "./components/services-section";
import { SuccessSection } from "./components/success-section";
import { WorkSection } from "./components/work-section";
import { ContactSection } from "./components/contact-section";

function App() {
  const aboutRef = useRef();

  const scrollToContact = () => {
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HeroSection scrollToContact={scrollToContact} />
      <AboutSession aboutRef={aboutRef} />
      <ServicSection />
      <SuccessSection />
      <WorkSection />
      <ContactSection />
    </>
  );
}

export default App;
