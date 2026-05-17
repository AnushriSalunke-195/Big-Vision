// src/components/auth/SignupForm.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Pure UI form — receives all state and handlers from SignupPage via props.
// Contains zero business logic (validation, API, toasts live in useSignup.js).
//
// Props (all provided by SignupPage):
//   form             object    { fullName, mobile, email, password, confirmPassword, role, agreeTerms }
//   errors           object    Per-field error strings
//   touched          object    Per-field touched flags
//   loading          boolean   Show spinner on submit button
//   passwordStrength object    { score:0-4, label, color }
//   onChange         (name, value) => void
//   onBlur           (name) => void
//   onSubmit         () => void
//   onLoginClick     () => void   Navigate back to login
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { COLORS, Icon, icons } from "../../constants";
import { ROLE_OPTIONS } from "./useSignup";

// ── Helpers ───────────────────────────────────────────────────────────────────
function FieldLabel({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 6 }}>
      {children}
      {required && <span style={{ color: COLORS.red, marginLeft: 3 }}>*</span>}
    </label>
  );
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p style={{ fontSize: 11, color: COLORS.red, marginTop: 5, marginBottom: 0, display: "flex", alignItems: "center", gap: 4 }}>
      <svg width={11} height={11} viewBox="0 0 24 24" fill={COLORS.red}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
      {message}
    </p>
  );
}

function InputBox({ id, type = "text", value, onChange, onBlur, placeholder, error, disabled, leftIcon, rightSlot }) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? COLORS.red : focused ? COLORS.primary : "#CBD5E1";

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      border: `1.5px solid ${borderColor}`,
      borderRadius: 10, padding: "10px 14px",
      background: disabled ? "#F8FAFC" : "#fff",
      transition: "border-color 0.15s",
    }}>
      {leftIcon && <span style={{ display: "flex", flexShrink: 0, color: focused ? COLORS.primary : COLORS.muted }}>{leftIcon}</span>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => { setFocused(false); onBlur?.(); }}
        placeholder={placeholder}
        disabled={disabled}
        style={{ border: "none", outline: "none", fontSize: 13, flex: 1, color: COLORS.text, background: "transparent", cursor: disabled ? "not-allowed" : "text" }}
      />
      {rightSlot}
    </div>
  );
}

// ── Password strength bar ─────────────────────────────────────────────────────
function StrengthBar({ strength }) {
  if (!strength.score) return null;
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{
            flex: 1, height: 4, borderRadius: 4,
            background: i <= strength.score ? strength.color : "#E2E8F0",
            transition: "background 0.25s",
          }} />
        ))}
      </div>
      <span style={{ fontSize: 11, color: strength.color, fontWeight: 600 }}>{strength.label}</span>
    </div>
  );
}

