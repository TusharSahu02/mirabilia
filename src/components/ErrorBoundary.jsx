import React from "react";
import { RotateCcw, Home } from "lucide-react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "An unexpected error occurred in this view.",
    };
  }

  componentDidCatch() {
    // Error captured locally in boundary state; no remote telemetry is sent.
  }

  handleReload = () => {
    this.setState({ hasError: false, message: "" });
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <section
          role="alert"
          style={{
            maxWidth: "520px",
            width: "100%",
            background: "var(--paper-100)",
            border: "1.5px solid var(--indigo-800)",
            borderRadius: "var(--r-lg)",
            boxShadow: "var(--shadow-md)",
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <span className="sandhya-badge" style={{ width: "fit-content" }}>
            500
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display-stack)",
              fontSize: "28px",
              lineHeight: 1.15,
              color: "var(--indigo-900)",
            }}
          >
            Something went wrong on this page.
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
            {this.state.message}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "4px" }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={this.handleReload}
            >
              <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
              Try again
            </button>
            <a href="#/" className="btn btn-outline">
              <Home size={16} strokeWidth={1.75} aria-hidden="true" />
              Back to home
            </a>
          </div>
        </section>
      </main>
    );
  }
}
