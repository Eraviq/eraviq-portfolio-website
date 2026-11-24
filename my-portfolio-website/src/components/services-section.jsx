import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "../hooks/reveal";
import SectionHeader from "./ui/SectionHeader";
import ServiceStoryCard, { STORY_CARD_RESET } from "./ui/ServiceStoryCard";
import ContactForm from "./ui/ContactForm";
import { services } from "../data/servicesData";
import "./service-section.css";

/** Scroll distance (in viewport heights) spent on each card. */
const SCROLL_VH_PER_CARD = 0.8;

const pad = (n) => String(n).padStart(2, "0");

export function ServicesSection({ serviceRef, showForm = true }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const stage = stageRef.current;
    const bar = barRef.current;
    const count = countRef.current;
    if (!section || !stage || !bar || !count) return undefined;

    const slides = gsap.utils.toArray(".service-story-slide", stage);
    const last = slides.length - 1;
    if (last < 1) return undefined;

    const media = gsap.matchMedia();

    // With reduced motion the section stays a plain, readable grid of cards.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      section.classList.add("is-story");

      // Motion tuning lives in CSS (--story-*), next to the breakpoints.
      const token = (name) =>
        parseFloat(getComputedStyle(section).getPropertyValue(name)) || 0;

      // dir = +1 → lower-right (entry), -1 → lower-left (exit)
      const offstage = (dir, scaleToken) => ({
        xPercent: () => dir * token("--story-shift"),
        yPercent: () => token("--story-rise"),
        rotation: () => dir * token("--story-tilt"),
        scale: () => token(scaleToken),
        autoAlpha: 0,
      });
      const centre = {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        scale: 1,
        autoAlpha: 1,
      };

      gsap.set(slides, offstage(1, "--story-scale-in"));
      gsap.set(slides[0], centre);

      let active = 0;
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: () => `top top+=${token("--story-safe-top")}`,
          end: () => `+=${last * window.innerHeight * SCROLL_VH_PER_CARD}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.6,
          snap: {
            snapTo: 1 / last,
            duration: { min: 0.2, max: 0.6 },
            delay: 0.1,
            ease: "power2.inOut",
          },
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
            const index = Math.round(self.progress * last);
            if (index === active) return;
            slides[active]
              .querySelector(".story-card")
              ?.dispatchEvent(new CustomEvent(STORY_CARD_RESET));
            active = index;
            count.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
          },
        },
      });

      slides.forEach((slide, index) => {
        if (index > 0) {
          timeline.fromTo(
            slide,
            offstage(1, "--story-scale-in"),
            {
              ...centre,
              duration: 1,
              ease: "power2.out",
              immediateRender: false,
            },
            index - 1,
          );
        }
        if (index < last) {
          timeline.to(
            slide,
            {
              ...offstage(-1, "--story-scale-out"),
              duration: 1,
              ease: "power2.in",
            },
            index,
          );
        }
      });

      /* Atmosphere: transforms and opacity only (compositor-friendly).
         Each card change = one 1-unit timeline segment, so the light leans
         toward the incoming card mid-transition and settles behind the new
         active card; the wide drift light travels across the whole story. */
      const drift = stage.querySelector(".atmo-drift");
      const glow = stage.querySelector(".atmo-glow");
      const floor = stage.querySelector(".atmo-floor");
      const atmosphere = [drift, glow, floor].filter(Boolean);

      if (atmosphere.length === 3) {
        timeline.fromTo(
          drift,
          { xPercent: -22, yPercent: -8 },
          { xPercent: 22, yPercent: 8, duration: last, ease: "none" },
          0,
        );
        for (let i = 0; i < last; i += 1) {
          timeline
            .to(
              glow,
              {
                xPercent: 10,
                yPercent: 7,
                scale: 0.9,
                opacity: 0.65,
                duration: 0.5,
                ease: "sine.inOut",
              },
              i,
            )
            .to(
              glow,
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: "sine.inOut",
              },
              i + 0.5,
            )
            .to(
              floor,
              {
                opacity: 0.35,
                scaleX: 0.85,
                duration: 0.5,
                ease: "sine.inOut",
              },
              i,
            )
            .to(
              floor,
              { opacity: 1, scaleX: 1, duration: 0.5, ease: "sine.inOut" },
              i + 0.5,
            );
        }
      }

      return () => {
        section.classList.remove("is-story");
        gsap.set(bar, { scaleX: 0 });
        gsap.set([...slides, ...atmosphere], { clearProps: "all" });
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      className="service-section"
      ref={(node) => {
        sectionRef.current = node;
        if (serviceRef) serviceRef.current = node;
      }}
      aria-label="ERAVIQ Studio Services"
    >
      <div className="service-container">
        <Reveal animation="animate-slide-up" threshold={0.15}>
          <SectionHeader
            badge="WHAT WE DO"
            titlePrefix="Specialized"
            titleAccent="Creative"
            titleSuffix="Services"
            description="We build comprehensive brand identities, cutting-edge web platforms, cinematic video edits, and motion graphic systems tailored to your ambitions."
          />
        </Reveal>

        <div className="service-story-stage" ref={stageRef}>
          {/* Ambient lighting: driven by the same scrubbed timeline as the cards */}
          <div className="service-atmosphere" aria-hidden="true">
            <span className="atmo-drift" />
            <span className="atmo-glow" />
            <span className="atmo-floor" />
          </div>

          {services.map((service) => (
            <div className="service-story-slide" key={service.id}>
              <ServiceStoryCard service={service} />
            </div>
          ))}

          <div className="service-story-hud" aria-hidden="true">
            <span className="service-story-count" ref={countRef}>
              {`01 / ${pad(services.length)}`}
            </span>
            <div className="service-story-progress">
              <span ref={barRef} />
            </div>
          </div>
        </div>

        {showForm && (
          <Reveal animation="animate-fade-in" threshold={0.07}>
            <div className="service-form-wrapper">
              <ContactForm
                title="Initiate a Creative Project"
                subtitle="Select your required service and tell us what you are aiming to achieve."
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// Retain legacy naming export for backwards compatibility
export const ServicSection = ServicesSection;
export default ServicesSection;
