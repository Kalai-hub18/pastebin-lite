"use client";

import { useState } from "react";

export default function HomePage() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function createPaste() {
    setError("");
    setResultUrl("");
    setLoading(true);

    const body = {
      content,
    };

    if (ttl) body.ttl_seconds = Number(ttl);
    if (maxViews) body.max_views = Number(maxViews);

    try {
      const res = await fetch("/api/pastes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResultUrl(data.url);
        setContent("");
        setTtl("");
        setMaxViews("");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(resultUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }

  return (
    <main style={styles.main}>
      {/* Decorative Elements */}
      <div style={styles.decorCircle1} />
      <div style={styles.decorCircle2} />
      <div style={styles.decorCircle3} />

      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.logoContainer}>
            <svg style={styles.logoIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <h1 style={styles.title}>Pastebin Lite</h1>
          </div>
          <p style={styles.subtitle}>
            Share code snippets securely with expiration controls
          </p>
        </header>

        {/* Main Card */}
        <div style={styles.card}>
          {/* Textarea */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <svg style={styles.labelIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
              Paste Content
            </label>
            <textarea
              placeholder="Enter your code or text here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              style={styles.textarea}
            />
          </div>

          {/* Options Row */}
          <div style={styles.optionsRow}>
            <div style={styles.optionItem}>
              <label style={styles.optionLabel}>
                <svg style={styles.optionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Expires After
              </label>
              <div style={styles.inputWrapper}>
                <input
                  type="number"
                  placeholder="3600"
                  value={ttl}
                  onChange={(e) => setTtl(e.target.value)}
                  style={styles.input}
                  min="1"
                />
                <span style={styles.inputSuffix}>seconds</span>
              </div>
            </div>

            <div style={styles.optionItem}>
              <label style={styles.optionLabel}>
                <svg style={styles.optionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Max Views
              </label>
              <div style={styles.inputWrapper}>
                <input
                  type="number"
                  placeholder="10"
                  value={maxViews}
                  onChange={(e) => setMaxViews(e.target.value)}
                  style={styles.input}
                  min="1"
                />
                <span style={styles.inputSuffix}>views</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={createPaste}
            disabled={loading || !content.trim()}
            style={{
              ...styles.submitButton,
              ...(loading || !content.trim() ? styles.submitButtonDisabled : {})
            }}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Creating...
              </>
            ) : (
              <>
                <svg style={styles.buttonIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Create Paste
              </>
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div style={styles.errorBox}>
              <svg style={styles.errorIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {/* Success Message */}
          {resultUrl && (
            <div style={styles.successBox}>
              <div style={styles.successHeader}>
                <svg style={styles.successIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span style={styles.successText}>Paste created successfully!</span>
              </div>
              <div style={styles.urlContainer}>
                <input
                  type="text"
                  value={resultUrl}
                  readOnly
                  style={styles.urlInput}
                />
                <button onClick={copyToClipboard} style={styles.copyButton}>
                  {copied ? (
                    <svg style={styles.copyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg style={styles.copyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </div>
              <a href={resultUrl} target="_blank" style={styles.viewLink}>
                Open in new tab →
              </a>
            </div>
          )}
        </div>


      </div>
    </main>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    position: "relative",
    overflow: "hidden",
  },
  decorCircle1: {
    position: "fixed",
    top: "-150px",
    right: "-150px",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  decorCircle2: {
    position: "fixed",
    bottom: "-100px",
    left: "-100px",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  decorCircle3: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(236, 72, 153, 0.04) 0%, transparent 60%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  container: {
    width: "100%",
    maxWidth: "700px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "2rem",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.75rem",
    marginBottom: "0.75rem",
  },
  logoIcon: {
    width: "36px",
    height: "36px",
    color: "#6366f1",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "700",
    background: "linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: 0,
  },
  subtitle: {
    color: "#5a5a7a",
    fontSize: "1.1rem",
    margin: 0,
  },
  card: {
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(99, 102, 241, 0.12)",
    borderRadius: "20px",
    padding: "2rem",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.06), 0 0 30px rgba(99, 102, 241, 0.08)",
  },
  inputGroup: {
    marginBottom: "1.5rem",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "#1a1a2e",
    fontSize: "0.95rem",
    fontWeight: "600",
    marginBottom: "0.75rem",
  },
  labelIcon: {
    width: "18px",
    height: "18px",
    color: "#6366f1",
  },
  textarea: {
    width: "100%",
    minHeight: "220px",
    padding: "1rem",
    fontSize: "0.95rem",
    fontFamily: "'Geist Mono', 'Fira Code', monospace",
    background: "#f8f9fc",
    color: "#1a1a2e",
    border: "1px solid rgba(99, 102, 241, 0.15)",
    borderRadius: "12px",
    resize: "vertical",
    outline: "none",
    transition: "border-color 0.25s, box-shadow 0.25s",
    lineHeight: "1.6",
  },
  optionsRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  optionItem: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  optionLabel: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    color: "#5a5a7a",
    fontSize: "0.85rem",
    fontWeight: "500",
  },
  optionIcon: {
    width: "14px",
    height: "14px",
    color: "#8b5cf6",
  },
  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: "0.75rem 1rem",
    paddingRight: "70px",
    fontSize: "0.95rem",
    background: "#f8f9fc",
    color: "#1a1a2e",
    border: "1px solid rgba(99, 102, 241, 0.15)",
    borderRadius: "10px",
    outline: "none",
    transition: "border-color 0.25s, box-shadow 0.25s",
  },
  inputSuffix: {
    position: "absolute",
    right: "12px",
    color: "#9090a8",
    fontSize: "0.8rem",
    pointerEvents: "none",
  },
  submitButton: {
    width: "auto",
    padding: "0.65rem 1.5rem",
    fontSize: "0.9rem",
    fontWeight: "600",
    color: "white",
    background: "#6366f1",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.4rem",
    transition: "transform 0.25s, box-shadow 0.25s, background 0.25s",
    boxShadow: "0 2px 8px rgba(99, 102, 241, 0.25)",
  },
  submitButtonDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
    transform: "none",
  },
  buttonIcon: {
    width: "20px",
    height: "20px",
  },
  spinner: {
    width: "18px",
    height: "18px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTopColor: "white",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    marginTop: "1.25rem",
    padding: "1rem",
    background: "rgba(220, 38, 38, 0.08)",
    border: "1px solid rgba(220, 38, 38, 0.2)",
    borderRadius: "10px",
    color: "#dc2626",
    fontSize: "0.95rem",
  },
  errorIcon: {
    width: "20px",
    height: "20px",
    flexShrink: 0,
  },
  successBox: {
    marginTop: "1.25rem",
    padding: "1.25rem",
    background: "rgba(5, 150, 105, 0.06)",
    border: "1px solid rgba(5, 150, 105, 0.2)",
    borderRadius: "12px",
  },
  successHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    marginBottom: "1rem",
  },
  successIcon: {
    width: "20px",
    height: "20px",
    color: "#059669",
  },
  successText: {
    color: "#059669",
    fontWeight: "600",
  },
  urlContainer: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "0.75rem",
  },
  urlInput: {
    flex: 1,
    padding: "0.75rem 1rem",
    fontSize: "0.9rem",
    fontFamily: "'Geist Mono', monospace",
    background: "#f8f9fc",
    color: "#1a1a2e",
    border: "1px solid rgba(99, 102, 241, 0.15)",
    borderRadius: "8px",
    outline: "none",
  },
  copyButton: {
    padding: "0.75rem",
    background: "#f1f3f8",
    border: "1px solid rgba(99, 102, 241, 0.15)",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s, border-color 0.2s",
  },
  copyIcon: {
    width: "18px",
    height: "18px",
    color: "#5a5a7a",
  },
  viewLink: {
    color: "#6366f1",
    fontSize: "0.9rem",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.25rem",
    transition: "color 0.2s",
  },
  footer: {
    textAlign: "center",
    marginTop: "2rem",
  },
  footerText: {
    color: "#9090a8",
    fontSize: "0.85rem",
    letterSpacing: "0.1em",
  },
};
