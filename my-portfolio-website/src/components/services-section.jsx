import { Palette, Zap, Star, CheckCircle } from "lucide-react";
import sendMessage from "../utils/openWhatsapp";
import { Reveal } from "../hooks/reveal";
import Button from "./ui/button";
import "./service-section.css";
import { useState } from "react";

const CircleCheck = CheckCircle;
const services = [
  {
    icon: Palette,
    title: "Brand Identity Design",
    description:
      "Complete brand identity packages including logos, color schemes, typography, and brand guidelines.",
    features: [
      "Logo Design",
      "Color Palette",
      "Typography",
      "Brand Guidelines",
    ],
    popular: false,
  },
  {
    icon: Zap,
    title: "Graphic Design",
    description:
      "Professional graphic design services for all your marketing and promotional needs.",
    features: [
      "Print Design",
      "Digital Graphics",
      "Marketing Materials",
      "Social Media Assets",
    ],
    popular: true,
  },
  {
    icon: Star,
    title: "Premium Package",
    description:
      "Complete design solution with ongoing support and unlimited revisions.",
    features: [
      "Everything Included",
      "Priority Support",
      "Unlimited Revisions",
      "Fast Delivery",
    ],
    popular: false,
  },
];
export function ServicSection({ serviceRef }) {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("submitting");

    const formData = new FormData(e.target);
    formData.append("access_key", "20269b86-ccc0-4afb-8a91-11c6555c41e1");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");

        e.target.reset();

        setTimeout(() => {
          setStatus("idle");
        }, 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission fail :", error);
      setStatus("error");
    }
  };

  return (
    <section className="service-section">
      {/* {console.log(window.innerWidth)} */}
      <div className="service-container">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <div className="service-info">
            <h1>
              My <span> Services</span>
            </h1>
            <p>
              Professional graphic design services tailored to elevate your
              brand and create lasting impressions.
            </p>
          </div>
        </Reveal>

        <div className="section-grid">
          {services.map((service, i) => {
            const Icon = service?.icon;
            return (
              <Reveal
                animation="animate-scale-in"
                threshold={0.08}
                delay={`${i * 0.1}s`}
                key={service.title}
              >
                {i == 1 ? (
                  <div key={service.title} className="badge-position">
                    <div className="service-card-border card-blur">
                      {service.popular && (
                        <div className="popular-cont">
                          <p className="popular">Most Popular</p>
                        </div>
                      )}
                      <div className="service-icon-container ">
                        {Icon && <Icon className="service-icon" />}
                      </div>
                      <h2>{service.title}</h2>
                      <p className="service-des">{service.description}</p>
                      {/* <div className="service-feature"> */}
                      {service.features.map((features) => (
                        <div className="service-feature" key={features}>
                          <CircleCheck className="checkicon" />
                          <p>{features}</p>
                        </div>
                      ))}
                      {/* </div> */}
                      <Button
                        text="Get Started"
                        variant="accent"
                        mtop="mtop"
                        padding="g-padding"
                        onClick={() => sendMessage()}
                      />
                    </div>
                  </div>
                ) : (
                  <div key={service.title} className="service-card card-blur">
                    <div className="service-icon-container ">
                      {Icon && <Icon className="service-icon" />}
                    </div>
                    <h2>{service.title}</h2>
                    <p className="service-des">{service.description}</p>
                    {/* <div className="service-feature"> */}
                    {service.features.map((features) => (
                      <div className="service-feature" key={features}>
                        <CircleCheck className="checkicon" />
                        <p>{features}</p>
                      </div>
                    ))}
                    {/* </div> */}

                    <Button
                      text="Get Started"
                      variant="primary"
                      mtop="mtop"
                      padding="g-padding"
                      onClick={() => sendMessage()}
                    />
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal animation="animate-fade-in" threshold={0.07}>
          <div className="service-contact-card" ref={serviceRef}>
            <div className="service-contact-info">
              <h2>Start Your Project</h2>
              <p>
                Ready to bring your vision to life? Get in touch and let's
                create something amazing together.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="service-contact-form">
              <div className="input-name-email">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="input-name"
                    id="name"
                    required
                    disabled={status === "submitting"}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="input-email"
                    id="email"
                    required
                    disabled={status === "submitting"}
                  />
                </div>
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={4}
                  id="text"
                  required
                  disabled={status === "submitting"}
                />
              </div>
              <Button
                type="submit"
                text="Get Started"
                variant="primary"
                fwidth="f-width"
                mtop="mtop"
                padding="g-padding"
                loadingText="Sending..."
                loading={status === "submitting"}
              />

              {status === "success" && (
                <p className="success-msg">
                  Message sent successfully! I'll get back to you shortly.
                </p>
              )}
              {status === "error" && (
                <p className="error-msg">
                  Something went wrong. please try again.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
