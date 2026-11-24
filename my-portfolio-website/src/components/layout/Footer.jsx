import { Link } from "react-router-dom";
import {
  ArrowUp,
  Mail,
  Phone,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";
import logoImg from "../../assets/images/Logo.png";
import { studioConfig } from "../../data/studioData";
import { services } from "../../data/servicesData";
import "./Footer.css";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-root">
      {/* Upper Footer CTA Strip */}
      <div className="footer-cta-strip">
        <div className="footer-container cta-flex">
          <div className="cta-text-group">
            <span className="cta-badge">LET'S COLLABORATE</span>
            <h2 className="cta-headline">Have an ambitious vision in mind?</h2>
            <p className="cta-sub">
              Let's build an iconic identity, bespoke platform, or cinematic
              motion piece.
            </p>
          </div>
          <div className="cta-btn-group">
            <Link to="/contact" className="btn-cta-primary">
              <span>Start Your Project</span>
              <ArrowUpRight size={18} />
            </Link>
            <a
              href={`https://wa.me/${studioConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta-secondary"
            >
              <MessageSquare size={18} />
              <span>Direct WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-container footer-main">
        {/* Col 1: Brand & Narrative */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-brand" aria-label="ERAVIQ Studio">
            <img src={logoImg} alt="ERAVIQ" className="footer-logo" />
            {/* <span className="footer-brand-name">ERAVIQ</span> */}
          </Link>
          <p className="footer-bio">
            Independent creative studio specializing in Brand Identity, Graphic
            Design, Web Development, Video Editing, and Motion Graphics.
          </p>
          <div className="footer-founder-tag">
            <span className="director-name">{studioConfig.founder}</span>
            <span className="director-role">{studioConfig.founderRole}</span>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-list">
            {studioConfig.navLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Core Services */}
        <div className="footer-col">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-list">
            {services.map((svc) => (
              <li key={svc.id}>
                <Link to="/services" className="footer-link">
                  {svc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Direct Inquiries & Numbers */}
        <div className="footer-col contact-col">
          <h4 className="footer-heading">Direct Inquiry</h4>
          <ul className="footer-contact-list">
            <li>
              <a
                href={`mailto:${studioConfig.contactEmail}`}
                className="footer-contact-item"
              >
                <Mail size={16} className="contact-icon" />
                <span>{studioConfig.contactEmail}</span>
              </a>
            </li>
            {studioConfig.phoneNumbers.map((p) => (
              <li key={p.number}>
                <a href={`tel:${p.number}`} className="footer-contact-item">
                  <Phone size={16} className="contact-icon" />
                  <span>{p.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="footer-bottom">
        <div className="footer-container bottom-flex">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} {studioConfig.fullName}. All
            rights reserved.
          </p>
          <p className="credit-text">
            Designed & developed by <span>{studioConfig.founder}</span>
          </p>
          <button
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
