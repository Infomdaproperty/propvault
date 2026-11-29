"use client"

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body style={{ margin: 0, background: "#0d1a2d", fontFamily: "sans-serif", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", textAlign: "center", padding: "0 16px" }}>
        <div>
          <p style={{ fontSize: "2rem", fontWeight: 700, color: "#ffffff", marginBottom: "8px" }}>Something went wrong</p>
          <p style={{ color: "#94a3b8", marginBottom: "24px" }}>{error.message || "An unexpected error occurred."}</p>
          <button
            onClick={reset}
            style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 24px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}