import { useState, useEffect, useCallback, useRef } from "react";
import { CATEGORIES, TOTAL_TOOLS_COUNT } from "../data/toolsCatalog";
import "./SplashScreen.css";

const SPLASH_HOLD_MS = 1100;
const SPLASH_EXIT_MS = 380;
const SPLASH_SEEN_KEY = "mirabilia_splash_seen_v1";

function shouldSkipSplash() {
  if (typeof window === "undefined") return true;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function DiamondStar({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5 14.9 9.1 22.5 12 14.9 14.9 12 22.5 9.1 14.9 1.5 12 9.1 9.1Z"
        fill="#EC7420"
        stroke="#171E3F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RegistrationMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 14V2h12" />
      <circle cx="9" cy="9" r="2.2" />
    </svg>
  );
}

export default function SplashScreen() {
  const [visible, setVisible] = useState(() => !shouldSkipSplash());
  const [exiting, setExiting] = useState(false);
  const dismissedRef = useRef(false);
  const exitTimerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, SPLASH_EXIT_MS);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const holdTimer = window.setTimeout(dismiss, SPLASH_HOLD_MS);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(holdTimer);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      className={`splash-overlay ${exiting ? "is-exiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mirabilia loading screen"
      onClick={dismiss}
    >
      <div className="jali-strip splash-jali-edge is-top" aria-hidden="true" />

      <div className="splash-stage">
        <RegistrationMark className="splash-reg-mark is-tl" />
        <RegistrationMark className="splash-reg-mark is-tr" />
        <RegistrationMark className="splash-reg-mark is-br" />
        <RegistrationMark className="splash-reg-mark is-bl" />

        {/* Pointed-ogee arch illustration with rising sun & Varanasi ghat horizon */}
        <div className="splash-arch-frame" aria-hidden="true">
          <svg
            className="splash-arch-svg"
            viewBox="0 0 360 300"
            fill="none"
          >
            <defs>
              <linearGradient
                id="splash-sandhya-sky"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#D9682B" />
                <stop offset="38%" stopColor="#EE914E" />
                <stop offset="72%" stopColor="#FABA70" />
                <stop offset="100%" stopColor="#FDE3B8" />
              </linearGradient>
              <pattern
                id="splash-sandhya-dots"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(28)"
              >
                <circle
                  cx="2"
                  cy="2"
                  r="0.95"
                  fill="#171E3F"
                  fillOpacity="0.16"
                />
              </pattern>
              <clipPath id="splash-ogee-clip">
                <path d="M22 288V148C22 86 98 48 180 12c82 36 158 74 158 136v140Z" />
              </clipPath>
            </defs>

            {/* Hard print-misregistration offset shadow */}
            <path
              d="M28 294V154C28 92 104 54 186 18c82 36 158 74 158 136v140Z"
              fill="#171E3F"
            />

            <g clipPath="url(#splash-ogee-clip)">
              {/* Dusk sky */}
              <rect
                x="0"
                y="0"
                width="360"
                height="300"
                fill="url(#splash-sandhya-sky)"
              />

              {/* Rising saffron sun disc */}
              <g className="splash-sun-rise">
                <circle
                  cx="120"
                  cy="188"
                  r="68"
                  fill="#EC7420"
                  opacity="0.22"
                />
                <circle
                  cx="120"
                  cy="188"
                  r="52"
                  fill="#EC7420"
                  stroke="#171E3F"
                  strokeWidth="1.5"
                />
              </g>

              {/* Varanasi skyline + twin temple spires */}
              <path
                d="M22 216v-18l16-4 14 5 16-7 18 6 18-5 14 7 16-10 14 6 12-10 10 10v-32l10-14 8-28 8 28 10 14v12l14-4v-28l12-16 10-40 10 40 12 16v28l16-8 18 6 18-8 22 6v50Z"
                fill="#171E3F"
              />

              {/* Animated temple flags anchored exactly on spire peaks */}
              <g transform="translate(188 122)">
                <line
                  x1="0"
                  y1="4"
                  x2="0"
                  y2="-18"
                  stroke="#171E3F"
                  strokeWidth="1.4"
                />
                <path
                  d="M0 -18 18 -13 0 -8Z"
                  fill="#EC7420"
                  stroke="#171E3F"
                  strokeWidth="1"
                  className="splash-flag"
                />
              </g>
              <g transform="translate(242 88)">
                <line
                  x1="0"
                  y1="4"
                  x2="0"
                  y2="-22"
                  stroke="#171E3F"
                  strokeWidth="1.4"
                />
                <path
                  d="M0 -22 22 -16 0 -10Z"
                  fill="#EC7420"
                  stroke="#171E3F"
                  strokeWidth="1"
                  className="splash-flag"
                  style={{ animationDelay: "0.4s" }}
                />
              </g>

              {/* River & stepped ghat horizon */}
              <rect x="0" y="216" width="360" height="74" fill="#1E254B" />
              <path
                d="M214 216h124v6H204v6h134v6H194v6h144v-24Z"
                fill="#171E3F"
              />
              <path
                d="M218 222h120M208 228h130M198 234h140"
                stroke="#FABA70"
                strokeOpacity="0.3"
                strokeWidth="1"
              />

              {/* Sun reflection ripples */}
              <g fill="#FABA70">
                <rect
                  x="68"
                  y="224"
                  width="108"
                  height="3"
                  rx="1.5"
                  opacity="0.76"
                />
                <rect
                  x="82"
                  y="233"
                  width="80"
                  height="2.5"
                  rx="1.25"
                  opacity="0.6"
                />
                <rect
                  x="94"
                  y="242"
                  width="56"
                  height="2.5"
                  rx="1.25"
                  opacity="0.46"
                />
                <rect
                  x="104"
                  y="251"
                  width="36"
                  height="2"
                  rx="1"
                  opacity="0.32"
                />
                <rect
                  x="90"
                  y="260"
                  width="64"
                  height="2"
                  rx="1"
                  opacity="0.2"
                />
              </g>

              {/* Boatman silhouette resting on the waterline */}
              <g transform="translate(66, 184)" fill="#171E3F">
                <circle cx="48" cy="10" r="5.5" />
                <path d="M43 16h10l5 16H38Z" />
                <path d="M8 32h80c-5 10-16 15-40 15S13 42 8 32Z" />
                <path
                  d="M16 48h64"
                  stroke="#FABA70"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M2 45 38 26"
                  stroke="#171E3F"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Floating diyas */}
              <g
                className="animate-flicker"
                style={{ transformOrigin: "238px 256px" }}
              >
                <path
                  d="M225 259h26c0 5.5-5.8 10-13 10s-13-4.5-13-10Z"
                  fill="#EC7420"
                  stroke="#FFF8EC"
                  strokeWidth="1.2"
                />
                <path
                  d="M238 245c3.2 4.2 3.8 7 0 10.5-3.8-3.5-3.2-6.3 0-10.5Z"
                  fill="#FFF8EC"
                />
                <rect
                  x="230"
                  y="272"
                  width="16"
                  height="2"
                  rx="1"
                  fill="#FABA70"
                  opacity="0.52"
                />
              </g>
              <g
                className="animate-flicker"
                style={{
                  transformOrigin: "286px 266px",
                  animationDelay: "0.9s",
                }}
              >
                <path
                  d="M275 269h22c0 4.6-4.8 8.5-11 8.5s-11-3.9-11-8.5Z"
                  fill="#EC7420"
                  stroke="#FFF8EC"
                  strokeWidth="1.1"
                />
                <path
                  d="M286 257c2.8 3.6 3.2 6 0 9-3.2-3-2.8-5.4 0-9Z"
                  fill="#FFF8EC"
                />
              </g>

              {/* Rotated 28deg riso halftone screen */}
              <rect
                className="splash-dots-layer"
                x="0"
                y="0"
                width="360"
                height="300"
                fill="url(#splash-sandhya-dots)"
              />
            </g>

            {/* Pointed-ogee outer ink border */}
            <path
              d="M22 288V148C22 86 98 48 180 12c82 36 158 74 158 136v140Z"
              stroke="#171E3F"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Brand wordmark + quiet descriptor */}
        <div className="splash-brand-lockup">
          <div className="splash-wordmark-row">
            <DiamondStar className="splash-star" />
            <span className="splash-wordmark">Mirabilia</span>
            <DiamondStar className="splash-star" />
          </div>
          <p className="splash-tagline">Browser-local utility studio</p>
        </div>

        {/* Stepped ghat progress bar (12 segments for 12 categories) */}
        <div className="splash-progress-wrap" aria-hidden="true">
          <div className="splash-ghat-track">
            {CATEGORIES.map((cat, idx) => (
              <span
                key={cat.id}
                className="splash-ghat-step"
                style={{ animationDelay: `${260 + idx * 95}ms` }}
              />
            ))}
          </div>
          <span className="splash-meta">
            {TOTAL_TOOLS_COUNT} browser-local tools ready
          </span>
        </div>

        <button
          type="button"
          className="btn btn-outline btn-sm splash-skip-btn"
          onClick={(e) => {
            e.stopPropagation();
            dismiss();
          }}
        >
          Skip
        </button>
      </div>

      <div
        className="jali-strip splash-jali-edge is-bottom"
        aria-hidden="true"
      />
    </div>
  );
}
