import { MessageCircle, Mail, ArrowUp, Phone } from "lucide-react";
import sendMessage from "../utils/openWhatsapp";
import { Reveal } from "../hooks/reveal";
import { FiFacebook } from "react-icons/fi";
import "./contact-section.css";
import Button from "./ui/button";
const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "clementtimothy349@gmail.com",
    href: "mailto:clementtimothy349@gmail.com",
    color: "hover:text-accent",
  },
  {
    icon: FiFacebook,
    label: "Facebook",
    value: "Dominion Child",
    href: "https://facebook.com/dominionchild",
    color: "hover:text-blue-500",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "08088310842",
    href: "https://wa.me/2348088310842",
    color: "hover:text-green-500",
  },
];

const phoneNumbers = [
  { number: "09063762123", display: "090 6376 2123" },
  { number: "09167238455", display: "091 6723 8455" },
  { number: "08088310842", display: "080 8831 0842" },
];

export function ContactSection({ scrollTov, serviceRef, contactRef }) {
  return (
    <section className="contact-section" ref={contactRef}>
      <div className="contact-cont">
        <Reveal animation="animate-slide-up" threshold={0.08}>
          <div className="contact-info">
            <h2>
              Let's <span>Connect</span>
            </h2>
            <p>
              Ready to start your next project? Get in touch and let's create
              something amazing together.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid-cta">
          <div className="contact-details-cont">
            {contactMethods.map((contact, i) => {
              const Icon = contact?.icon;
              return (
                <Reveal
                  animation="animate-scale-in"
                  threshold={0.08}
                  delay={`${i * 0.1}s`}
                  key={i}
                  anyClass="contact-card card-blur"
                >
                  <a href={contact.href} className="contact-a ">
                    <div className="contact-card-icon-container ">
                      {Icon && <Icon className="contact-card-icon" />}
                    </div>
                    <h2>{contact?.label ?? "No Label"}</h2>
                    <p>{contact?.value ?? "No Value."}</p>
                  </a>
                </Reveal>
              );
            })}
          </div>
          <Reveal
            animation="animate-fade-in"
            threshold={0.08}
            anyClass="contact-cta"
          >
            <div className="cta">
              <h3>Ready to Transform Your Brand?</h3>
              <p>
                Let's discuss your project and create designs that make a
                lasting impact.
              </p>
            </div>
            <div className="c-btn">
              <Button
                text="Start Your Project Today"
                variant="accent"
                padding="cg-padding"
                fmw="fmw-580"
                onClick={() => scrollTov(serviceRef)}
              />
              <Button
                text="Get Started Now"
                padding="cg-padding"
                variant="border"
                fmw="fmw-580"
                onClick={() => sendMessage()}
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Enhanced Footer */}
      <Reveal animation="animate-fade-in" threshold={0.08}>
        <footer className="footer-container">
          <hr className="h-line" />
          <div className="footer">
            {/* Brand Info */}
            <div className="brand-info">
              <h4>Dominion Tech Studio</h4>
              <p className="text-sm">&copy; 2026 All rights reserved.</p>
              <p>Crafted with passion by Clement Timothy</p>
            </div>

            {/* Contact Numbers */}
            <div className="contact-numbers">
              <h4>
                <Phone className="phone" />
                Contact Us
              </h4>
              <div>
                {phoneNumbers.map((phone) => (
                  <div key={phone.number} className="block">
                    <a
                      href={`tel:+234${phone.number.substring(1)}`}
                      className="number"
                    >
                      {phone.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Services Quick Links */}
            <div className="quick-link">
              <h4>Services</h4>
              <div>
                <p>Logo Design</p>
                <p>Flyer Design</p>
                <p>Brand Identity</p>
                <p>UI/UX Mockups</p>
              </div>
            </div>
          </div>
        </footer>
      </Reveal>
      {/* Enhanced back to top button
      {showBackToTop && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className=""
        >
          <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
        </Button>
        
      )} */}
    </section>
  );
}
