import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import ServiceCard from "./ui/ServiceCard";
import ContactForm from "./ui/ContactForm";
import { services } from "../data/servicesData";
import "./service-section.css";

export function ServicesSection({ serviceRef, showForm = true }) {
  return (
    <section className="service-section" ref={serviceRef} aria-label="ERAVIQ Studio Services">
      <div className="service-container">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <SectionHeader
            badge="WHAT WE DO"
            titlePrefix="Specialized"
            titleAccent="Creative"
            titleSuffix="Services"
            description="We build comprehensive brand identities, cutting-edge web platforms, cinematic video edits, and motion graphic systems tailored to your ambitions."
          />
        </Reveal>

        {/* 5 Core Services Grid */}
        <div className="section-grid">
          {services.map((service, i) => (
            <Reveal
              animation="animate-scale-in"
              threshold={0.08}
              delay={`${i * 0.08}s`}
              key={service.id}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        {/* Reusable Project Inquiry Form (No Duplicate Logic) */}
        {showForm && (
          <Reveal animation="animate-fade-in" threshold={0.07}>
            <div className="service-form-wrapper">
              <ContactForm
                title="Initiate a Creative Project"
                subtitle="Select your required service and tell us what you are aiming to achieve."
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// Retain legacy naming export for backwards compatibility
export const ServicSection = ServicesSection;
export default ServicesSection;
