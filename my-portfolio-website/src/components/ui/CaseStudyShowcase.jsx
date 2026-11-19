import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, Play, Video, X } from "lucide-react";
import gsap from "gsap";
import AsyncImage from "./AsyncImage";
import "./CaseStudyShowcase.css";

function createMediaItem(item, index) {
  const mediaType = item.mediaType || (item.type === "video" ? "video" : "image");
  const roleLabel = String(item.role || item.type || "supporting").toLowerCase();
  const roleKey = roleLabel.includes("mobile") ? "mobile"
    : roleLabel.includes("tablet") ? "tablet"
      : roleLabel.includes("desktop") ? "desktop"
        : roleLabel.includes("mockup") ? "mockup"
          : roleLabel.includes("cover") ? "cover" : item.type || "supporting";
  return {
    id: item.id || `supporting-${index + 1}`,
    type: roleKey,
    mediaType,
    src: mediaType === "video" ? item.video || item.src : item.image || item.src,
    poster: item.poster || null,
    thumbnail: item.thumbnail || null,
    label: item.label || `Supporting view ${String(index + 1).padStart(2, "0")}`,
    alt: item.alt || `Supporting project visual ${index + 1}`,
  };
}

function MediaVisual({ asset, projectTitle, isTransitioning }) {
  const backdrop =
    asset.mediaType === "video"
      ? asset.poster || asset.thumbnail
      : asset.src;

  if (asset.mediaType === "video") {
    return (
      <>
        {backdrop && (
          <AsyncImage
            className="case-study-showcase-backdrop"
            src={backdrop}
            alt=""
            aria-hidden="true"
            draggable="false"
          />
        )}
        <video
          className="case-study-showcase-media"
          src={asset.src}
          poster={asset.poster || asset.thumbnail || undefined}
          controls={!isTransitioning}
          controlsList="nodownload"
          muted
          playsInline
          preload="metadata"
          aria-label={asset.alt || `${projectTitle} - ${asset.label}`}
          tabIndex={isTransitioning ? -1 : 0}
        />
      </>
    );
  }

  return (
    <>
      <AsyncImage
        className="case-study-showcase-backdrop"
        src={backdrop}
        alt=""
        aria-hidden="true"
        draggable="false"
      />
      <AsyncImage
        className="case-study-showcase-media"
        src={asset.src}
        alt={asset.alt || `${projectTitle} - ${asset.label}`}
        draggable="false"
        loading="eager"
      />
    </>
  );
}

