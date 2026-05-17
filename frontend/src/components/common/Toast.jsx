// src/components/common/Toast.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Animated toast notification — used by SignupPage and reusable app-wide.
//
// Props:
//   toast        { type: "success"|"error"|"warning"|"info", message: string } | null
//   onDismiss    () => void
//   position     "top-right"|"top-center"|"bottom-right"|"bottom-center"  (default "top-right")
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from "react";
import { COLORS } from "../../constants";

// ── Toast config map ──────────────────────────────────────────────────────────
const CONFIG = {
  success: {
    bg:          "#ECFDF5",
    border:      "#6EE7B7",
    iconBg:      "#D1FAE5",
    iconColor:   COLORS.green,
    titleColor:  "#065F46",
    textColor:   "#047857",
    icon: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Success",
  },
  error: {
    bg:          "#FEF2F2",
    border:      "#FCA5A5",
    iconBg:      "#FEE2E2",
    iconColor:   COLORS.red,
    titleColor:  "#7F1D1D",
    textColor:   "#B91C1C",
    icon: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Error",
  },
  warning: {
    bg:          "#FFFBEB",
    border:      "#FCD34D",
    iconBg:      "#FEF3C7",
    iconColor:   COLORS.accent,
    titleColor:  "#78350F",
    textColor:   "#B45309",
    icon: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: "Warning",
  },
  info: {
    bg:          "#EFF6FF",
    border:      "#93C5FD",
    iconBg:      "#DBEAFE",
    iconColor:   COLORS.primary,
    titleColor:  "#1E3A5F",
    textColor:   "#1D4ED8",
    icon: (
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Info",
  },
};

// ── Position map ──────────────────────────────────────────────────────────────
const POSITIONS = {
  "top-right":      { top: 20, right: 20 },
  "top-center":     { top: 20, left: "50%", transform: "translateX(-50%)" },
  "bottom-right":   { bottom: 20, right: 20 },
  "bottom-center":  { bottom: 20, left: "50%", transform: "translateX(-50%)" },
};

// ── Progress bar ──────────────────────────────────────────────────────────────
function ProgressBar({ color, duration = 4000 }) {
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "#E2E8F0", borderRadius: "0 0 12px 12px", overflow: "hidden" }}>
      <div style={{
        height: "100%", background: color, borderRadius: "0 0 12px 12px",
        animation: `toast-progress ${duration}ms linear forwards`,
      }} />
      <style>{`@keyframes toast-progress { from { width:100%; } to { width:0%; } }`}</style>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Toast({ toast, onDismiss, position = "top-right" }) {
  const timerRef = useRef(null);

  useEffect(() => {
    if (!toast) return;
    // already dismissed by useSignup timer; this is just insurance
    timerRef.current = setTimeout(onDismiss, 4200);
    return () => clearTimeout(timerRef.current);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const c   = CONFIG[toast.type] ?? CONFIG.info;
  const pos = POSITIONS[position] ?? POSITIONS["top-right"];

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        position:     "fixed",
        zIndex:       99999,
        ...pos,
        minWidth:     300,
        maxWidth:     400,
        background:   c.bg,
        border:       `1.5px solid ${c.border}`,
        borderRadius: 12,
        padding:      "14px 16px",
        display:      "flex",
        alignItems:   "flex-start",
        gap:          12,
        boxShadow:    "0 8px 32px rgba(0,0,0,0.12)",
        animation:    "toast-in 0.3s cubic-bezier(.4,0,.2,1)",
      }}
    >
      <style>{`
        @keyframes toast-in {
          from { opacity:0; transform:translateY(-12px) scale(0.97); }
          to   { opacity:1; transform:translateY(0)     scale(1);    }
        }
      `}</style>

      {/* Icon */}
      <div style={{ width: 34, height: 34, borderRadius: 8, background: c.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {c.icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: c.titleColor, marginBottom: 2 }}>
          {c.title}
        </p>
        <p style={{ margin: 0, fontSize: 12, color: c.textColor, lineHeight: 1.5 }}>
          {toast.message}
        </p>
      </div>

      {/* Dismiss */}
      <button
        onClick={onDismiss}
        style={{ border: "none", background: "none", cursor: "pointer", padding: 2, color: c.textColor, display: "flex", flexShrink: 0, opacity: 0.7, borderRadius: 6 }}
        aria-label="Dismiss"
      >
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
          <path d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Progress bar */}
      <ProgressBar color={c.iconColor} />
    </div>
  );
}