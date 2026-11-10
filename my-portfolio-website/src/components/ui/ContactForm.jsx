import { useState } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { studioConfig } from "../../data/studioData";
import "./ContactForm.css";

export default function ContactForm({
  defaultService = "",
  title = "Start Your Project",
  subtitle = "Tell us about your brand vision, goals, and timeline.",
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: defaultService || "Brand Identity",
    budget: "Flexible",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const payload = new FormData();
    payload.append("access_key", studioConfig.web3FormsKey);
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("service", formData.service);
    payload.append("budget", formData.budget);
    payload.append("message", formData.message);
    payload.append("subject", `New ERAVIQ Project Inquiry from ${formData.name}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setStatusMessage(
          "Thank you! Your inquiry has been sent to ERAVIQ. We will review your vision and reply within 24 hours."
        );
        setFormData({
          name: "",
          email: "",
          service: defaultService || "Brand Identity",
          budget: "Flexible",
          message: "",
        });
      } else {
        setStatus("error");
        setStatusMessage(
          result.message || "Something went wrong while submitting. Please try again or message via WhatsApp."
        );
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
      setStatusMessage("Network error occurred. Please check your connection or contact directly via WhatsApp.");
    }
  };

  return (
    <div className="contact-form-card card-blur">
      <div className="form-header">
        <h3 className="form-title">{title}</h3>
        {subtitle && <p className="form-subtitle">{subtitle}</p>}
      </div>

      {status === "success" ? (
        <div className="form-success-banner animate-fade-in" role="alert">
          <CheckCircle2 size={36} className="success-icon" />
          <h4>Inquiry Received</h4>
          <p>{statusMessage}</p>
          <button
            type="button"
            className="btn-reset"
            onClick={() => setStatus("idle")}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="project-inquiry-form" noValidate={false}>
          {status === "error" && (
            <div className="form-error-banner" role="alert">
              <AlertCircle size={20} className="error-icon" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Your Name <span className="req">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alexander Vance"
                className="form-input"
                required
                disabled={status === "submitting"}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address <span className="req">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. alexander@company.com"
                className="form-input"
                required
                disabled={status === "submitting"}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="service" className="form-label">
                Primary Service Needed
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="form-select"
                disabled={status === "submitting"}
              >
                <option value="Brand Identity">Brand Identity</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Web Development">Web Development</option>
                <option value="Video Editing">Video Editing</option>
                <option value="Motion Graphics">Motion Graphics</option>
                <option value="Full Creative Suite">Full Creative Suite</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="budget" className="form-label">
                Estimated Budget Range
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="form-select"
                disabled={status === "submitting"}
              >
                <option value="Flexible">Flexible / Discuss Later</option>
                <option value="Under $1,000">Under $1,000</option>
                <option value="$1,000 - $3,000">$1,000 – $3,000</option>
                <option value="$3,000 - $7,000">$3,000 – $7,000</option>
                <option value="$7,000+">$7,000+</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Project Overview & Goals <span className="req">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about your brand, current challenges, key deliverables, and desired launch date..."
              className="form-textarea"
              required
              disabled={status === "submitting"}
            />
          </div>

          <button
            type="submit"
            className="form-submit-btn"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <Loader2 size={18} className="spinner" />
                <span>Transmitting Project Brief...</span>
              </>
            ) : (
              <>
                <span>Submit Project Brief</span>
                <Send size={18} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
