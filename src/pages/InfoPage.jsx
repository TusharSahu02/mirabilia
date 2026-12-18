import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Coffee, ShieldCheck } from "lucide-react";

const PAGES = {
  blog: {
    label: "Journal",
    title: "Mirabilia Blog",
    lead: "Notes on browser-local tools, privacy, and building useful utilities that run on your device.",
    sections: [
      {
        heading: "Writing about local-first tools",
        body: "Articles about browser APIs, client-side processing and practical ways to keep everyday files private are on the way. Check back soon for the first posts.",
      },
    ],
  },
  contact: {
    label: "Get in touch",
    title: "Contact",
    lead: "Questions, bug reports and ideas for new tools are welcome.",
    sections: [
      {
        heading: "GitHub",
        body: "The fastest way to reach the project is through GitHub. Open an issue for bugs or tool requests, or start a discussion for general feedback.",
      },
    ],
  },
  privacy: {
    label: "Privacy",
    title: "Privacy",
    lead: "Mirabilia is designed to keep your files and inputs on your device.",
    sections: [
      {
        heading: "Your files stay local",
        body: "Tools process inputs in your browser. Mirabilia does not upload your files, and there is no account or sign-up required.",
      },
      {
        heading: "Workspace storage",
        body: "Pinned tools, recent activity and interface preferences are stored in this browser using local storage. You can clear them from the Settings page or your browser settings.",
      },
      {
        heading: "No tracking",
        body: "Mirabilia does not include third-party analytics or advertising trackers. Fonts and static assets are served with the app.",
      },
    ],
  },
  settings: {
    label: "Workspace",
    title: "Settings",
    lead: "Mirabilia keeps your preferences in this browser. Manage local workspace data and jump to your saved tools.",
    sections: [
      {
        heading: "Local preferences",
        body: "Pinned tools, recent history and the sidebar layout are stored locally on this device. Nothing is synced to an account.",
      },
    ],
  },
};

export default function InfoPage({ page = "blog" }) {
  const content = PAGES[page] || PAGES.blog;

  return (
    <div className="home-stack">
      <section className="section-block">
        <div style={{ marginBottom: "14px" }}>
          <Link to="/" className="btn btn-secondary btn-sm press">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to home
          </Link>
        </div>

        <span className="label">{content.label}</span>
        <h1 className="hero-title" style={{ marginTop: "4px" }}>
          {content.title}
        </h1>
        <p className="hero-lead" style={{ marginTop: "8px" }}>
          {content.lead}
        </p>
      </section>

      <section className="section-block">
        {content.sections.length > 1 ? (
          <div className="featured-grid featured-grid-three">
            {content.sections.map((section) => (
              <div key={section.heading} className="workspace-panel">
                <h2 className="workspace-panel-title">
                  {page === "privacy" && (
                    <ShieldCheck size={18} aria-hidden="true" />
                  )}{" "}
                  {section.heading}
                </h2>
                <p className="workspace-empty">{section.body}</p>
              </div>
            ))}
          </div>
        ) : (
          content.sections.map((section) => (
            <div
              key={section.heading}
              className="workspace-panel"
              style={{ maxWidth: "720px" }}
            >
              <h2 className="workspace-panel-title">{section.heading}</h2>
              <p className="workspace-empty">{section.body}</p>
              {page === "contact" && (
                <a
                  href="https://github.com/tusharsahu02/mirabilia/issues"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary press"
                  style={{ width: "fit-content", marginTop: "12px" }}
                >
                  Open GitHub issues
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          ))
        )}
      </section>

      {page === "settings" && (
        <section className="section-block">
          <div className="workspace-panel" style={{ maxWidth: "720px" }}>
            <h2 className="workspace-panel-title">Workspace shortcuts</h2>
            <p className="workspace-empty">
              Manage your pinned and recent tools. To clear all local workspace
              data, use your browser’s site data settings for this site.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "12px",
              }}
            >
              <Link to="/favorites" className="btn btn-primary press">
                Pinned tools
              </Link>
              <Link to="/recent" className="btn btn-secondary press">
                Recent activity
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-block">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <a
            href="https://buymeacoffee.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary press"
          >
            <Coffee size={15} aria-hidden="true" />
            Buy me a coffee
          </a>
          <Link to="/tools" className="btn btn-secondary press">
            Browse all tools
          </Link>
        </div>
      </section>
    </div>
  );
}
