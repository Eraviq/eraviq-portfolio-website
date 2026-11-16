import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Image as ImageIcon, Play, Video } from "lucide-react";
import gsap from "gsap";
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
          <img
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
      <img
        className="case-study-showcase-backdrop"
        src={backdrop}
        alt=""
        aria-hidden="true"
        draggable="false"
      />
      <img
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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const transitionId = useRef(0);
  const timelineRef = useRef(null);
  const incomingRef = useRef(null);
  const baseRef = useRef(null);
  const displacementRef = useRef(null);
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
  const currentAsset =
    mediaItems[transition?.index ?? displayedIndex] || mediaItems[0];
  const service = project.service || project.category;
  const subcategory = String(project.subcategory || "");
  const subcategoryKey = subcategory.toLowerCase();
  const isWebProject = service === "Web Development";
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

  const selectAsset = (index) => {
    if (index === selectedIndex && index === displayedIndex) return;
    beginTransition(index, "select");
  };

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
            className="case-study-showcase-support"
            role="group"
            aria-label={`Supporting media for ${project.title}`}
            onPointerLeave={restoreSelectedAsset}
          >
            {supportingItems.map((asset, index) => {
              const mediaIndex = index + 1;
              const preview =
                asset.thumbnail ||
                asset.poster ||
                (asset.mediaType === "image" ? asset.src : null);

              return (
                <button
                  type="button"
                  key={asset.id}
                  className="case-study-showcase-support-card"
                  data-role={asset.type}
                  data-media-type={asset.mediaType}
                  aria-label={`Show ${asset.label} for ${project.title}`}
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
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
