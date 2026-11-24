import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, RotateCcw, RotateCw } from "lucide-react";
import gsap from "gsap";
import sendWhatsAppMessage from "../../utils/whatsapp";
import "./ServiceStoryCard.css";

/** The section dispatches this on a card that has left the centre, so it flips back to its front. */
export const STORY_CARD_RESET = "story-card:reset";

const HIGHLIGHT_COUNT = 4;
const CURL_ORIGIN = { x: 94, y: 6 }; // % of the card: where the page-curl sits
const BADGE_INSET_LEFT = 24; // keep in sync with .story-card__badge { left }
const BADGE_INSET_RIGHT = 76; // keeps the badge clear of the page-curl

const reducedMotionQuery = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)");

const clampPercent = (value) => Math.min(100, Math.max(0, value));

/* ------------------------------------------------------------------ */
/* Animated "Signature Service" badge (restored from the original card) */
/* ------------------------------------------------------------------ */
function SignatureBadge() {
  const badgeRef = useRef(null);

  useEffect(() => {
    const el = badgeRef.current;
    const card = el?.parentElement;
    if (!el || !card) return undefined;

    const motion = reducedMotionQuery();
    let tween;

    const build = () => {
      tween?.kill();
      const travel = Math.max(
        0,
        card.clientWidth - el.offsetWidth - BADGE_INSET_LEFT - BADGE_INSET_RIGHT,
      );
      gsap.set(el, { x: travel });
      if (motion.matches || !travel) return;
      tween = gsap.fromTo(
        el,
        { x: travel },
        { x: 0, duration: 5, ease: "sine.inOut", repeat: -1, yoyo: true },
      );
    };

    build();
    const observer = new ResizeObserver(build);
    observer.observe(card);
    motion.addEventListener("change", build);

    return () => {
      tween?.kill();
      observer.disconnect();
      motion.removeEventListener("change", build);
    };
  }, []);

  return (
    <span
      ref={badgeRef}
      className="story-card__badge"
      aria-label="Signature Service"
    >
      Signature Service
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */
export default function ServiceStoryCard({ service }) {
  const [flipped, setFlipped] = useState(false);
  const [discovered, setDiscovered] = useState(false);

  const rootRef = useRef(null);
  const surfaceRef = useRef(null);
  const frontRef = useRef(null);
  const backRef = useRef(null);
  const rippleRef = useRef(null);

  const originRef = useRef(CURL_ORIGIN);
  const refocusRef = useRef(false);
  const previousFlipped = useRef(false);
  const timelineRef = useRef(null);

  const requestFlip = useCallback((point) => {
    originRef.current = point || CURL_ORIGIN;
    refocusRef.current = !!rootRef.current?.contains(document.activeElement);
    setDiscovered(true);
    setFlipped((value) => !value);
  }, []);

  /* Flip back when the story scrolls this card out of the centre. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reset = () => {
      originRef.current = CURL_ORIGIN;
      refocusRef.current = false;
      setFlipped(false);
    };
    root.addEventListener(STORY_CARD_RESET, reset);
    return () => root.removeEventListener(STORY_CARD_RESET, reset);
  }, []);

  /* The liquid morph: the incoming face is revealed through an expanding
     circle that starts where the user clicked, while the surface squashes
     and springs back and a ripple ring travels outward. */
  useEffect(() => {
    const front = frontRef.current;
    const back = backRef.current;
    const surface = surfaceRef.current;
    const ripple = rippleRef.current;
    if (!front || !back || !surface || !ripple) return;

    // Only the visible face is reachable by keyboard / assistive tech.
    front.inert = flipped;
    back.inert = !flipped;

    if (previousFlipped.current === flipped) return;
    previousFlipped.current = flipped;

    const incoming = flipped ? back : front;
    const outgoing = flipped ? front : back;
    const reveal = incoming.querySelectorAll("[data-reveal]");
    const { x, y } = originRef.current;

    timelineRef.current?.kill();

    const settle = () => {
      gsap.set(reveal, { clearProps: "all" });
      gsap.set(incoming, { clearProps: "clipPath,zIndex,filter,scale" });
      gsap.set(incoming, { autoAlpha: 1 });
      gsap.set(outgoing, { clearProps: "zIndex,filter,scale,clipPath" });
      gsap.set(outgoing, { autoAlpha: 0 });
      gsap.set(surface, { clearProps: "transform" });
      gsap.set(ripple, { autoAlpha: 0 });
    };

    gsap.set(incoming, {
      autoAlpha: 1,
      zIndex: 2,
      clipPath: `circle(0% at ${x}% ${y}%)`,
    });
    gsap.set(outgoing, { zIndex: 1 });

    if (refocusRef.current) {
      incoming
        .querySelector(".story-card__curl")
        ?.focus({ preventScroll: true });
    }

    if (reducedMotionQuery().matches) {
      settle();
      return;
    }

    gsap.set(ripple, { left: `${x}%`, top: `${y}%`, scale: 0, autoAlpha: 0.9 });

    timelineRef.current = gsap
      .timeline({ onComplete: settle })
      .to(surface, { scaleX: 0.975, scaleY: 1.02, duration: 0.2, ease: "power2.out" }, 0)
      .to(surface, { scaleX: 1, scaleY: 1, duration: 1, ease: "elastic.out(1, 0.45)" }, 0.2)
      .to(
        incoming,
        { clipPath: `circle(150% at ${x}% ${y}%)`, duration: 0.8, ease: "power3.inOut" },
        0,
      )
      .to(
        outgoing,
        { scale: 0.96, autoAlpha: 0, filter: "blur(4px)", duration: 0.55, ease: "power2.in" },
        0.12,
      )
      .to(ripple, { scale: 30, autoAlpha: 0, duration: 0.9, ease: "power2.out" }, 0)
      .fromTo(
        reveal,
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" },
        0.3,
      );
  }, [flipped]);

  useEffect(() => () => timelineRef.current?.kill(), []);

  if (!service) return null;

  const Icon = service.icon;
  const highlights = (
    service.highlights?.length ? service.highlights : service.deliverables || []
  ).slice(0, HIGHLIGHT_COUNT);
  const deliverables = service.deliverables || [];
  const process = service.process || [];
  const tools = service.tools || [];

  const handleCardClick = (event) => {
    if (event.target.closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    const rect = surfaceRef.current.getBoundingClientRect();
    requestFlip({
      x: clampPercent(((event.clientX - rect.left) / rect.width) * 100),
      y: clampPercent(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  const handleWhatsApp = () =>
    sendWhatsAppMessage(
      `Hello ERAVIQ! I would like to inquire about your "${service.title}" services.`,
    );

  return (
    <article
      ref={rootRef}
      className="story-card"
      data-flipped={flipped}
      data-featured={service.popular || undefined}
      data-discovered={discovered || undefined}
      onClick={handleCardClick}
    >
      {service.popular && <SignatureBadge />}

      <div ref={surfaceRef} className="story-card__surface">
        {/* ---------------------------- FRONT ---------------------------- */}
        <div
          ref={frontRef}
          className="story-card__face story-card__front"
          aria-hidden={flipped}
        >
          <button
            type="button"
            className="story-card__curl"
            onClick={() => requestFlip()}
            aria-expanded={flipped}
            aria-label={`Show deliverables, workflow and tools for ${service.title}`}
          >
            <RotateCw size={18} aria-hidden="true" />
          </button>
          <span className="story-card__hint" aria-hidden="true">
            Explore
          </span>

          <div className="story-card__icon" data-reveal>
            {Icon && <Icon size={24} aria-hidden="true" />}
          </div>

          <div className="story-card__body">
            <div data-reveal>
              <h3 className="story-card__title">{service.title}</h3>
              <p className="story-card__tagline">{service.tagline}</p>
              <p className="story-card__desc">{service.description}</p>
            </div>

            <ul className="story-card__highlights" data-reveal>
              {highlights.map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="story-card__actions" data-reveal>
            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="story-card__btn story-card__btn--primary"
            >
              <span>Book Consultation</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="story-card__btn story-card__btn--ghost"
              onClick={handleWhatsApp}
              aria-label={`Inquire about ${service.title} on WhatsApp`}
            >
              Quick Chat
            </button>
          </div>
        </div>

        {/* ----------------------------- BACK ---------------------------- */}
        <div
          ref={backRef}
          className="story-card__face story-card__back"
          aria-hidden={!flipped}
        >
          <button
            type="button"
            className="story-card__curl"
            onClick={() => requestFlip()}
            aria-expanded={flipped}
            aria-label={`Back to ${service.title} overview`}
          >
            <RotateCcw size={18} aria-hidden="true" />
          </button>
          <span className="story-card__hint" aria-hidden="true">
            Back
          </span>

          <header className="story-card__back-head" data-reveal>
            <span className="story-card__eyebrow">Inside the craft</span>
            <h3 className="story-card__back-title">{service.title}</h3>
          </header>

          <div className="story-card__scroll">
            {deliverables.length > 0 && (
              <section data-reveal>
                <h4 className="story-card__label">Deliverables</h4>
                <ul className="story-card__checks">
                  {deliverables.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {process.length > 0 && (
              <section data-reveal>
                <h4 className="story-card__label">Process</h4>
                <ol className="story-card__steps">
                  {process.map((step, index) => (
                    <li key={step}>
                      <span className="story-card__step-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {tools.length > 0 && (
              <section data-reveal>
                <h4 className="story-card__label">Tools</h4>
                <ul className="story-card__chips">
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <span ref={rippleRef} className="story-card__ripple" aria-hidden="true" />
      </div>
    </article>
  );
}
