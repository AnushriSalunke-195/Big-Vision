// src/components/common/Button.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Reusable Button component for PG Hostel Management System.
//
// Props:
//   children      ReactNode            Button label / content
//   onClick       () => void           Click handler
//   variant       "primary" | "outline" | "ghost" | "danger" | "success"
//   size          "sm" | "md" | "lg"
//   fullWidth     boolean              Stretch to 100% width
//   disabled      boolean
//   loading       boolean              Shows spinner, disables interaction
//   leftIcon      ReactNode            Icon rendered before label
//   rightIcon     ReactNode            Icon rendered after label
//   type          "button"|"submit"|"reset"
//   style         object               Extra inline styles (merged last)
// ─────────────────────────────────────────────────────────────────────────────

import { COLORS } from "../../constants";

// ── Variant style map ─────────────────────────────────────────────────────────
const VARIANTS = {
  primary: {
    background: COLORS.primary,
    color: "#fff",
    border: "none",
    hoverBg: COLORS.primaryDark,
    hoverColor: "#fff",
  },
  outline: {
    background: "transparent",
    color: COLORS.primary,
    border: `2px solid ${COLORS.primary}`,
    hoverBg: COLORS.primary,
    hoverColor: "#fff",
  },
  ghost: {
    background: "transparent",
    color: COLORS.muted,
    border: "none",
    hoverBg: "#F1F5F9",
    hoverColor: COLORS.text,
  },
  danger: {
    background: COLORS.red,
    color: "#fff",
    border: "none",
    hoverBg: "#DC2626",
    hoverColor: "#fff",
  },
  success: {
    background: COLORS.green,
    color: "#fff",
    border: "none",
    hoverBg: "#059669",
    hoverColor: "#fff",
  },
};

// ── Size style map ────────────────────────────────────────────────────────────
const SIZES = {
  sm: { padding: "7px 14px", fontSize: 12, borderRadius: 8,  iconSize: 14 },
  md: { padding: "10px 20px",fontSize: 13, borderRadius: 10, iconSize: 16 },
  lg: { padding: "13px 26px",fontSize: 15, borderRadius: 12, iconSize: 18 },
};

// ── Spinner ───────────────────────────────────────────────────────────────────
function Spinner({ size = 14, color = "#fff" }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center" }}>
      <svg
        width={size} height={size} viewBox="0 0 24 24"
        fill="none" stroke={color} strokeWidth={2.5}
        strokeLinecap="round"
        style={{ animation: "btn-spin 0.7s linear infinite" }}
      >
        <circle cx="12" cy="12" r="10" strokeOpacity={0.25} />
        <path d="M12 2a10 10 0 0 1 10 10" />
      </svg>
      <style>{`@keyframes btn-spin { to { transform: rotate(360deg); } }`}</style>
    </span>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Button({
  children,
  onClick,
  variant   = "primary",
  size      = "md",
  fullWidth = false,
  disabled  = false,
  loading   = false,
  leftIcon  = null,
  rightIcon = null,
  type      = "button",
  style     = {},
}) {
  const v = VARIANTS[variant] ?? VARIANTS.primary;
  const s = SIZES[size]       ?? SIZES.md;
  const isDisabled = disabled || loading;

  function handleMouseEnter(e) {
    if (isDisabled) return;
    e.currentTarget.style.background = v.hoverBg;
    e.currentTarget.style.color      = v.hoverColor;
  }
  function handleMouseLeave(e) {
    if (isDisabled) return;
    e.currentTarget.style.background = v.background;
    e.currentTarget.style.color      = v.color;
  }

  return (
    <button
      type={type}
      onClick={isDisabled ? undefined : onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        display:        "inline-flex",
        alignItems:     "center",
        justifyContent: "center",
        gap:            8,
        width:          fullWidth ? "100%" : "auto",
        padding:        s.padding,
        fontSize:       s.fontSize,
        fontWeight:     700,
        borderRadius:   s.borderRadius,
        border:         v.border ?? "none",
        background:     v.background,
        color:          v.color,
        cursor:         isDisabled ? "not-allowed" : "pointer",
        opacity:        isDisabled ? 0.55 : 1,
        transition:     "background 0.15s, color 0.15s, opacity 0.15s",
        outline:        "none",
        whiteSpace:     "nowrap",
        ...style,
      }}
    >
      {loading ? (
        <Spinner size={s.iconSize} color={v.color} />
      ) : (
        leftIcon && <span style={{ display: "flex" }}>{leftIcon}</span>
      )}

      {children}

      {!loading && rightIcon && (
        <span style={{ display: "flex" }}>{rightIcon}</span>
      )}
    </button>
  );
}

// ── Named size + variant exports for convenience ───────────────────────────────
export { VARIANTS, SIZES };