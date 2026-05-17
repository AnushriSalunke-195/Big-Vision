// src/components/common/Loader.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Loading state components for PG Hostel Management System.
//
// Exports:
//   Spinner      – circular SVG spinner (inline use)
//   PageLoader   – full-viewport centered spinner (route transitions)
//   Skeleton     – shimmer placeholder block
//   CardSkeleton – pre-built shimmer layout for a stat card
// ─────────────────────────────────────────────────────────────────────────────

import { COLORS } from "../../constants";

// ── Keyframe injected once ────────────────────────────────────────────────────
const STYLES = `
  @keyframes loader-spin    { to { transform: rotate(360deg); } }
  @keyframes loader-shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position:  400px 0; }
  }
`;

function injectStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("pg-loader-styles")) return;
  const tag = document.createElement("style");
  tag.id = "pg-loader-styles";
  tag.textContent = STYLES;
  document.head.appendChild(tag);
}

// ── Spinner ───────────────────────────────────────────────────────────────────
// Props:
//   size    number   Diameter in px (default 32)
//   color   string   Stroke color (default COLORS.primary)
//   thickness number Stroke width (default 3)
export function Spinner({ size = 32, color = COLORS.primary, thickness = 3 }) {
  injectStyles();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={thickness}
      strokeLinecap="round"
      style={{ animation: "loader-spin 0.75s linear infinite", display: "block" }}
      aria-label="Loading"
      role="status"
    >
      <circle cx="12" cy="12" r="10" strokeOpacity={0.2} />
      <path d="M12 2a10 10 0 0 1 10 10" />
    </svg>
  );
}

// ── PageLoader ────────────────────────────────────────────────────────────────
// Props:
//   message  string   Optional text under the spinner
//   fullPage boolean  Use fixed positioning to cover entire viewport (default true)
export function PageLoader({ message = "Loading…", fullPage = true }) {
  return (
    <div
      style={{
        position:       fullPage ? "fixed" : "relative",
        inset:          fullPage ? 0 : "auto",
        minHeight:      fullPage ? "auto" : 200,
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        justifyContent: "center",
        gap:            16,
        background:     fullPage ? "rgba(255,255,255,0.85)" : "transparent",
        zIndex:         fullPage ? 9999 : "auto",
        backdropFilter: fullPage ? "blur(4px)" : "none",
      }}
    >
      {/* Logo mark */}
      <div style={{
        width: 56, height: 56, borderRadius: 16,
        background: "linear-gradient(135deg,#F59E0B,#F97316)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 20px rgba(245,158,11,0.35)",
      }}>
        <Spinner size={28} color="#fff" thickness={2.5} />
      </div>

      {message && (
        <p style={{ fontSize: 13, color: COLORS.muted, fontWeight: 500, margin: 0 }}>
          {message}
        </p>
      )}
    </div>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────────
// Single shimmer block — compose to build placeholder layouts.
// Props:
//   width    string|number   CSS width  (default "100%")
//   height   string|number   CSS height (default 16)
//   radius   string|number   Border radius (default 8)
//   style    object          Extra inline styles
export function Skeleton({ width = "100%", height = 16, radius = 8, style = {} }) {
  injectStyles();
  return (
    <div
      aria-hidden="true"
      style={{
        width,
        height,
        borderRadius: radius,
        background: "linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)",
        backgroundSize: "800px 100%",
        animation: "loader-shimmer 1.4s infinite linear",
        ...style,
      }}
    />
  );
}

// ── CardSkeleton ──────────────────────────────────────────────────────────────
// Mimics a stat card while data loads.
// Props:
//   count   number   How many skeleton cards to render (default 5)
export function CardSkeleton({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1, minWidth: 150,
            background: "#fff", borderRadius: 14,
            padding: "20px 22px",
            boxShadow: "0 1px 8px rgba(0,0,0,0.07)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Skeleton width={36} height={36} radius={10} />
            <Skeleton width={80} height={12} radius={6} />
          </div>
          <Skeleton width={60} height={28} radius={8} style={{ marginBottom: 10 }} />
          <Skeleton width={100} height={11} radius={5} />
        </div>
      ))}
    </div>
  );
}

// ── TableRowSkeleton ──────────────────────────────────────────────────────────
// Mimics a table row while data loads.
// Props:
//   cols    number   Number of column placeholders (default 4)
//   rows    number   Number of skeleton rows (default 5)
export function TableRowSkeleton({ cols = 4, rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r}>
          {Array.from({ length: cols }).map((_, c) => (
            <td key={c} style={{ padding: "14px 16px" }}>
              <Skeleton height={13} radius={6} width={c === 0 ? "60%" : "80%"} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

// Default export
export default Spinner;