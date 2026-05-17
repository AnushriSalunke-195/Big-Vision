// LoginForm.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Handles the Email + Password login tab inside the LoginPage.
// Props:
//   onLogin  – () => void   called when the user clicks "Sign In"
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { COLORS, Icon, icons } from "../../constants";

export default function LoginForm({ onLogin }) {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error,    setError]    = useState("");

  // ── Simple client-side validation ────────────────────────────────────────
  function validate() {
    if (!email.trim())    { setError("Email is required.");    return false; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Enter a valid email."); return false; }
    if (!password.trim()) { setError("Password is required."); return false; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return false; }
    setError("");
    return true;
  }

  function handleSubmit() {
    if (validate()) onLogin({ email, password });
  }

  // ── Input wrapper style ───────────────────────────────────────────────────
  const inputBox = {
    display: "flex", alignItems: "center", gap: 10,
    border: `1.5px solid ${error ? COLORS.red : "#E2E8F0"}`,
    borderRadius: 10, padding: "10px 14px",
    transition: "border-color 0.15s",
  };

  return (
    <div>
      {/* ── Email ── */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, display: "block", marginBottom: 6 }}>
          Email Address
        </label>
        <div style={inputBox}>
          <Icon d={icons.profile} size={16} color={COLORS.muted} stroke strokeWidth={2} />
          <input
            type="email"
            value={email}
            onChange={e => { setEmail(e.target.value); setError(""); }}
            placeholder="Enter your email"
            style={{ border: "none", outline: "none", fontSize: 13, flex: 1, color: COLORS.text, background: "transparent" }}
          />
        </div>
      </div>

      {/* ── Password ── */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>Password</label>
          <span style={{ fontSize: 12, color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}>
            Forgot Password?
          </span>
        </div>
        <div style={inputBox}>
          <Icon d={icons.lock} size={16} color={COLORS.muted} stroke strokeWidth={2} />
          <input
            type={showPass ? "text" : "password"}
            value={password}
            onChange={e => { setPassword(e.target.value); setError(""); }}
            placeholder="Enter your password"
            style={{ border: "none", outline: "none", fontSize: 13, flex: 1, color: COLORS.text, background: "transparent" }}
          />
          <button
            type="button"
            onClick={() => setShowPass(p => !p)}
            style={{ border: "none", background: "none", cursor: "pointer", padding: 0, display: "flex" }}
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            <Icon d={icons.eye} size={16} color={showPass ? COLORS.primary : COLORS.muted} stroke strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ── Validation error ── */}
      {error && (
        <p style={{ fontSize: 12, color: COLORS.red, marginBottom: 12, marginTop: -8 }}>
          {error}
        </p>
      )}

      {/* ── Remember me ── */}
      <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={remember}
          onChange={e => setRemember(e.target.checked)}
          style={{ width: 15, height: 15, accentColor: COLORS.primary }}
        />
        <span style={{ fontSize: 13, color: COLORS.muted }}>Remember me</span>
      </label>

      {/* ── Sign In button ── */}
      <button
        type="button"
        onClick={handleSubmit}
        style={{
          width: "100%", padding: "13px",
          background: COLORS.primary, color: "#fff",
          border: "none", borderRadius: 12,
          fontSize: 15, fontWeight: 700, cursor: "pointer",
          transition: "background 0.15s",
        }}
        onMouseEnter={e => (e.currentTarget.style.background = COLORS.primaryDark)}
        onMouseLeave={e => (e.currentTarget.style.background = COLORS.primary)}
      >
        Sign In
      </button>
    </div>
  );
}