export default function CaseStudyShowcase({ project }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [transition, setTransition] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const transitionId = useRef(0);
  const timelineRef = useRef(null);
  const incomingRef = useRef(null);
  const baseRef = useRef(null);
  const displacementRef = useRef(null);
  const touchStartX = useRef(null);
  const moveLightboxRef = useRef(null);
  const reactId = useId();
  const filterId = `case-study-liquid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const mediaItems = useMemo(() => {
    const mainImage = project.mainImage || project.image;
    const mainMediaType = project.mainMediaType || "image";
    const primary = {
      id: "main-project-artwork",
      type: "main",
      mediaType: mainMediaType,
      src:
        mainMediaType === "video"
          ? project.mainVideo || mainImage
          : mainImage,
      poster: project.mainPoster || null,
      thumbnail: project.mainThumbnail || null,
      label:
        mainMediaType === "video"
          ? "Video preview"
          : project.category === "Web Development"
            ? "Primary screen"
            : "Main artwork",
      alt: project.title,
    };
    const sourceItems =
      project.showcaseImages ||
      (project.gallery || [])
        .filter((image) => image !== mainImage)
        .map((image) => ({ image }));
    const supporting = sourceItems
      .map(createMediaItem)
      .filter((asset) => asset.src && asset.src !== mainImage);

    return [primary, ...supporting];
  }, [project]);

  const supportingItems = mediaItems.slice(1);
  const defaultIndex = Math.max(0, mediaItems.findIndex((asset) => asset.mediaType === "video"));
  const currentAsset =
    mediaItems[transition?.index ?? displayedIndex] || mediaItems[0];
  const service = project.service || project.category;
  const subcategory = String(project.subcategory || "");
  const subcategoryKey = subcategory.toLowerCase();
  const isWebProject = service === "Web Development";
  const visibleSupportingItems = isWebProject ? supportingItems : supportingItems.slice(0, 4);
  const hasMoreSupportingItems = !isWebProject && supportingItems.length > 4;
  const isVideoProject = service === "Video Editing";
  const isMotionProject = service === "Motion Graphics";
  const showcaseKind = isWebProject ? "web"
    : isVideoProject ? "video"
      : isMotionProject ? "motion"
        : subcategoryKey.includes("book") ? "book"
          : subcategoryKey.includes("brand") || subcategoryKey.includes("logo") ? "brand"
            : subcategoryKey.includes("social") ? "social"
              : subcategoryKey.includes("packaging") ? "packaging" : "graphic";
  const showcaseLayout = isWebProject ? "web" : isMotionProject || isVideoProject ? "motion" : "graphic";

  useEffect(() => {
    timelineRef.current?.kill();
    setSelectedIndex(defaultIndex);
    setDisplayedIndex(defaultIndex);
    setTransition(null);
    setLightboxIndex(null);
  }, [mediaItems, defaultIndex]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const beginTransition = (index, mode) => {
    if (!mediaItems[index]) return;

    if (mode === "select") setSelectedIndex(index);
    if (index === displayedIndex && !transition) return;

    if (prefersReducedMotion) {
      setDisplayedIndex(index);
      setTransition(null);
      return;
    }

    setTransition({
      id: ++transitionId.current,
      index,
      mode,
    });
  };

  useLayoutEffect(() => {
    if (!transition) return undefined;

    if (prefersReducedMotion || !incomingRef.current || !displacementRef.current) {
      setDisplayedIndex(transition.index);
      setTransition(null);
      return undefined;
    }

    const isCompact = window.matchMedia("(max-width: 600px)").matches;
    const revealDuration = isCompact ? 0.68 : 0.88;
    const displacementScale = isCompact ? 18 : 36;
    const activeTransition = transition;

    gsap.set([baseRef.current, incomingRef.current], {
      filter: `url(#${filterId})`,
    });
    gsap.set(displacementRef.current, { attr: { scale: 0 } });
    gsap.set(incomingRef.current, {
      clipPath: "circle(0% at 50% 50%)",
      rotation: 1.2,
      scale: 1.045,
      transformOrigin: "50% 50%",
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        setDisplayedIndex(activeTransition.index);
        setTransition((current) =>
          current?.id === activeTransition.id ? null : current
        );
        timelineRef.current = null;
      },
    });

    timelineRef.current = timeline;
    timeline
      .to(
        displacementRef.current,
        {
          attr: { scale: displacementScale },
          duration: isCompact ? 0.2 : 0.26,
          ease: "sine.in",
        },
        0
      )
      .to(
        incomingRef.current,
        {
          clipPath: "circle(150% at 50% 50%)",
          rotation: 0,
          scale: 1,
          duration: revealDuration,
          ease: "power3.out",
        },
        0
      )
      .to(
        displacementRef.current,
        {
          attr: { scale: 0 },
          duration: isCompact ? 0.46 : 0.62,
          ease: "power2.out",
        },
        isCompact ? 0.12 : 0.2
      );

    return () => {
      timeline.kill();
      if (timelineRef.current === timeline) timelineRef.current = null;
    };
  }, [filterId, prefersReducedMotion, transition]);

  const selectAsset = (index, allowDeselect = true) => {
    const nextIndex = allowDeselect && index === selectedIndex && index !== defaultIndex ? defaultIndex : index;
    if (nextIndex === selectedIndex && nextIndex === displayedIndex) return;
    beginTransition(nextIndex, "select");
  };

  const moveLightbox = (direction) => {
    if (lightboxIndex === null || supportingItems.length === 0) return;
    const next = (lightboxIndex + direction + supportingItems.length) % supportingItems.length;
    selectAsset(next + 1, false);
    setLightboxIndex(next);
  };
  moveLightboxRef.current = moveLightbox;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") moveLightboxRef.current?.(-1);
      if (event.key === "ArrowRight") moveLightboxRef.current?.(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, supportingItems.length]);

  const previewAsset = (index, event) => {
    if (
      event.pointerType === "touch" ||
      prefersReducedMotion ||
      index === selectedIndex
    ) {
      return;
    }
    beginTransition(index, "preview");
  };

  const restoreSelectedAsset = () => {
    if (transition?.mode === "select") return;

    if (transition?.mode === "preview" && timelineRef.current) {
      const activeTransitionId = transition.id;
      timelineRef.current.eventCallback("onReverseComplete", () => {
        setTransition((current) =>
          current?.id === activeTransitionId ? null : current
        );
        timelineRef.current = null;
      });
      timelineRef.current.reverse();
      return;
    }

    if (displayedIndex !== selectedIndex) {
      beginTransition(selectedIndex, "return");
    } else if (transition?.mode === "preview") {
      setTransition(null);
    }
  };

  return (
    <section
      className={`case-study-showcase case-study-showcase--${showcaseLayout} case-study-showcase--${showcaseKind}`}
      aria-labelledby="case-study-showcase-title"
    >
      <svg
        className="case-study-showcase-defs"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id={filterId}
            x="-18%"
            y="-18%"
            width="136%"
            height="136%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018"
              numOctaves="1"
              seed="4"
              result="liquid-noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="liquid-noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="case-study-showcase-heading">
        <div>
          <p>Project presentation</p>
          <h2 id="case-study-showcase-title">Project Visual Assets &amp; Artifacts</h2>
        </div>
        {isWebProject && project.liveDemo && (
          <a
            className="case-study-live-demo"
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Live Demo</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>

      <div className={`case-study-showcase-layout case-study-showcase-layout--${showcaseLayout}`}>
        <div className="case-study-showcase-main-column">
          <div
            className={`case-study-showcase-stage${
              currentAsset.mediaType === "video" ? " is-video" : ""
            }`}
            role="group"
            aria-label={`${project.title} main media`}
          >
            <div
              ref={baseRef}
              key={`base-${displayedIndex}`}
              className="case-study-showcase-layer case-study-showcase-layer--base"
              aria-hidden={Boolean(transition)}
              style={transition ? { filter: `url(#${filterId})` } : undefined}
            >
              <MediaVisual
                asset={mediaItems[displayedIndex] || mediaItems[0]}
                projectTitle={project.title}
                isTransitioning={Boolean(transition)}
              />
            </div>
            {transition && (
              <div
                ref={incomingRef}
                key={`incoming-${transition.id}`}
                className="case-study-showcase-layer case-study-showcase-layer--incoming"
                aria-hidden={transition.mode === "preview"}
                style={{ filter: `url(#${filterId})` }}
              >
                <MediaVisual
                  asset={mediaItems[transition.index]}
                  projectTitle={project.title}
                  isTransitioning
                />
              </div>
            )}
            <div className="case-study-showcase-stage-shade" aria-hidden="true" />
            <span className="case-study-showcase-stage-label">
              {currentAsset.label}
            </span>
            {transition && (
              <span className="case-study-showcase-stage-transition" aria-hidden="true">
                <ImageIcon size={15} />
              </span>
            )}
          </div>

          <div className="case-study-showcase-caption">
            <span>{subcategory || service}{project.duration ? ` · ${project.duration}` : ""}</span>
            <strong>{project.title}</strong>
          </div>
        </div>

        {supportingItems.length > 0 && (
          <div
            className={`case-study-showcase-support${isWebProject ? "" : " case-study-showcase-support--collage"}`}
            data-count={Math.min(supportingItems.length, 4)}
            role="group"
            aria-label={`Supporting media for ${project.title}`}
            onPointerLeave={restoreSelectedAsset}
          >
            {visibleSupportingItems.map((asset, index) => {
              const mediaIndex = index + 1;
              const preview =
                asset.thumbnail ||
                asset.poster ||
                (asset.mediaType === "image" ? asset.src : null);

              return (
                <article
                  key={asset.id}
                  className="case-study-showcase-support-card"
                  data-role={asset.type}
                  data-media-type={asset.mediaType}
                >
                  <button
                    type="button"
                    className="case-study-showcase-support-select"
                    aria-label={`${selectedIndex === mediaIndex ? "Deselect" : "Show"} ${asset.label} for ${project.title}`}
                    aria-pressed={selectedIndex === mediaIndex}
                    onPointerEnter={(event) => previewAsset(mediaIndex, event)}
                    onClick={() => selectAsset(mediaIndex)}
                  >
                    <span className="case-study-showcase-support-image">
                      {preview ? (
                        <img src={preview} alt="" aria-hidden="true" loading="lazy" />
                      ) : (
                        <span className="case-study-support-placeholder" aria-hidden="true">
                          <Video size={20} />
                        </span>
                      )}
                      {asset.mediaType === "video" && (
                        <span className="case-study-support-play" aria-hidden="true">
                          <Play size={14} fill="currentColor" />
                        </span>
                      )}
                    </span>
                    <span className="case-study-showcase-support-copy">
                      <span className="case-study-showcase-support-label">{asset.label}</span>
                      <small>{asset.mediaType === "video" ? "Video preview" : "Image"}</small>
                    </span>
                    <ArrowUpRight
                      className="case-study-showcase-support-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    className="case-study-showcase-support-expand"
                    aria-label={`Open ${asset.label} in fullscreen gallery`}
                    onClick={() => { selectAsset(mediaIndex, false); setLightboxIndex(index); }}
                  >
                    <Maximize2 size={15} aria-hidden="true" />
                  </button>
                  {hasMoreSupportingItems && index === 3 && (
                    <button
                      type="button"
                      className="case-study-showcase-more"
                      aria-label={`Open all ${supportingItems.length} supporting images`}
                      onClick={() => { selectAsset(mediaIndex, false); setLightboxIndex(index); }}
                    >
                      +{supportingItems.length - 3} More
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
      {lightboxIndex !== null && supportingItems[lightboxIndex] && (
        <div
          className="case-study-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} media gallery`}
          onClick={(event) => { if (event.target === event.currentTarget) setLightboxIndex(null); }}
          onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = event.changedTouches[0]?.clientX - touchStartX.current;
            if (Math.abs(delta) > 45) moveLightbox(delta < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <button className="case-study-lightbox-close" type="button" aria-label="Close gallery" onClick={() => setLightboxIndex(null)}><X size={22} /></button>
          <button className="case-study-lightbox-nav case-study-lightbox-prev" type="button" aria-label="Previous image" onClick={() => moveLightbox(-1)}><ChevronLeft size={26} /></button>
          <div className="case-study-lightbox-content" key={supportingItems[lightboxIndex].id}>
            {supportingItems[lightboxIndex].mediaType === "video" ? (
              <video src={supportingItems[lightboxIndex].src} poster={supportingItems[lightboxIndex].poster || supportingItems[lightboxIndex].thumbnail || undefined} controls controlsList="nodownload" autoPlay playsInline />
            ) : (
              <img src={supportingItems[lightboxIndex].src} alt={supportingItems[lightboxIndex].alt} />
            )}
            <p>{supportingItems[lightboxIndex].label} <span>{lightboxIndex + 1} / {supportingItems.length}</span></p>
          </div>
          <button className="case-study-lightbox-nav case-study-lightbox-next" type="button" aria-label="Next image" onClick={() => moveLightbox(1)}><ChevronRight size={26} /></button>
        </div>
      )}
    </section>
  );
}
