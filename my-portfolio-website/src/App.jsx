import { useRef } from "react";
import { HeroSection } from "./components/hero-section";
import { AboutSession } from "./components/about-section";
import { ServicSection } from "./components/services-section";
import { SuccessSection } from "./components/success-section";

function App() {
  const aboutRef = useRef();

  const scrollToContact = () => {
    aboutRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <HeroSection scrollToContact={scrollToContact} />
      <AboutSession aboutRef={aboutRef} />
      <ServicSection />
      <SuccessSection />
    </>
  );
}

export default App;
