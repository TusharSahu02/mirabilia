import { useState, useEffect } from "react";
import "./LinkCard.css";

/**
 * LinkCard Component
 * Displays a streaming site as a clickable card with preview image.
 *
 * @param {object} props
 * @param {string} props.name - Display name of the website
 * @param {string} props.url  - Full URL to open in a new tab
 * @param {function} props.onLoad - Callback when card is fully loaded
 */
function LinkCard({ name, url, onLoad }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Notify parent when image is loaded (or failed)
  useEffect(() => {
    if (imgLoaded || imgError) {
      onLoad?.();
    }
  }, [imgLoaded, imgError, onLoad]);

  // Extract the domain from the URL
  const getDomain = (urlString) => {
    try {
      const hostname = new URL(urlString).hostname;
      return hostname.replace(/^www\./, "");
    } catch {
      return urlString;
    }
  };

  const domain = getDomain(url);

  // Favicon from Google's free favicon API
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

  // Screenshot preview from thum.io (free, no API key)
  const previewUrl = `https://image.thum.io/get/width/600/crop/400/wait/5/${url}`;

  // Generate a deterministic gradient color based on the name
  const getGradient = (name) => {
    const gradients = [
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
      "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
    ];
    const index = name.length % gradients.length;
    return gradients[index];
  };

  return (
    <div className="link-card">
      {/* Preview image area */}
      <div className="link-card-preview">
        {!imgError ? (
          <>
            {/* Skeleton shimmer while loading */}
            {!imgLoaded && (
              <div className="link-card-preview-skeleton">
                <div className="skeleton-shimmer"></div>
              </div>
            )}
            <img
              src={previewUrl}
              alt={`Preview of ${name}`}
              className={`link-card-preview-img ${imgLoaded ? "loaded" : ""}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          </>
        ) : (
          <div
            className="link-card-preview-fallback"
            style={{ background: getGradient(name) }}
          >
            <img
              src={faviconUrl}
              alt={`${name} icon`}
              className="link-card-favicon-large"
              onError={(e) => { e.target.style.display = "none"; }}
            />
            <span className="link-card-fallback-name">{name}</span>
          </div>
        )}

        {/* Favicon badge overlay */}
        <div className="link-card-favicon-badge">
          <img
            src={faviconUrl}
            alt=""
            className="link-card-favicon"
            onError={(e) => { e.target.style.display = "none"; }}
          />
        </div>
      </div>

      {/* Content area */}
      <div className="link-card-content">
        <h3 className="link-card-name">{name}</h3>
        <p className="link-card-domain">{domain}</p>
      </div>

      {/* Beautiful Visit button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="link-card-btn"
      >
        <span className="link-card-btn-text">Visit Site</span>
        <span className="link-card-btn-arrow">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </span>
        <span className="link-card-btn-shine"></span>
      </a>
    </div>
  );
}

export default LinkCard;
