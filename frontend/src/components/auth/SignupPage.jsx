// src/components/auth/SignupPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Full Signup page for PG Hostel Management System.
//
// Composition:
//   useSignup     – all state, validation, API logic  (hook)
//   SignupForm    – pure form UI                       (component)
//   Toast         – success / error notification       (component)
//
// Props:
//   onSuccess     (user) => void   Called after successful registration
//   onLoginClick  () => void       Navigate to login page
// ─────────────────────────────────────────────────────────────────────────────

import { COLORS, Icon, icons } from "../../constants";
import useSignup                from "./useSignup";
import SignupForm               from "./SignupForm";
import Toast                    from "../common/Toast";

// ── Feature badges shown at the bottom ───────────────────────────────────────
const BADGES = [
  { icon: "shield",   label: "100% Secure",         sub: "End-to-end encrypted data"       },
  { icon: "students", label: "Multi-Role Support",   sub: "Owner, Manager, Staff & Student" },
  { icon: "chart",    label: "Instant Dashboard",    sub: "Ready to use after signup"        },
];

// ── Step indicator ────────────────────────────────────────────────────────────
function StepDot({ active, done }) {
  return (
    <div style={{
      width: 10, height: 10, borderRadius: "50%",
      background: done ? COLORS.green : active ? COLORS.primary : "#CBD5E1",
      transition: "background 0.25s",
    }} />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function SignupPage({ onSuccess, onLoginClick }) {
  const {
    form, errors, touched, loading, toast,
    passwordStrength, handleChange, handleBlur, handleSubmit, dismissToast,
  } = useSignup({ onSuccess });

  // Rough "completion" indicator based on filled fields (for the dots)
  const filled = [
    form.fullName, form.mobile, form.email,
    form.password, form.confirmPassword, form.role,
  ].filter(Boolean).length;
  const totalSteps = 6;

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      background: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%)",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>

      {/* ── Background image overlay ── */}
      <img
        src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=60"
        alt=""
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }}
      />

      {/* ── Toast notification ── */}
      <Toast toast={toast} onDismiss={dismissToast} position="top-right" />

      {/* ── Main column ── */}
      <div style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: 520,
        margin: "auto", padding: "28px 20px",
      }}>

        {/* ── Logo ── */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "linear-gradient(135deg,#F59E0B,#F97316)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Icon d={icons.building} size={22} color="#fff" stroke strokeWidth={2} />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#fff" }}>
                <span style={{ color: "#F59E0B" }}>PG</span> HOSTEL
              </div>
              <div style={{ fontSize: 10, color: "#94A3B8", letterSpacing: 1 }}>MANAGEMENT SYSTEM</div>
            </div>
          </div>

          <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 800, margin: "0 0 6px" }}>
            Create Your Account ✨
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 13, margin: 0 }}>
            Join thousands of PG owners managing smarter
          </p>

          {/* ── Progress dots ── */}
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }}>
            {Array.from({ length: totalSteps }).map((_, i) => (
              <StepDot key={i} active={i === filled} done={i < filled} />
            ))}
          </div>
          <p style={{ color: "#64748B", fontSize: 11, marginTop: 6 }}>
            {filled}/{totalSteps} fields completed
          </p>
        </div>

        {/* ── White card ── */}
        <div style={{
          background: "#fff", borderRadius: 20,
          padding: "28px 28px 24px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}>
          {/* Card header */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22, paddingBottom: 18, borderBottom: "1px solid #F1F5F9" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon d={icons.user_plus} size={18} color={COLORS.primary} stroke strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.text }}>Personal Details</div>
              <div style={{ fontSize: 11, color: COLORS.muted }}>Fill in all required fields below</div>
            </div>
          </div>

          {/* The form */}
          <SignupForm
            form={form}
            errors={errors}
            touched={touched}
            loading={loading}
            passwordStrength={passwordStrength}
            onChange={handleChange}
            onBlur={handleBlur}
            onSubmit={handleSubmit}
            onLoginClick={onLoginClick}
          />
        </div>

        {/* ── Feature badges ── */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 28, flexWrap: "wrap" }}>
          {BADGES.map((b, i) => (
            <div key={i} style={{ textAlign: "center", flex: 1, minWidth: 90 }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                <Icon d={icons[b.icon]} size={22} color="#94A3B8" stroke strokeWidth={1.5} />
              </div>
              <div style={{ color: "#fff", fontSize: 11, fontWeight: 700, marginBottom: 2 }}>{b.label}</div>
              <div style={{ color: "#64748B", fontSize: 10 }}>{b.sub}</div>
            </div>
          ))}
        </div>

        {/* ── Footer ── */}
        <p style={{ textAlign: "center", color: "#475569", fontSize: 11, marginTop: 24 }}>
          © 2024 PG Hostel Management System. All rights reserved.
        </p>
      </div>
    </div>
  );
}