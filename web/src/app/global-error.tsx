"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-PK">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#F4E9D8", color: "#3B2416", padding: "4rem 1.5rem" }}>
        <h1 style={{ fontWeight: 400, fontSize: "2.2rem" }}>Ushar is taking a short break.</h1>
        <p>Please try again in a moment.</p>
        <button
          type="button"
          onClick={reset}
          style={{ marginTop: "1rem", padding: "0.8rem 1.6rem", borderRadius: 999, background: "#4A2E1D", color: "#F4E9D8", border: 0 }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
