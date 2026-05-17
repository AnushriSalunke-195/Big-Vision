// OTPInput.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Two-step OTP login:
//   Step 1 – Enter phone number and click "Send OTP".
//   Step 2 – Enter the 6-digit OTP (auto-advances between boxes).
//
// Props:
//   onLogin  – () => void   called after a successful OTP verification
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useRef, useEffect } from "react";
import { COLORS, Icon, icons } from "../../constants";

const OTP_LENGTH = 6;

// ── Country codes list (abbreviated) ─────────────────────────────────────────
const COUNTRY_CODES = [
  { code: "+91",  flag: "🇮🇳", name: "India" },
  { code: "+1",   flag: "🇺🇸", name: "USA" },
  { code: "+44",  flag: "🇬🇧", name: "UK" },
  { code: "+61",  flag: "🇦🇺", name: "Australia" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
];

// ── Reusable digit box ────────────────────────────────────────────────────────
function OtpBox({ inputRef, value, onChange, onKeyDown, onPaste }) {
  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"
      maxLength={1}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      onPaste={onPaste}
      style={{
        width: 44, height: 52, textAlign: "center",
        fontSize: 20, fontWeight: 700, color: COLORS.text,
        border: `2px solid ${value ? COLORS.primary : "#E2E8F0"}`,
        borderRadius: 10, outline: "none", caretColor: COLORS.primary,
        background: value ? "#EFF6FF" : "#fff",
        transition: "border-color 0.15s, background 0.15s",
      }}
    />
  );
}

// ── Timer hook ────────────────────────────────────────────────────────────────
function useCountdown(initialSeconds) {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  function start() {
    setSeconds(initialSeconds);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) { clearInterval(intervalRef.current); return 0; }
        return s - 1;
      });
    }, 1000);
  }

  useEffect(() => () => clearInterval(intervalRef.current), []);

  return { seconds, start, done: seconds === 0 };
}

