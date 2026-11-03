import "./SkeletonCard.css";

/**
 * SkeletonCard Component
 * Displays a loading placeholder that mimics the LinkCard structure
 */
function SkeletonCard() {
  return (
    <div className="skeleton-card">
      {/* Preview area skeleton */}
      <div className="skeleton-preview">
        <div className="skeleton-shimmer"></div>
      </div>

      {/* Content area skeleton */}
      <div className="skeleton-content">
        <div className="skeleton-line skeleton-line-title">
          <div className="skeleton-shimmer"></div>
        </div>
        <div className="skeleton-line skeleton-line-subtitle">
          <div className="skeleton-shimmer"></div>
        </div>
      </div>

      {/* Button skeleton */}
      <div className="skeleton-button">
        <div className="skeleton-shimmer"></div>
      </div>
    </div>
  );
}

export default SkeletonCard;
