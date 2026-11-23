import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, ArrowRight, MessageSquare } from "lucide-react";
import SectionHeader from "../components/ui/SectionHeader";
import ContactForm from "../components/ui/ContactForm";
import sendWhatsAppMessage from "../utils/whatsapp";
import { services } from "../data/servicesData";
import "./ServicesPage.css";

export default function ServicesPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "Brand Identity";
  const [activeTab, setActiveTab] = useState(services[0].id);
  const serviceTabsRef = useRef(null);

  const currentService = services.find((service) => service.id === activeTab) || services[0];

  return (
    <div className="services-page-root">
      {/* Hero Header */}
      <section className="services-hero-section">
        <div className="page-container">
          <SectionHeader
            badge="OUR CORE CAPABILITIES"
            titlePrefix="Specialized Disciplines for"
            titleAccent="Ambitious"
            titleSuffix="Brands"
            description="We focus exclusively on five high-impact creative disciplines to deliver unmatched mastery, precision, and commercial results."
          />
        </div>
      </section>

      {/* Services Showcase & Interactive Tabs */}
      <section className="services-tab-section" ref={serviceTabsRef}>
        <div className="page-container">
          {/* Navigation Pills */}
          <div className="services-pill-nav" role="tablist" aria-label="Services disciplines">
            {services.map((svc) => (
              <button
                key={svc.id}
                role="tab"
                aria-selected={activeTab === svc.id}
                className={`service-nav-pill ${activeTab === svc.id ? "active" : ""}`}
                onClick={() => setActiveTab(svc.id)}
              >
                <span>{svc.title}</span>
              </button>
            ))}
          </div>

          {/* Active Service Deep Dive Card */}
          <div className="service-deepdive-card card-blur animate-fade-in" key={currentService.id}>
            <div className="deepdive-header">
              <div className="icon-title-group">
                <div className="deepdive-icon-box">
                  <currentService.icon size={32} />
                </div>
                <div>
                  <span className="discipline-badge">CORE DISCIPLINE</span>
                  <h2>{currentService.title}</h2>
                  <p className="deepdive-tagline">{currentService.tagline}</p>
                </div>
              </div>

              <div className="deepdive-actions">
                <button
                  type="button"
                  onClick={() =>
                    sendWhatsAppMessage(
                      `Hello ERAVIQ! I would like to consult with you on your "${currentService.title}" services.`
                    )
                  }
                  className="btn-deepdive-chat"
                >
                  <MessageSquare size={16} />
                  <span>WhatsApp Inquiry</span>
                </button>
              </div>
            </div>

            <p className="deepdive-overview">{currentService.description}</p>

            <div className="deepdive-grid-2">
              {/* Deliverables Column */}
              <div className="deepdive-subpanel">
                <h3>Tangible Deliverables</h3>
                <ul className="deliverables-check-list">
                  {currentService.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <Check size={18} className="icon-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process Column */}
              <div className="deepdive-subpanel">
                <h3>Our Strategic Workflow</h3>
                <ol className="process-step-list">
                  {currentService.process.map((step, idx) => (
                    <li key={idx}>
                      <span className="step-num">0{idx + 1}</span>
                      <span className="step-text">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 5 Services Grid Overview */}
      <section className="all-services-grid-section">
        <div className="page-container">
          <div className="grid-header-wrap">
            <h3>Full Studio Services Matrix</h3>
            <p>Every service is tailored with obsessive craft and direct senior involvement.</p>
          </div>

          <div className="services-cards-grid">
            {services.map((svc) => (
              <div key={svc.id} className="service-matrix-card card-blur">
                <div className="matrix-icon-box">
                  <svc.icon size={24} />
                </div>
                <h4>{svc.title}</h4>
                <p className="matrix-desc">{svc.description}</p>
                <ul className="matrix-highlights">
                  {svc.deliverables.slice(0, 3).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setActiveTab(svc.id);
                    serviceTabsRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="matrix-btn-learn"
                >
                  <span>Explore Workflow</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrated Contact Form */}
      <section className="services-form-section">
        <div className="page-container">
          <ContactForm
            defaultService={preselectedService}
            title="Book a Creative Engagement"
            subtitle="Tell us which service aligns with your roadmap and let's craft the solution."
          />
        </div>
      </section>
    </div>
  );
}
