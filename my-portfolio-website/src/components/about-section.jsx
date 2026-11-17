import { Link } from "react-router-dom";
import { Reveal } from "../hooks/reveal";
import {
  Palette,
  Code,
  Layers,
  Sparkles,
  Film,
  ArrowUpRight,
} from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import { studioMetrics } from "../data/testimonialsData";
import "./about-section.css";

const disciplines = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Sculpting iconic logo systems, typography, color architecture, and brand standards that command market respect.",
  },
  {
    icon: Layers,
    title: "Graphic Design",
    description:
      "High-impact marketing collateral, packaging design, editorial layouts, and outdoor brand presence.",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Modern React platforms with smooth GSAP animations, optimized performance, and responsive architecture.",
  },
  {
    icon: Film,
    title: "Video Editing",
    description:
      "Cinematic commercials, promotional cutdowns, pristine color grading, and broadcast sound design.",
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    description:
      "Captivating kinetic typography, animated brand reveals, explainer graphics, and broadcast templates.",
  },
];

export function AboutSection({ aboutRef }) {
  return (
    <section
      className="about-section"
      ref={aboutRef}
      aria-label="About ERAVIQ Studio"
    >
      <Reveal animation="animate-slide-up" threshold={0.15}>
        <SectionHeader
          badge="OUR PHILOSOPHY"
          titlePrefix="About"
          titleAccent="ERAVIQ"
          titleSuffix="Studio"
          description="We are a multidisciplinary creative studio driven by the belief that design should be purposeful, distinctive, and built to stand the test of time."
        />
      </Reveal>

      {/* Studio Narrative */}
      <Reveal animation="animate-fade-in" threshold={0.1}>
        <div className="about-story-card card-blur">
          <div className="story-content">
            <h3>Crafting Distinction Since 2021</h3>
            <p>
              Led by Creative Director Clement Timothy, <strong>ERAVIQ</strong>{" "}
              unites artistic audacity with technical excellence. We operate as
              agile creative partners for forward-thinking founders,
              fast-scaling startups, and modern businesses who understand that
              strong visual culture is a primary competitive advantage.
            </p>
            <div className="story-cta-row">
              <Link to="/about" className="link-story-more">
                <span>Read Full Studio Story</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Studio Disciplines */}
      <div className="grid-card-container">
        {disciplines.map((item, i) => {
          const Icon = item.icon;
          return (
            <Reveal
              animation="animate-scale-in"
              threshold={0.08}
              delay={`${i * 0.08}s`}
              key={item.title}
            >
              <div className="card card-blur discipline-card">
                <div className="card-icon-container">
                  {Icon && <Icon className="card-icon" size={24} />}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Metrics Banner */}
      <Reveal animation="animate-fade-in" threshold={0.07}>
        <div className="stat-container">
          {studioMetrics.map((item, idx) => (
            <div className="stat" key={idx}>
              <span className="stat-number">{item.metric}</span>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// Retain legacy naming export for backwards compatibility
export const AboutSession = AboutSection;
export default AboutSection;
