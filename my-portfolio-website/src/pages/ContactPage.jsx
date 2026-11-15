import { useState } from "react";
import { Mail, Phone, MessageSquare, Clock, MapPin, ChevronDown } from "lucide-react";
import SectionHeader from "../components/ui/SectionHeader";
import ContactForm from "../components/ui/ContactForm";
import sendWhatsAppMessage from "../utils/whatsapp";
import { studioConfig } from "../data/studioData";
import "./ContactPage.css";

const faqs = [
  {
    q: "What is the typical turnaround timeline for a brand identity project?",
    a: "Standard brand identity packages typically require 3 to 5 weeks from initial discovery to final master asset delivery. We also provide accelerated sprints for time-sensitive launches.",
  },
  {
    q: "What deliverables are included with web development projects?",
    a: "Full production React codebase, fully responsive views (mobile, tablet, desktop), fluid GSAP/CSS animations, Lighthouse 95+ performance optimization, SEO metadata configuration, and deployment support.",
  },
  {
    q: "How are project milestones and payments structured?",
    a: "We generally structure engagements with a 50% initial commitment deposit to secure studio production time, and 50% upon final milestone approval before production asset handoff.",
  },
  {
    q: "Do you offer ongoing retainer creative support?",
    a: "Yes. For select brand partners requiring monthly video editing, digital marketing graphics, and continuous web optimization, we offer dedicated monthly studio retainer tiers.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <div className="contact-page-root">
      {/* Hero Header */}
      <section className="contact-page-hero">
        <div className="page-container">
          <SectionHeader
            badge="GET IN TOUCH"
            titlePrefix="Start a"
            titleAccent="Conversation"
            titleSuffix="With ERAVIQ"
            description="Whether you have an upcoming project, brand identity revamp, custom web platform, or video editing need, we would love to hear from you."
          />
        </div>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="contact-form-section">
        <div className="page-container contact-split-grid">
          {/* Left Column: Direct Studio Channels */}
          <div className="studio-channels-panel">
            <div className="channels-card card-blur">
              <h3>Direct Inquiries</h3>
              <p className="channels-lead">
                Reach out directly via email, phone, or instant WhatsApp messaging for immediate
                availability checks.
              </p>

              <div className="channel-rows-stack">
                <a href={`mailto:${studioConfig.contactEmail}`} className="channel-item">
                  <div className="channel-icon-wrap">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Studio Email</span>
                    <span className="channel-val">{studioConfig.contactEmail}</span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => sendWhatsAppMessage()}
                  className="channel-item btn-channel"
                >
                  <div className="channel-icon-wrap whatsapp">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Official WhatsApp</span>
                    <span className="channel-val">+{studioConfig.whatsappNumber}</span>
                  </div>
                </button>
              </div>

              {/* Direct Studio Phone Lines */}
              <div className="phone-lines-block">
                <h4>Studio Phone Lines</h4>
                <div className="phone-numbers-grid">
                  {studioConfig.phoneNumbers.map((p, idx) => (
                    <a key={idx} href={`tel:${p.number}`} className="phone-line-pill">
                      <Phone size={14} />
                      <span>{p.display}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Operating Hours */}
              <div className="studio-schedule">
                <div className="sched-item">
                  <Clock size={16} className="sched-icon" />
                  <span>Response Time: Typically within 24 hours</span>
                </div>
                <div className="sched-item">
                  <MapPin size={16} className="sched-icon" />
                  <span>Serving ambitious global clients worldwide</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Form */}
          <div className="contact-form-panel">
            <ContactForm
              title="Tell Us About Your Project"
              subtitle="Fill out this quick brief and we will reply with an estimate and next steps."
            />
          </div>
        </div>
      </section>

      {/* Studio FAQ Section */}
      <section className="contact-faq-section">
        <div className="page-container">
          <SectionHeader
            badge="FREQUENTLY ASKED"
            titlePrefix="Common"
            titleAccent="Questions"
            description="Clear answers regarding our creative workflow, engagement terms, and delivery."
          />

          <div className="faq-stack">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`faq-item card-blur ${isOpen ? "open" : ""}`}
                >
                  <h3 className="faq-question-row">
                    <button
                      id={`faq-question-${idx}`}
                      type="button"
                      className="faq-question-button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => toggleFaq(idx)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={20}
                        className={`faq-arrow ${isOpen ? "rotate" : ""}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${idx}`}
                    className={`faq-answer-block${isOpen ? " animate-fade-in" : ""}`}
                    aria-labelledby={`faq-question-${idx}`}
                    hidden={!isOpen}
                  >
                    <p>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