// ── Role card grid ────────────────────────────────────────────────────────────
function RoleSelector({ value, onChange, onBlur, error }) {
  const roles = ROLE_OPTIONS.filter(r => r.value); // skip placeholder
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {roles.map(role => {
          const selected = value === role.value;
          return (
            <button
              key={role.value}
              type="button"
              onClick={() => { onChange(role.value); onBlur?.(); }}
              style={{
                padding: "10px 12px",
                border: `2px solid ${selected ? COLORS.primary : "#E2E8F0"}`,
                borderRadius: 10,
                background: selected ? "#EFF6FF" : "#fff",
                color: selected ? COLORS.primary : COLORS.text,
                fontSize: 13,
                fontWeight: selected ? 700 : 500,
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              {role.label}
            </button>
          );
        })}
      </div>
      <FieldError message={error} />
    </div>
  );
}

// ── Eye toggle button ─────────────────────────────────────────────────────────
function EyeToggle({ show, onToggle }) {
  return (
    <button type="button" onClick={onToggle} style={{ border: "none", background: "none", cursor: "pointer", padding: 0, display: "flex", flexShrink: 0 }} aria-label={show ? "Hide" : "Show"}>
      <Icon d={icons.eye} size={16} color={show ? COLORS.primary : COLORS.muted} stroke strokeWidth={2} />
    </button>
  );
}

// ── Main form component ───────────────────────────────────────────────────────
export default function SignupForm({ form, errors, touched, loading, passwordStrength, onChange, onBlur, onSubmit, onLoginClick }) {
  const [showPass,    setShowPass]    = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div>

      {/* ── Row: Full Name + Mobile ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 0 }}>

        {/* Full Name */}
        <div style={{ marginBottom: 14 }}>
          <FieldLabel htmlFor="fullName" required>Full Name</FieldLabel>
          <InputBox
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={e => onChange("fullName", e.target.value)}
            onBlur={() => onBlur("fullName")}
            placeholder="Rahul Sharma"
            error={touched.fullName && errors.fullName}
            leftIcon={<Icon d={icons.profile} size={16} color={COLORS.muted} stroke strokeWidth={2} />}
          />
          <FieldError message={touched.fullName && errors.fullName} />
        </div>

        {/* Mobile */}
        <div style={{ marginBottom: 14 }}>
          <FieldLabel htmlFor="mobile" required>Mobile Number</FieldLabel>
          <InputBox
            id="mobile"
            type="tel"
            value={form.mobile}
            onChange={e => onChange("mobile", e.target.value.replace(/\D/g, ""))}
            onBlur={() => onBlur("mobile")}
            placeholder="9876543210"
            error={touched.mobile && errors.mobile}
            leftIcon={<Icon d={icons.mobile} size={16} color={COLORS.muted} stroke strokeWidth={2} />}
          />
          <FieldError message={touched.mobile && errors.mobile} />
        </div>
      </div>

      {/* ── Email ── */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel htmlFor="email" required>Email Address</FieldLabel>
        <InputBox
          id="email"
          type="email"
          value={form.email}
          onChange={e => onChange("email", e.target.value)}
          onBlur={() => onBlur("email")}
          placeholder="rahul@example.com"
          error={touched.email && errors.email}
          leftIcon={<Icon d={icons.mail} size={16} color={COLORS.muted} stroke strokeWidth={2} />}
        />
        <FieldError message={touched.email && errors.email} />
      </div>

      {/* ── Password ── */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel htmlFor="password" required>Password</FieldLabel>
        <InputBox
          id="password"
          type={showPass ? "text" : "password"}
          value={form.password}
          onChange={e => onChange("password", e.target.value)}
          onBlur={() => onBlur("password")}
          placeholder="Min 8 chars, 1 uppercase, 1 number"
          error={touched.password && errors.password}
          leftIcon={<Icon d={icons.lock} size={16} color={COLORS.muted} stroke strokeWidth={2} />}
          rightSlot={<EyeToggle show={showPass} onToggle={() => setShowPass(p => !p)} />}
        />
        <StrengthBar strength={passwordStrength} />
        <FieldError message={touched.password && errors.password} />
      </div>

      {/* ── Confirm Password ── */}
      <div style={{ marginBottom: 14 }}>
        <FieldLabel htmlFor="confirmPassword" required>Confirm Password</FieldLabel>
        <InputBox
          id="confirmPassword"
          type={showConfirm ? "text" : "password"}
          value={form.confirmPassword}
          onChange={e => onChange("confirmPassword", e.target.value)}
          onBlur={() => onBlur("confirmPassword")}
          placeholder="Re-enter your password"
          error={touched.confirmPassword && errors.confirmPassword}
          leftIcon={<Icon d={icons.lock} size={16} color={COLORS.muted} stroke strokeWidth={2} />}
          rightSlot={
            form.confirmPassword && form.confirmPassword === form.password
              ? <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={COLORS.green} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              : <EyeToggle show={showConfirm} onToggle={() => setShowConfirm(p => !p)} />
          }
        />
        <FieldError message={touched.confirmPassword && errors.confirmPassword} />
      </div>

      {/* ── Role selection ── */}
      <div style={{ marginBottom: 18 }}>
        <FieldLabel required>Select Your Role</FieldLabel>
        <RoleSelector
          value={form.role}
          onChange={v => onChange("role", v)}
          onBlur={() => onBlur("role")}
          error={touched.role && errors.role}
        />
      </div>

      {/* ── Terms ── */}
      <div style={{ marginBottom: 22 }}>
        <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={form.agreeTerms}
            onChange={e => { onChange("agreeTerms", e.target.checked); onBlur("agreeTerms"); }}
            style={{ width: 15, height: 15, marginTop: 2, accentColor: COLORS.primary, flexShrink: 0 }}
          />
          <span style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.6 }}>
            I agree to the{" "}
            <span style={{ color: COLORS.primary, fontWeight: 600, cursor: "pointer" }}>Terms of Service</span>
            {" "}and{" "}
            <span style={{ color: COLORS.primary, fontWeight: 600, cursor: "pointer" }}>Privacy Policy</span>
          </span>
        </label>
        <FieldError message={touched.agreeTerms && errors.agreeTerms} />
      </div>

      {/* ── Submit ── */}
      <button
        type="button"
        onClick={onSubmit}
        disabled={loading}
        style={{
          width: "100%", padding: "13px",
          background: loading ? "#93C5FD" : COLORS.primary,
          color: "#fff", border: "none", borderRadius: 12,
          fontSize: 15, fontWeight: 700,
          cursor: loading ? "not-allowed" : "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          transition: "background 0.15s",
        }}
        onMouseEnter={e => { if (!loading) e.currentTarget.style.background = COLORS.primaryDark; }}
        onMouseLeave={e => { if (!loading) e.currentTarget.style.background = COLORS.primary; }}
      >
        {loading ? (
          <>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" style={{ animation: "signup-spin 0.7s linear infinite" }}>
              <circle cx="12" cy="12" r="10" strokeOpacity={0.3} />
              <path d="M12 2a10 10 0 0 1 10 10" />
            </svg>
            <style>{`@keyframes signup-spin { to { transform:rotate(360deg); } }`}</style>
            Creating account…
          </>
        ) : "Create Account"}
      </button>

      {/* ── Login redirect ── */}
      <p style={{ textAlign: "center", fontSize: 13, color: COLORS.muted, marginTop: 18, marginBottom: 0 }}>
        Already have an account?{" "}
        <span onClick={onLoginClick} style={{ color: COLORS.primary, fontWeight: 700, cursor: "pointer" }}>
          Sign In
        </span>
      </p>
    </div>
  );
}