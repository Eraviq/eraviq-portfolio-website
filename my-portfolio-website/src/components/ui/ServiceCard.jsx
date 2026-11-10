import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import sendWhatsAppMessage from "../../utils/whatsapp";
import "./ServiceCard.css";

function SignatureBadge() {
  const badgeRef = useRef(null);

  useEffect(() => {
    const el = badgeRef.current;
    if (!el) return;

    // Right → Center → Left → Center → Right, infinite
    const tl = gsap.timeline({ repeat: -1, ease: "sine.inOut" });

    tl.set(el, { left: "auto", right: "24px", xPercent: 0 })
      .to(el, { right: "50%", xPercent: 50, duration: 2.4, ease: "sine.inOut" })
      .to(el, { right: "auto", left: "24px", xPercent: 0, duration: 2.4, ease: "sine.inOut" })
      .to(el, { left: "50%", xPercent: -50, duration: 2.4, ease: "sine.inOut" })
      .to(el, { left: "auto", right: "24px", xPercent: 0, duration: 2.4, ease: "sine.inOut" });

    return () => tl.kill();
  }, []);

  return (
    <span ref={badgeRef} className="service-popular-badge" aria-label="Signature Service">
      Signature Service
    </span>
  );
}

export default function ServiceCard({ service }) {
  if (!service) return null;
  const Icon = service.icon;

  const handleWhatsApp = () => {
    sendWhatsAppMessage(
      `Hello ERAVIQ! I would like to inquire about your "${service.title}" services.`
    );
  };

  return (
    <div className={`service-card-item card-blur ${service.popular ? "featured-service" : ""}`}>
      {service.popular && <SignatureBadge />}

      <div className="service-card-body">
        <div className="service-icon-box">
          {Icon && <Icon size={26} className="service-icon-svg" />}
        </div>

        <h3 className="service-item-title">{service.title}</h3>
        <p className="service-item-tagline">{service.tagline}</p>
        <p className="service-item-desc">{service.description}</p>

        <div className="service-deliverables-list">
          <span className="deliverables-heading">Deliverables Include:</span>
          <ul>
            {service.deliverables.map((item, idx) => (
              <li key={idx}>
                <Check size={16} className="check-bullet" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="service-action-row">
        <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-service-inquire">
          <span>Book Consultation</span>
          <ArrowUpRight size={16} />
        </Link>
        <button
          type="button"
          onClick={handleWhatsApp}
          className="btn-service-whatsapp"
          aria-label={`Inquire about ${service.title} on WhatsApp`}
        >
          Quick Chat
        </button>
      </div>
    </div>
  );
}
