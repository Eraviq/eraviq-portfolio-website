import { ArrowUpRight, Compass, Eye, ShieldCheck, Zap } from "lucide-react";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/button";
import directorImg from "../assets/images/my-portfolio-image1.png";
import { studioConfig } from "../data/studioData";
import { studioMetrics } from "../data/testimonialsData";
import "./AboutPage.css";

const principles = [
  {
    icon: Compass,
    title: "Purposeful Minimalism",
    description:
      "We strip away decorative excess so your brand core resonates with unmistakable clarity and authority.",
  },
  {
    icon: Zap,
    title: "Technical Precision",
    description:
      "Whether delivering scalable vector geometry or responsive code, our craft is engineered to flawless specifications.",
  },
  {
    icon: Eye,
    title: "Cinematic Impact",
    description:
      "Motion, color harmony, and typographic cadence designed to linger in the audience's mind long after first impression.",
  },
  {
    icon: ShieldCheck,
    title: "Enduring Value",
    description:
      "We avoid fleeting gimmicks to build identity systems and digital architectures that maintain relevance for years.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page-root">
      {/* Hero Header */}
      <section className="about-page-hero">
        <div className="page-container">
          <SectionHeader
            badge="WHO WE ARE"
            titlePrefix="The Creative Force Behind"
            titleAccent="ERAVIQ"
            description="An independent studio dedicated to the craft of iconic branding, bespoke digital development, and emotive motion design."
          />
        </div>
      </section>

      {/* Founder & Studio Narrative */}
      <section className="narrative-section">
        <div className="page-container narrative-grid">
          <div className="director-image-card card-blur">
            <div className="director-img-wrap">
              <img
                src={directorImg}
                alt={`${studioConfig.founder} — ${studioConfig.founderRole}`}
                loading="eager"
              />
            </div>
            <div className="director-info-overlay">
              <h3>{studioConfig.founder}</h3>
              <p>{studioConfig.founderRole}</p>
            </div>
          </div>

          <div className="narrative-text-wrap">
            <span className="narrative-subtitle">OUR ORIGIN & MISSION</span>
            <h2>Architecting Distinction in a Distracted World</h2>
            <p className="lead-para">
              Founded by Clement Timothy, <strong>ERAVIQ</strong> was created to bridge the
              gap between high-concept visual art and pragmatic digital engineering.
            </p>
            <p>
              In a digital landscape crowded with repetitive templates, genuine distinction has
              become the rarest and most lucrative asset a business can possess. We treat every
              brand system, custom website, and video sequence as an enduring piece of communication
              designed to captivate, build instant trust, and drive lasting commercial momentum.
            </p>
            <p>
              We operate intentionally without agency bloat. When you partner with ERAVIQ, you collaborate
              directly with experienced senior designers and engineers focused entirely on your objectives.
            </p>

            <div className="narrative-metrics-row">
              {studioMetrics.map((item, i) => (
                <div key={i} className="narrative-stat">
                  <span className="num">{item.metric}</span>
                  <span className="lbl">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Studio Principles */}
      <section className="principles-section">
        <div className="page-container">
          <SectionHeader
            badge="OUR PILLARS"
            titlePrefix="Core Design"
            titleAccent="Principles"
            description="The foundational standards guiding every project we accept at ERAVIQ."
          />

          <div className="principles-grid">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="principle-card card-blur">
                  <div className="principle-icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Strip */}
      <section className="about-cta-section">
        <div className="page-container cta-card card-blur">
          <h2>Ready to redefine your brand presence?</h2>
          <p>
            Discover how our creative studio can elevate your visual identity and web experience.
          </p>
          <div className="cta-action-btns">
            <Button
              to="/contact"
              text="Schedule a Consultation"
              variant="accent"
              size="lg"
              icon={<ArrowUpRight size={18} />}
              iconPosition="right"
            />
            <Button
              to="/projects"
              text="Explore Our Work"
              variant="outline"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
