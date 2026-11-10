import HeroSection from "../components/hero-section";
import AboutSection from "../components/about-section";
import ServicesSection from "../components/services-section";
import WorkSection from "../components/work-section";
import SuccessSection from "../components/success-section";
import ContactSection from "../components/contact-section";

export default function HomePage() {
  return (
    <div className="home-page-root">
      <HeroSection />
      <AboutSection />
      <ServicesSection showForm={false} />
      <WorkSection />
      <SuccessSection />
      <ContactSection />
    </div>
  );
}
