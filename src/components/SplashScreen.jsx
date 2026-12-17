import { useState, useEffect, useCallback, useRef } from "react";
import { CATEGORIES, TOTAL_TOOLS_COUNT } from "../data/toolsCatalog";
import "./SplashScreen.css";

const STEP_BASE_DELAY_MS = 260;
const STEP_STAGGER_MS = 80;
const STEP_FILL_MS = 160;
const LOADER_FINISH_MS =
  STEP_BASE_DELAY_MS +
  Math.max(0, CATEGORIES.length - 1) * STEP_STAGGER_MS +
  STEP_FILL_MS;
const INNER_REVEAL_MS = LOADER_FINISH_MS;
const SPLASH_HOLD_MS = INNER_REVEAL_MS + 850;
const SPLASH_EXIT_MS = 420;

function shouldSkipSplash() {
  if (typeof window === "undefined") return true;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

export default function SplashScreen() {
  const [visible, setVisible] = useState(() => !shouldSkipSplash());
  const [exiting, setExiting] = useState(false);
  const [revealInner, setRevealInner] = useState(false);
  const dismissedRef = useRef(false);
  const exitTimerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, SPLASH_EXIT_MS);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const innerTimer = window.setTimeout(() => {
      setRevealInner(true);
    }, INNER_REVEAL_MS);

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
      window.clearTimeout(innerTimer);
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
      {/* Full-screen border frame artwork */}
      <img
        src="/main.webp"
        alt=""
        className="splash-border-bg"
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
      />

      {/* Inner left & right architectural slides (positioned slightly inward) */}
      <div
        className={`splash-inner-layers ${revealInner ? "is-revealed" : ""}`}
        aria-hidden="true"
      >
        <img
          src="/inner-left.webp"
          alt=""
          className="splash-inner-panel is-left"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <img
          src="/inner-right.webp"
          alt=""
          className="splash-inner-panel is-right"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      {/* Centered studio lockup & progress over the open arch interior */}
      <div className="splash-stage">
        <div className="splash-brand-lockup">
          <div className="splash-wordmark-row">
            <DiamondStar className="splash-star" />
            <span className="splash-wordmark">Mirabilia</span>
            <DiamondStar className="splash-star" />
          </div>
          <p className="splash-tagline">Browser-local utility studio</p>
        </div>

        <div className="splash-progress-wrap" aria-hidden="true">
          <div className="splash-ghat-track">
            {CATEGORIES.map((cat, idx) => (
              <span
                key={cat.id}
                className="splash-ghat-step"
                style={{
                  animationDelay: `${STEP_BASE_DELAY_MS + idx * STEP_STAGGER_MS}ms`,
                }}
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
    </div>
  );
}
