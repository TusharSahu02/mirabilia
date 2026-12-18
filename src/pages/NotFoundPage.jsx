import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { BoatSilhouette, DiyaIcon } from "../components/CategoryIcon";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  const { setCommandOpen } = useWorkspace();

  return (
    <section className="not-found-scene halftone-coarse" aria-labelledby="nf-title">
      <div className="not-found-content">
        <div className="not-found-code" aria-label="404">
          <span>4</span>
          <span
            className="not-found-sun halftone-coarse animate-sunrise"
            aria-hidden="true"
          />
          <span>4</span>
        </div>

        <h1 id="nf-title" className="not-found-heading">
          We can&apos;t find that page.
        </h1>
        <p className="not-found-copy">
          It may have moved, or the link has a typo. Head back home or search
          all local tools directly.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary btn-lg press">
            <Home size={18} strokeWidth={1.75} aria-hidden="true" />
            Back to home
          </Link>
          <button
            type="button"
            className="btn btn-outline btn-lg press"
            onClick={() => setCommandOpen(true)}
          >
            <Search size={18} strokeWidth={1.75} aria-hidden="true" />
            Search tools
          </button>
        </div>
      </div>

      <div className="not-found-water-wrap" aria-hidden="true">
        <div className="not-found-water" />
        <BoatSilhouette className="not-found-boat" />
        <div className="not-found-diyas">
          <DiyaIcon size={34} className="animate-flicker" />
          <DiyaIcon
            size={28}
            className="animate-flicker"
            style={{ animationDelay: "0.7s" }}
          />
          <DiyaIcon
            size={34}
            className="animate-flicker"
            style={{ animationDelay: "1.4s" }}
          />
        </div>
      </div>
    </section>
  );
}