// ── Main component ────────────────────────────────────────────────────────────
export default function OTPInput({ onLogin }) {
  const [step,          setStep]          = useState("phone"); // "phone" | "otp"
  const [phone,         setPhone]         = useState("");
  const [countryCode,   setCountryCode]   = useState(COUNTRY_CODES[0]);
  const [showDropdown,  setShowDropdown]  = useState(false);
  const [digits,        setDigits]        = useState(Array(OTP_LENGTH).fill(""));
  const [phoneError,    setPhoneError]    = useState("");
  const [otpError,      setOtpError]      = useState("");
  const [verifying,     setVerifying]     = useState(false);
  const timer = useCountdown(30);

  const inputRefs = useRef(Array.from({ length: OTP_LENGTH }, () => null));

  // ── Phone validation ──────────────────────────────────────────────────────
  function handleSendOtp() {
    if (!/^\d{7,15}$/.test(phone.replace(/\s/g, ""))) {
      setPhoneError("Enter a valid mobile number.");
      return;
    }
    setPhoneError("");
    setStep("otp");
    timer.start();
    // In production: call your OTP API here
    console.log("OTP sent to", countryCode.code + phone);
  }

  // ── OTP digit handlers ────────────────────────────────────────────────────
  function handleChange(idx, e) {
    const val = e.target.value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = val;
    setDigits(next);
    setOtpError("");
    if (val && idx < OTP_LENGTH - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  }

  function handleKeyDown(idx, e) {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  }

  function handlePaste(e) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    const next = [...digits];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  // ── Verify OTP ────────────────────────────────────────────────────────────
  function handleVerify() {
    const code = digits.join("");
    if (code.length < OTP_LENGTH) {
      setOtpError("Please enter all 6 digits.");
      return;
    }
    setVerifying(true);
    // Simulate async verification (replace with real API call)
    setTimeout(() => {
      setVerifying(false);
      // Accept any 6-digit code for demo
      onLogin({ phone: countryCode.code + phone });
    }, 1200);
  }

  // ── Resend ────────────────────────────────────────────────────────────────
  function handleResend() {
    if (!timer.done) return;
    setDigits(Array(OTP_LENGTH).fill(""));
    setOtpError("");
    timer.start();
    console.log("OTP resent to", countryCode.code + phone);
  }

  // ─────────────────────────────────────────────────────────────────────────
  if (step === "phone") {
    return (
      <div>
        <p style={{ fontSize: 13, color: COLORS.muted, textAlign: "center", marginBottom: 20, lineHeight: 1.6 }}>
          We will send you a One Time Password<br />on your mobile number
        </p>

        {/* Phone input row */}
        <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
          {/* Country code picker */}
          <div style={{ position: "relative" }}>
            <button
              type="button"
              onClick={() => setShowDropdown(d => !d)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                border: "1.5px solid #E2E8F0", borderRadius: 10,
                padding: "10px 10px", background: "#fff", cursor: "pointer",
                fontSize: 13, fontWeight: 600, width: 88, justifyContent: "space-between",
              }}
            >
              <span>{countryCode.flag} {countryCode.code}</span>
              <span style={{ color: COLORS.muted, fontSize: 10 }}>▾</span>
            </button>

            {showDropdown && (
              <div style={{
                position: "absolute", top: "110%", left: 0, zIndex: 100,
                background: "#fff", border: "1px solid #E2E8F0",
                borderRadius: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                minWidth: 160, overflow: "hidden",
              }}>
                {COUNTRY_CODES.map(c => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => { setCountryCode(c); setShowDropdown(false); }}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      width: "100%", padding: "9px 14px",
                      background: c.code === countryCode.code ? "#EFF6FF" : "transparent",
                      border: "none", cursor: "pointer", fontSize: 13, textAlign: "left",
                    }}
                  >
                    <span>{c.flag}</span>
                    <span style={{ flex: 1 }}>{c.name}</span>
                    <span style={{ color: COLORS.muted }}>{c.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Number input */}
          <div style={{
            flex: 1, display: "flex", alignItems: "center", gap: 10,
            border: `1.5px solid ${phoneError ? COLORS.red : "#E2E8F0"}`,
            borderRadius: 10, padding: "10px 14px",
          }}>
            <Icon d={icons.mobile} size={16} color={COLORS.muted} stroke strokeWidth={2} />
            <input
              type="tel"
              value={phone}
              onChange={e => { setPhone(e.target.value.replace(/\D/g, "")); setPhoneError(""); }}
              placeholder="Enter mobile number"
              style={{ border: "none", outline: "none", fontSize: 13, flex: 1, color: COLORS.text, background: "transparent" }}
            />
          </div>
        </div>

        {phoneError && (
          <p style={{ fontSize: 12, color: COLORS.red, marginBottom: 12 }}>{phoneError}</p>
        )}

        <button
          type="button"
          onClick={handleSendOtp}
          style={{
            width: "100%", padding: "13px",
            background: "transparent", color: COLORS.primary,
            border: `2px solid ${COLORS.primary}`, borderRadius: 12,
            fontSize: 15, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5,
            transition: "background 0.15s, color 0.15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = COLORS.primary; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = COLORS.primary; }}
        >
          Send OTP
        </button>
      </div>
    );
  }

  // ── Step 2: OTP entry ─────────────────────────────────────────────────────
  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{
          width: 52, height: 52, borderRadius: "50%",
          background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 12px",
        }}>
          <Icon d={icons.mobile} size={24} color={COLORS.primary} stroke strokeWidth={2} />
        </div>
        <p style={{ fontSize: 13, color: COLORS.muted, margin: 0, lineHeight: 1.6 }}>
          OTP sent to <strong style={{ color: COLORS.text }}>{countryCode.code} {phone}</strong>
          <button
            type="button"
            onClick={() => { setStep("phone"); setDigits(Array(OTP_LENGTH).fill("")); setOtpError(""); }}
            style={{ border: "none", background: "none", color: COLORS.primary, cursor: "pointer", fontSize: 12, marginLeft: 6, fontWeight: 600 }}
          >
            Change
          </button>
        </p>
      </div>

      {/* OTP boxes */}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 8 }}>
        {digits.map((d, i) => (
          <OtpBox
            key={i}
            inputRef={el => (inputRefs.current[i] = el)}
            value={d}
            onChange={e => handleChange(i, e)}
            onKeyDown={e => handleKeyDown(i, e)}
            onPaste={i === 0 ? handlePaste : undefined}
          />
        ))}
      </div>

      {otpError && (
        <p style={{ fontSize: 12, color: COLORS.red, textAlign: "center", marginBottom: 8 }}>{otpError}</p>
      )}

      {/* Resend timer */}
      <p style={{ textAlign: "center", fontSize: 12, color: COLORS.muted, marginBottom: 20 }}>
        {timer.done ? (
          <>Didn't receive?{" "}
            <span
              onClick={handleResend}
              style={{ color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}
            >Resend OTP</span>
          </>
        ) : (
          <>Resend OTP in <strong style={{ color: COLORS.primary }}>00:{String(timer.seconds).padStart(2, "0")}</strong></>
        )}
      </p>

      {/* Verify button */}
      <button
        type="button"
        onClick={handleVerify}
        disabled={verifying}
        style={{
          width: "100%", padding: "13px",
          background: verifying ? "#93C5FD" : COLORS.primary,
          color: "#fff", border: "none", borderRadius: 12,
          fontSize: 15, fontWeight: 700, cursor: verifying ? "not-allowed" : "pointer",
          transition: "background 0.15s",
        }}
      >
        {verifying ? "Verifying…" : "Verify & Login"}
      </button>
    </div>
  );
}