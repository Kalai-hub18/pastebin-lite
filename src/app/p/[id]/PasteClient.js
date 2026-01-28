"use client";

import { useState, useEffect } from "react";

export default function PasteClient({ content, expiresAt, remainingViews }) {
    const [copied, setCopied] = useState(false);
    const [expiryText, setExpiryText] = useState(null);

    async function copyToClipboard() {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    }

    // Calculate expiry on client side only to avoid hydration mismatch
    useEffect(() => {
        if (!expiresAt) return;

        const updateExpiry = () => {
            const date = new Date(expiresAt);
            const now = new Date();
            const diff = date - now;

            if (diff <= 0) {
                setExpiryText("Expired");
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

            if (hours > 0) {
                setExpiryText(`${hours}h ${minutes}m remaining`);
            } else {
                setExpiryText(`${minutes}m remaining`);
            }
        };

        updateExpiry();
        const interval = setInterval(updateExpiry, 60000); // Update every minute
        return () => clearInterval(interval);
    }, [expiresAt]);

    return (
        <main style={styles.main}>
            <div style={styles.decorCircle1} />
            <div style={styles.decorCircle2} />
            <div style={styles.decorCircle3} />

            <div style={styles.container}>
                {/* Header */}
                <header style={styles.header}>
                    <a href="/" style={styles.backLink}>
                        <svg style={styles.backIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Pastebin Lite
                    </a>
                </header>

                {/* Paste Card */}
                <div style={styles.card}>
                    {/* Card Header */}
                    <div style={styles.cardHeader}>
                        <div style={styles.titleSection}>
                            <svg style={styles.titleIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="16 18 22 12 16 6" />
                                <polyline points="8 6 2 12 8 18" />
                            </svg>
                            <h1 style={styles.title}>Paste Content</h1>
                        </div>
                        <button onClick={copyToClipboard} style={styles.copyButton}>
                            {copied ? (
                                <>
                                    <svg style={styles.copyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <svg style={styles.copyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                    </svg>
                                    Copy
                                </>
                            )}
                        </button>
                    </div>

                    {/* Code Block */}
                    <pre style={styles.codeBlock}>
                        <code>{content}</code>
                    </pre>

                    {/* Metadata */}
                    {(expiryText || remainingViews !== null) && (
                        <div style={styles.metadata}>
                            {expiryText && (
                                <div style={styles.metaItem}>
                                    <svg style={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    <span>{expiryText}</span>
                                </div>
                            )}
                            {remainingViews !== null && (
                                <div style={styles.metaItem}>
                                    <svg style={styles.metaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                    <span>{remainingViews} view{remainingViews !== 1 ? 's' : ''} remaining</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Create New */}
                <div style={styles.createNew}>
                    <a href="/" style={styles.createLink}>
                        <svg style={styles.createIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" />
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
        maxWidth: "800px",
        position: "relative",
        zIndex: 1,
    },
    header: {
        marginBottom: "1.5rem",
    },
    backLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        color: "#5a5a7a",
        fontSize: "1rem",
        textDecoration: "none",
        transition: "color 0.2s",
    },
    backIcon: {
        width: "18px",
        height: "18px",
    },
    card: {
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(99, 102, 241, 0.12)",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.06), 0 0 30px rgba(99, 102, 241, 0.08)",
    },
    cardHeader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem 1.5rem",
        borderBottom: "1px solid rgba(99, 102, 241, 0.1)",
        background: "rgba(99, 102, 241, 0.03)",
    },
    titleSection: {
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
    },
    titleIcon: {
        width: "22px",
        height: "22px",
        color: "#6366f1",
    },
    title: {
        fontSize: "1.1rem",
        fontWeight: "600",
        color: "#1a1a2e",
        margin: 0,
        background: "none",
        WebkitBackgroundClip: "unset",
        WebkitTextFillColor: "unset",
    },
    copyButton: {
        display: "flex",
        alignItems: "center",
        gap: "0.4rem",
        padding: "0.5rem 1rem",
        fontSize: "0.875rem",
        fontWeight: "500",
        color: "#1a1a2e",
        background: "rgba(99, 102, 241, 0.1)",
        border: "1px solid rgba(99, 102, 241, 0.2)",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    copyIcon: {
        width: "16px",
        height: "16px",
    },
    codeBlock: {
        margin: 0,
        padding: "1.5rem",
        fontSize: "0.9rem",
        fontFamily: "'Geist Mono', 'Fira Code', 'Monaco', monospace",
        lineHeight: "1.7",
        color: "#1a1a2e",
        background: "#f8f9fc",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        maxHeight: "500px",
        overflowY: "auto",
    },
    metadata: {
        display: "flex",
        gap: "1.5rem",
        padding: "1rem 1.5rem",
        borderTop: "1px solid rgba(99, 102, 241, 0.1)",
        background: "rgba(99, 102, 241, 0.02)",
    },
    metaItem: {
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        color: "#5a5a7a",
        fontSize: "0.875rem",
    },
    metaIcon: {
        width: "16px",
        height: "16px",
        color: "#8b5cf6",
    },
    createNew: {
        textAlign: "center",
        marginTop: "1.5rem",
    },
    createLink: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        color: "#6366f1",
        fontSize: "0.95rem",
        textDecoration: "none",
        transition: "color 0.2s",
    },
    createIcon: {
        width: "18px",
        height: "18px",
    },
};
