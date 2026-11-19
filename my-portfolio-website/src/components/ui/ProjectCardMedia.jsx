import { useRef, useState } from "react";
import AsyncImage from "./AsyncImage";
import "./ProjectCardMedia.css";

export default function ProjectCardMedia({ mainImage, thumbnailImage, animated = false, priority = false, title = "" }) {
  const enabled = animated && Boolean(mainImage && thumbnailImage && mainImage !== thumbnailImage);
  const loaded = useRef({ main: false, alternate: false });
  const [ready, setReady] = useState(false);
  const markLoaded = (which) => {
    loaded.current[which] = true;
    if (loaded.current.main && loaded.current.alternate) setReady(true);
  };

  return (
    <div className={`project-card-media${enabled ? " has-alternate" : ""}${enabled && ready ? " is-animated" : ""}`}>
      <AsyncImage
        src={mainImage}
        alt={title}
        className="project-card-media-image project-card-media-main"
        loading={priority ? "eager" : "lazy"}
        onLoad={() => enabled && markLoaded("main")}
      />
      {enabled && <AsyncImage
        src={thumbnailImage}
        alt=""
        aria-hidden="true"
        className="project-card-media-image project-card-media-alternate"
        loading={priority ? "eager" : "lazy"}
        onLoad={() => markLoaded("alternate")}
      />}
    </div>
  );
}
