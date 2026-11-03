import "./LinkCard.css";

/**
 * LinkCard Component
 * Displays a streaming site as a clickable card.
 *
 * @param {object} props
 * @param {string} props.name - Display name of the website
 * @param {string} props.url  - Full URL to open in a new tab
 */
function LinkCard({ name, url }) {
  // Extract the domain from the URL for subtext display
  const getDomain = (urlString) => {
    try {
      const hostname = new URL(urlString).hostname;
      // Remove "www." prefix if present
      return hostname.replace(/^www\./, "");
    } catch {
      return urlString;
    }
  };

  const domain = getDomain(url);

  return (
    <div className="link-card">
      <div className="link-card-content">
        {/* Site name heading */}
        <h3 className="link-card-name">{name}</h3>

        {/* Domain subtext */}
        <p className="link-card-domain">{domain}</p>
      </div>

      {/* Visit button — opens URL in new tab */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="link-card-btn"
      >
        Visit
        <svg
          className="link-card-btn-icon"
          width="14"
          height="14"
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
      </a>
    </div>
  );
}

export default LinkCard;
