import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "./ui/button";
import "./StudioHero.css";

export default function StudioHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    if (!hero) return undefined;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (motionPreference.matches) return undefined;

    const context = gsap.context(() => {
      const introItems = gsap.utils.toArray(
        hero.querySelectorAll(
          '[data-hero-motion="eyebrow"], [data-hero-motion="description"], [data-hero-motion="statement"], [data-hero-motion="actions"], [data-hero-motion="showcase"]',
        ),
      );
      const orbit = hero.querySelector(".studio-hero-orbit");
      const dot = hero.querySelector(".studio-hero-orbit span");
      const title = hero.querySelector(".studio-hero-title");

      gsap.set(introItems, { autoAlpha: 0, y: 22 });
      gsap.set(title, {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        clearProps: "visibility",
      });
      gsap
        .timeline({ defaults: { ease: "power2.out" } })
        .to(introItems, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1 });

      gsap.to(orbit, {
        rotation: 360,
        duration: 90,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
      gsap.to(dot, {
        rotation: -360,
        duration: 24,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 0.85)}`,
            scrub: true,
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          title,
          { scale: 1, autoAlpha: 1, transformOrigin: "left center" },
          {
            scale: 0.88,
            autoAlpha: 0.78,
            transformOrigin: "left center",
            ease: "none",
            immediateRender: false,
          },
          0,
        )
        .to(hero, { "--studio-hero-bg-next": "#01DCC8", ease: "none" }, 0);
    }, hero);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="studio-hero"
      aria-labelledby="studio-hero-title"
      data-hero-scroll-root
    >
      <div className="studio-hero-grid" aria-hidden="true" />
      <div className="studio-hero-orbit" aria-hidden="true">
        <span />
      </div>
      <div className="studio-hero-content" data-hero-motion="content">
        <p className="studio-hero-eyebrow" data-hero-motion="eyebrow">
          Independent Creative Studio <span>— Nigeria · Worldwide</span>
        </p>
        <div className="studio-hero-heading-row">
          <h1
            id="studio-hero-title"
            className="studio-hero-title"
            data-hero-motion="title"
          >
            ERAVIQ
          </h1>
          <p className="studio-hero-description" data-hero-motion="description">
            Helping businesses build memorable brands through strategic design,
            creative visuals and modern web experiences.
          </p>
        </div>
        <div className="studio-hero-lower-row">
          <p className="studio-hero-statement" data-hero-motion="statement">
            Designing brands
            <br />
            that stand apart.
          </p>
          <div className="studio-hero-actions" data-hero-motion="actions">
            <Button
              to="/projects"
              text="Explore Portfolio"
              variant="accent"
              size="lg"
              icon={<ArrowUpRight size={18} />}
              iconPosition="right"
            />
            <Button
              to="/contact"
              text="Start a Project"
              variant="outline"
              size="lg"
            />
          </div>
        </div>
      </div>
      <div
        className="studio-hero-showcase"
        data-hero-motion="showcase"
        aria-label="Space reserved for featured studio work"
      >
        <span>Selected work</span>
        <span className="studio-hero-showcase-line" aria-hidden="true" />
        <span>Scroll to Explore</span>
      </div>
    </section>
  );
}
