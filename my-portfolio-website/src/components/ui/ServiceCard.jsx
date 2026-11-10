import { Link } from "react-router-dom";
import { Check, ArrowUpRight } from "lucide-react";
import sendWhatsAppMessage from "../../utils/whatsapp";
import "./ServiceCard.css";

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
      {service.popular && <span className="service-popular-badge">Signature Service</span>}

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
