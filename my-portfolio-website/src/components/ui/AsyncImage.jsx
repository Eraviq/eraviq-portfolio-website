import { useEffect, useRef, useState } from "react";

export default function AsyncImage({ className = "", src, alt = "", loading = "lazy", onLoad, onError, ...props }) {
  const imageRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) setStatus("ready");

    const retryImage = () => {
      if (imageRef.current && imageRef.current.naturalWidth === 0) {
        setStatus("loading");
        imageRef.current.src = src;
      }
    };
    window.addEventListener("online", retryImage);
    return () => window.removeEventListener("online", retryImage);
  }, [src]);

  return (
    <img
      {...props}
      ref={imageRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={`async-image${className ? ` ${className}` : ""} is-${status}`}
      onLoad={(event) => { setStatus("ready"); onLoad?.(event); }}
      onError={(event) => { setStatus("failed"); onError?.(event); }}
    />
  );
}
