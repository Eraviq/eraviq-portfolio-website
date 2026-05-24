import { useRef } from "react";
import { HeroSection } from "./components/hero-section";
import { AboutSession } from "./components/about-section";
import { ServicSection } from "./components/services-section";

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
    </>
  );
}

export default App;
