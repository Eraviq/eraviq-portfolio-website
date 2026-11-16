import { useEffect, useState } from "react";
import logo from "../../assets/images/Logo.png";
import graphicArtwork from "../../assets/images/work-image1.png";
import brandArtwork from "../../assets/images/gallery-image1.png";
import "./PageLoader.css";

const showcaseAssets = [logo, graphicArtwork, brandArtwork];

function preloadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    let settled = false;
    const finish = async () => {
      if (settled) return;
      settled = true;
      if (typeof image.decode === "function") {
        await image.decode().catch(() => {});
      }
      resolve();
    };

    image.onload = finish;
    image.onerror = resolve;
    image.src = src;

    if (image.complete) finish();
  });
}

export default function PageLoader({ routeReady, onComplete }) {
  const [logoReady, setLogoReady] = useState(false);
  const [artworkReady, setArtworkReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [unavailableAssets, setUnavailableAssets] = useState({});
  const isExiting = routeReady && introComplete;

  useEffect(() => {
    let cancelled = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let delayTimer;
    const minimumLogoReveal = new Promise((resolve) => {
      delayTimer = window.setTimeout(resolve, reducedMotion ? 0 : 620);
    });

    Promise.all([
      Promise.all(showcaseAssets.map(preloadImage)),
      minimumLogoReveal,
    ]).then(() => {
      if (!cancelled) setArtworkReady(true);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(delayTimer);
    };
  }, []);

  const handleScreenAnimationEnd = (event) => {
    if (event.target === event.currentTarget && event.animationName === "loader-exit") {
      onComplete();
    }
  };

  const handleServiceAnimationEnd = (event) => {
    if (event.animationName === "loader-service-reveal") setIntroComplete(true);
  };

  return (
    <div
      className={`page-loader-screen${isExiting ? " is-exiting" : ""}`}
      role="status"
      aria-label="Introducing ERAVIQ Creative Studio"
      aria-live="polite"
      onAnimationEnd={handleScreenAnimationEnd}
    >
      <div className="loader-ambient-glow" aria-hidden="true" />
      <div className="loader-light-sweep" aria-hidden="true" />

      <div
        className={`loader-composition${logoReady ? " is-logo-ready" : ""}${
          artworkReady ? " is-artwork-ready" : ""
        }`}
      >
        <figure
          className={`loader-work-card loader-work-card--graphic${
            unavailableAssets[0] ? " is-unavailable" : ""
          }`}
          aria-label="Graphic design and print portfolio work"
        >
          <img
            src={graphicArtwork}
            alt="ERAVIQ graphic design and print work"
            onError={() => setUnavailableAssets((current) => ({ ...current, 0: true }))}
          />
          <figcaption>Graphic design</figcaption>
        </figure>

        <div className="loader-brand-lockup">
          <img
            className={`loader-logo${logoReady ? " is-ready" : ""}`}
            src={logo}
            alt="ERAVIQ"
            onLoad={() => setLogoReady(true)}
            onError={() => setLogoReady(true)}
          />
          <p className="loader-descriptor">Independent creative studio</p>
        </div>

        <figure
          className={`loader-work-card loader-work-card--brand${
            unavailableAssets[1] ? " is-unavailable" : ""
          }`}
          aria-label="Brand identity portfolio work"
        >
          <img
            src={brandArtwork}
            alt="ERAVIQ brand identity and packaging design work"
            onError={() => setUnavailableAssets((current) => ({ ...current, 1: true }))}
          />
          <figcaption>Brand identity</figcaption>
        </figure>

        <p className="loader-service-line" onAnimationEnd={handleServiceAnimationEnd}>
          <span>Branding</span>
          <i aria-hidden="true" />
          <span>Web development</span>
          <i aria-hidden="true" />
          <span>Motion &amp; visual design</span>
        </p>
      </div>
    </div>
  );
}
