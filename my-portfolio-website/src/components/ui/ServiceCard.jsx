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

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeline;
    const updateAnimation = () => {
      timeline?.kill();
      const card = el.parentElement;
      if (!card) return;

      const travel = Math.max(0, card.clientWidth - el.offsetWidth - 48);
      gsap.set(el, { x: travel });

      if (prefersReducedMotion.matches) return;

      timeline = gsap.timeline({ repeat: -1, defaults: { ease: "sine.inOut" } });
      timeline
        .to(el, { x: travel / 2, duration: 2.5 })
        .to(el, { x: 0, duration: 2.5 })
        .to(el, { x: travel / 2, duration: 2.5 })
        .to(el, { x: travel, duration: 2.5 });
    };

    updateAnimation();
    const resizeObserver = new ResizeObserver(updateAnimation);
    resizeObserver.observe(el.parentElement);
    prefersReducedMotion.addEventListener("change", updateAnimation);

    return () => {
      timeline?.kill();
      resizeObserver.disconnect();
      prefersReducedMotion.removeEventListener("change", updateAnimation);
    };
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
