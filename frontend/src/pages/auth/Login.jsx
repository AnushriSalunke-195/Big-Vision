// LoginPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Full login page that composes:
//   LoginForm  – email + password tab
//   OTPInput   – mobile OTP tab
//
// Props:
//   onLogin  – (userData) => void   bubble the auth result to App
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { COLORS, Icon, icons } from "../../constants";
import LoginForm from "../../components/auth/LoginForm";
import OTPInput  from "../../components/auth/OTPInput";
// LoginPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Full login page that composes:
//   LoginForm  – email + password tab
//   OTPInput   – mobile OTP tab
//
// Props:
//   onLogin  – (userData) => void   bubble the auth result to App
// ─────────────────────────────────────────────────────────────────────────────

const TABS = [
  { key: "email", label: "Login with Email",        icon: "mail"   },
  { key: "otp",   label: "Login with Mobile (OTP)", icon: "mobile" },
];

const BADGES = [
  { icon: "shield",   label: "Secure & Reliable",    sub: "Your data is 100% safe with us"          },
  { icon: "students", label: "Multi-Owner Support",   sub: "Manage multiple PGs easily"              },
  { icon: "chart",    label: "Smart Management",      sub: "Analytics & reports at your fingertips"  },
];

export default function LoginPage({ onLogin, onSignupClick }) {
  const [activeTab, setActiveTab] = useState("email");

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      background: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%)",
      position: "relative", overflow: "hidden",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>
      {/* Background image overlay */}
      <img
        src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=60"
        alt=""
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.2 }}
      />

      {/* ── Centered form column ── */}
      <div style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: 440,
        margin: "auto", padding: "24px 20px",
      }}>

        {/* ── Logo ── */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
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
          <h1 style={{ color: "#fff", fontSize: 26, fontWeight: 800, margin: 0, marginBottom: 6 }}>
            Welcome Back! 👋
          </h1>
          <p style={{ color: "#94A3B8", fontSize: 14, margin: 0 }}>
            Sign in to continue to your account
          </p>
        </div>

        {/* ── White card ── */}
        <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>

          {/* ── Tabs ── */}
          <div style={{ display: "flex", borderBottom: "2px solid #E2E8F0", marginBottom: 24 }}>
            {TABS.map(t => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                style={{
                  flex: 1, padding: "10px 6px", border: "none", background: "none", cursor: "pointer",
                  fontSize: 12, fontWeight: 600,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  color: activeTab === t.key ? COLORS.primary : COLORS.muted,
                  borderBottom: activeTab === t.key
                    ? `2px solid ${COLORS.primary}`
                    : "2px solid transparent",
                  marginBottom: -2,
                  transition: "color 0.15s, border-color 0.15s",
                }}
              >
                <Icon
                  d={icons[t.icon]} size={14}
                  color={activeTab === t.key ? COLORS.primary : COLORS.muted}
                  stroke strokeWidth={2}
                />
                {t.label}
              </button>
            ))}
          </div>

          {/* ── Active form ── */}
          {activeTab === "email"
            ? <LoginForm onLogin={onLogin} />
            : <OTPInput  onLogin={onLogin} />
          }

          {/* ── Sign up link ── */}
          <p style={{ textAlign: "center", fontSize: 13, color: COLORS.muted, marginTop: 20, marginBottom: 0 }}>
            Don't have an account?{" "}
            <span onClick={onSignupClick} style={{ color: COLORS.primary, fontWeight: 700, cursor: "pointer" }}>Sign Up</span>
          </p>
        </div>

        {/* ── OR divider (email tab only) ── */}
        {activeTab === "email" && (
          <div style={{
            marginTop: 20, background: "rgba(255,255,255,0.08)",
            borderRadius: 16, padding: 20, border: "1px solid rgba(255,255,255,0.15)",
          }}>
            <p style={{ textAlign: "center", color: "#94A3B8", fontSize: 11, margin: "0 0 12px", letterSpacing: 2, fontWeight: 600 }}>
              — OR —
            </p>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <Icon d={icons.mobile} size={18} color="#94A3B8" stroke strokeWidth={2} />
              <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>Login with Mobile (OTP)</span>
            </div>
            <p style={{ textAlign: "center", color: "#94A3B8", fontSize: 12, margin: 0, lineHeight: 1.5 }}>
              We will send you a One Time Password on your mobile number
            </p>
          </div>
        )}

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