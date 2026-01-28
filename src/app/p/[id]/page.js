export const runtime = "nodejs";

import { redis } from "../../../lib/redis";
import { headers } from "next/headers";
import PasteClient from "./PasteClient";

function getNow(headersList) {
  if (process.env.TEST_MODE === "1") {
    const testNow = headersList.get("x-test-now-ms");
    if (testNow) return Number(testNow);
  }
  return Date.now();
}

export default async function PastePage({ params }) {
  const { id } = await params;
  const key = `paste:${id}`;
  const headersList = await headers();

  const paste = await redis.get(key);

  if (!paste) {
    return <ErrorPage message="Paste not found" />;
  }

  const now = getNow(headersList);

  if (paste.expires_at !== null && now >= paste.expires_at) {
    return <ErrorPage message="This paste has expired" />;
  }

  if (paste.remaining_views !== null && paste.remaining_views <= 0) {
    return <ErrorPage message="This paste has reached its view limit" />;
  }

  // Decrement views for tracking (if has limit)
  if (paste.remaining_views !== null) {
    paste.remaining_views -= 1;
    await redis.set(key, paste);
  }

  return (
    <PasteClient
      content={paste.content}
      expiresAt={paste.expires_at}
      remainingViews={paste.remaining_views}
    />
  );
}

function ErrorPage({ message }) {
  return (
    <main style={styles.main}>
      <div style={styles.decorCircle1} />
      <div style={styles.decorCircle2} />

      <div style={styles.container}>
        <div style={styles.errorCard}>
          <div style={styles.errorIconWrapper}>
            <svg style={styles.errorIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h1 style={styles.errorTitle}>404</h1>
          <p style={styles.errorMessage}>{message}</p>
          <a href="/" style={styles.homeLink}>
            <svg style={styles.homeLinkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Create a new paste
          </a>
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
    top: "-200px",
    right: "-200px",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  decorCircle2: {
    position: "fixed",
    bottom: "-150px",
    left: "-150px",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  container: {
    width: "100%",
    maxWidth: "600px",
    position: "relative",
    zIndex: 1,
  },
  errorCard: {
    background: "rgba(20, 20, 30, 0.7)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    borderRadius: "20px",
    padding: "3rem 2rem",
    textAlign: "center",
    boxShadow: "0 8px 40px rgba(0, 0, 0, 0.5)",
  },
  errorIconWrapper: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "rgba(239, 68, 68, 0.1)",
    marginBottom: "1.5rem",
  },
  errorIcon: {
    width: "32px",
    height: "32px",
    color: "#ef4444",
  },
  errorTitle: {
    fontSize: "3rem",
    fontWeight: "700",
    background: "linear-gradient(135deg, #ef4444 0%, #f97316 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: "0 0 0.5rem 0",
  },
  errorMessage: {
    color: "#a0a0b0",
    fontSize: "1.1rem",
    marginBottom: "2rem",
  },
  homeLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.875rem 1.5rem",
    background: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
    color: "white",
    borderRadius: "12px",
    fontWeight: "600",
    fontSize: "0.95rem",
    textDecoration: "none",
    transition: "transform 0.25s, box-shadow 0.25s",
    boxShadow: "0 4px 15px rgba(139, 92, 246, 0.4)",
  },
  homeLinkIcon: {
    width: "18px",
    height: "18px",
  },
};
