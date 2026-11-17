import { Mail, Phone, MessageSquare, ArrowUpRight } from "lucide-react";
import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import ContactForm from "./ui/ContactForm";
import sendWhatsAppMessage from "../utils/whatsapp";
import { studioConfig } from "../data/studioData";
import "./contact-section.css";

export function ContactSection({ contactRef }) {
  const contactMethods = [
    {
      icon: Mail,
      label: "Direct Email",
      value: studioConfig.contactEmail,
      href: `mailto:${studioConfig.contactEmail}`,
      actionText: "Send Email",
    },
    {
      icon: MessageSquare,
      label: "Instant WhatsApp",
      value: `+${studioConfig.whatsappNumber}`,
      onClick: () => sendWhatsAppMessage(),
      actionText: "Message on WhatsApp",
    },
    {
      icon: Phone,
      label: "Phone / Call",
      value: studioConfig.phoneNumbers[0].display,
      href: `tel:${studioConfig.phoneNumbers[0].number}`,
      actionText: "Call Studio",
    },
  ];

  return (
    <section
      className="contact-section"
      ref={contactRef}
      aria-label="Contact ERAVIQ Studio"
    >
      <div className="contact-cont">
        <Reveal animation="animate-slide-up" threshold={0.08}>
          <SectionHeader
            badge="INITIATE A CONVERSATION"
            titlePrefix="Let's Build"
            titleAccent="Something"
            titleSuffix="Remarkable"
            description="Have a new project, brand identity revamp, web development challenge, or motion piece in mind? We are ready to help."
          />
        </Reveal>

        <div className="contact-main-grid">
          {/* Left: Contact Channels & Studio Info */}
          <Reveal animation="animate-slide-up" threshold={0.08}>
            <div className="contact-info-panel">
              <div className="panel-narrative">
                <h3>Collaborate With ERAVIQ</h3>
                <p>
                  We accept select client engagements each quarter to ensure
                  senior-level creative focus on every deliverable. Let's
                  schedule a call to review your scope, timeline, and
                  deliverables.
                </p>
              </div>

              <div className="contact-methods-stack">
                {contactMethods.map((method, i) => {
                  const Icon = method.icon;
                  return (
                    <div key={i} className="method-card card-blur">
                      <div className="method-icon-box">
                        <Icon size={22} />
                      </div>
                      <div className="method-text">
                        <span className="method-label">{method.label}</span>
                        {method.href ? (
                          <a href={method.href} className="method-value">
                            {method.value}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={method.onClick}
                            className="method-value-btn"
                          >
                            {method.value}
                            <ArrowUpRight size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Additional Phone Numbers */}
              <div className="studio-direct-lines card-blur">
                <h4>Direct Phone Lines</h4>
                <div className="lines-list">
                  {studioConfig.phoneNumbers.map((p, idx) => (
                    <a
                      key={idx}
                      href={`tel:${p.number}`}
                      className="direct-phone-link"
                    >
                      <Phone size={14} />
                      <span>{p.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Contact Form */}
          <Reveal animation="animate-fade-in" threshold={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
