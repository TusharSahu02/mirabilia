import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CATEGORIES, TOTAL_TOOLS_COUNT } from "../data/toolsCatalog";

export default function AboutPage() {
  return (
    <div className="home-stack">
      <section className="section-block">
        <div style={{ marginBottom: "14px" }}>
          <Link to="/" className="btn btn-secondary btn-sm press">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to home
          </Link>
        </div>

        <span className="label">About Mirabilia</span>
        <h1 className="hero-title" style={{ marginTop: "4px" }}>
          About Mirabilia
        </h1>
        <p className="hero-lead" style={{ marginTop: "8px" }}>
          Mirabilia is a free website with{" "}
          <span className="tabular">{TOTAL_TOOLS_COUNT}</span> online tools for
          PDFs, images, video, audio, data, code and text. Every tool runs
          inside your web browser, so your files are never uploaded. It is made
          by Tushar Sahu, and the official site is{" "}
          <a
            href="https://mirabilia.tusharsahu.in/"
            target="_blank"
            rel="noreferrer"
          >
            mirabilia.tusharsahu.in
          </a>
          .
        </p>
      </section>

      <section className="section-block">
        <h2 className="section-h2">Who makes Mirabilia</h2>
        <p className="hero-lead" style={{ marginTop: "8px" }}>
          Mirabilia is built by Tushar Sahu as an independent project. The goal
          is to put the small tools people need every day — merge a PDF,
          compress a photo, format some JSON — in one place, free and without
          sign-ups. The source code is available on{" "}
          <a
            href="https://github.com/tusharsahu02/mirabilia"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </section>

      <section className="section-block">
        <h2 className="section-h2">How it works</h2>
        <div className="featured-grid featured-grid-three">
          <div className="workspace-panel">
            <h3 className="workspace-panel-title">Runs in your browser</h3>
            <p className="workspace-empty">
              Each tool is a small program that your browser downloads and runs
              in the tab. Your files are read from your device and the results
              are saved back to it — nothing is uploaded to a server, so
              contracts, IDs and private photos stay on your device.
            </p>
          </div>

          <div className="workspace-panel">
            <h3 className="workspace-panel-title">Local processing</h3>
            <p className="workspace-empty">
              Mirabilia uses browser APIs to process inputs directly in the page
              and stores only workspace preferences, such as pinned tools and
              recent activity, in this browser.
            </p>
          </div>

          <div className="workspace-panel">
            <h3 className="workspace-panel-title">Honest catalog</h3>
            <p className="workspace-empty">
              Some listed tools are still pending dedicated runners and show a
              clear Coming soon state instead of a fake result. All{" "}
              <span className="tabular">{CATEGORIES.length}</span> categories
              are browsable from the complete index.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-h2">Why it’s free</h2>
        <p className="hero-lead" style={{ marginTop: "8px" }}>
          There is no paid plan, account, watermark or daily limit. Mirabilia is
          free and open-source. Because the tools run on your device, they cost
          almost nothing to serve.
        </p>
      </section>

      <section className="section-block">
        <h2 className="section-h2">The official site</h2>
        <p className="hero-lead" style={{ marginTop: "8px" }}>
          The official Mirabilia website is{" "}
          <a
            href="https://mirabilia.tusharsahu.in/"
            target="_blank"
            rel="noreferrer"
          >
            mirabilia.tusharsahu.in
          </a>
          . Sites at other addresses that use the Mirabilia name are not made by
          Tushar Sahu and are not affiliated with Mirabilia.
        </p>
      </section>

      <section className="section-block">
        <div className="featured-grid featured-grid-three">
          <div className="workspace-panel">
            <h3 className="workspace-panel-title">What it is</h3>
            <p className="workspace-empty">
              A free website with{" "}
              <span className="tabular">{TOTAL_TOOLS_COUNT}</span> online tools
              for PDFs, images, video, audio, data, code and text.
            </p>
          </div>
          <div className="workspace-panel">
            <h3 className="workspace-panel-title">Where files go</h3>
            <p className="workspace-empty">
              Nowhere: every tool runs in your browser, on your device.
            </p>
          </div>
          <div className="workspace-panel">
            <h3 className="workspace-panel-title">Price</h3>
            <p className="workspace-empty">
              Free, with no paid plan, account or watermark.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <Link to="/tools" className="btn btn-primary press">
            Browse all tools
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn-secondary press">
            Back to home
          </Link>
        </div>
      </section>
    </div>
  );
}
