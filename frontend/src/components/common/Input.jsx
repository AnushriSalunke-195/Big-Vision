// src/components/common/Input.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Reusable form field components for PG Hostel Management System.
//
// Exports:
//   Input        – text / email / password / number / tel input
//   Textarea     – multiline input
//   Select       – dropdown select
//   Checkbox     – styled checkbox with label
//
// Shared Props (Input / Textarea / Select):
//   label        string        Field label shown above
//   id           string        Links label → input (auto-generated if omitted)
//   name         string        HTML name attribute
//   value        string        Controlled value
//   onChange     (e)=>void     Change handler
//   placeholder  string
//   error        string        Red helper text shown below
//   hint         string        Grey helper text shown below (ignored if error set)
//   disabled     boolean
//   required     boolean       Adds * to label
//   leftIcon     ReactNode     Icon inside left edge
//   rightIcon    ReactNode     Icon inside right edge
//   style        object        Extra wrapper styles
//
// Input extra props:
//   type         string        "text"|"email"|"password"|"number"|"tel" (default "text")
//   onTogglePass ()=>void      When provided renders eye icon to toggle password
//   showPass     boolean       Controlled show/hide state for password
// ─────────────────────────────────────────────────────────────────────────────

import { useId } from "react";
import { COLORS, Icon, icons } from "../../constants";

// ── Shared styles ─────────────────────────────────────────────────────────────
function fieldBox(error, disabled) {
  return {
    display:     "flex",
    alignItems:  "center",
    gap:         10,
    border:      `1.5px solid ${error ? COLORS.red : disabled ? "#E2E8F0" : "#CBD5E1"}`,
    borderRadius: 10,
    padding:     "10px 14px",
    background:  disabled ? "#F8FAFC" : "#fff",
    transition:  "border-color 0.15s",
  };
}

function inputBase(disabled) {
  return {
    border:     "none",
    outline:    "none",
    fontSize:   13,
    flex:       1,
    color:      disabled ? COLORS.muted : COLORS.text,
    background: "transparent",
    cursor:     disabled ? "not-allowed" : "text",
  };
}

function Label({ htmlFor, children, required }) {
  return (
    <label
      htmlFor={htmlFor}
      style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 6 }}
    >
      {children}
      {required && <span style={{ color: COLORS.red, marginLeft: 3 }}>*</span>}
    </label>
  );
}

function HelperText({ error, hint }) {
  if (!error && !hint) return null;
  return (
    <p style={{ fontSize: 11, marginTop: 5, marginBottom: 0, color: error ? COLORS.red : COLORS.muted }}>
      {error || hint}
    </p>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({
  label,
  id,
  name,
  type        = "text",
  value,
  onChange,
  placeholder,
  error,
  hint,
  disabled    = false,
  required    = false,
  leftIcon    = null,
  rightIcon   = null,
  onTogglePass,
  showPass,
  style       = {},
}) {
  const autoId    = useId();
  const fieldId   = id ?? autoId;
  const inputType = type === "password" ? (showPass ? "text" : "password") : type;

  return (
    <div style={{ marginBottom: 16, ...style }}>
      {label && <Label htmlFor={fieldId} required={required}>{label}</Label>}

      <div
        style={fieldBox(error, disabled)}
        onFocus={e  => { if (!disabled) e.currentTarget.style.borderColor = error ? COLORS.red : COLORS.primary; }}
        onBlur={e   => { e.currentTarget.style.borderColor = error ? COLORS.red : disabled ? "#E2E8F0" : "#CBD5E1"; }}
      >
        {leftIcon && <span style={{ display: "flex", flexShrink: 0 }}>{leftIcon}</span>}

        <input
          id={fieldId}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          style={inputBase(disabled)}
        />

        {/* Password toggle eye */}
        {type === "password" && onTogglePass && (
          <button
            type="button"
            onClick={onTogglePass}
            style={{ border: "none", background: "none", cursor: "pointer", padding: 0, display: "flex" }}
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            <Icon d={icons.eye} size={16} color={showPass ? COLORS.primary : COLORS.muted} stroke strokeWidth={2} />
          </button>
        )}

        {rightIcon && !onTogglePass && (
          <span style={{ display: "flex", flexShrink: 0 }}>{rightIcon}</span>
        )}
      </div>

      <HelperText error={error} hint={hint} />
    </div>
  );
}

// ── Textarea ──────────────────────────────────────────────────────────────────
export function Textarea({
  label,
  id,
  name,
  value,
  onChange,
  placeholder,
  error,
  hint,
  disabled  = false,
  required  = false,
  rows      = 4,
  style     = {},
}) {
  const autoId  = useId();
  const fieldId = id ?? autoId;

  return (
    <div style={{ marginBottom: 16, ...style }}>
      {label && <Label htmlFor={fieldId} required={required}>{label}</Label>}

      <textarea
        id={fieldId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        rows={rows}
        style={{
          width:        "100%",
          padding:      "10px 14px",
          fontSize:     13,
          color:        disabled ? COLORS.muted : COLORS.text,
          border:       `1.5px solid ${error ? COLORS.red : "#CBD5E1"}`,
          borderRadius: 10,
          outline:      "none",
          resize:       "vertical",
          background:   disabled ? "#F8FAFC" : "#fff",
          boxSizing:    "border-box",
          transition:   "border-color 0.15s",
          fontFamily:   "inherit",
        }}
        onFocus={e => { e.currentTarget.style.borderColor = error ? COLORS.red : COLORS.primary; }}
        onBlur={e  => { e.currentTarget.style.borderColor = error ? COLORS.red : "#CBD5E1"; }}
      />

      <HelperText error={error} hint={hint} />
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
// options: [{ value, label }]
export function Select({
  label,
  id,
  name,
  value,
  onChange,
  options   = [],
  placeholder,
  error,
  hint,
  disabled  = false,
  required  = false,
  style     = {},
}) {
  const autoId  = useId();
  const fieldId = id ?? autoId;

  return (
    <div style={{ marginBottom: 16, ...style }}>
      {label && <Label htmlFor={fieldId} required={required}>{label}</Label>}

      <div style={{ position: "relative" }}>
        <select
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          style={{
            width:        "100%",
            padding:      "10px 36px 10px 14px",
            fontSize:     13,
            color:        value ? COLORS.text : COLORS.muted,
            border:       `1.5px solid ${error ? COLORS.red : "#CBD5E1"}`,
            borderRadius: 10,
            outline:      "none",
            background:   disabled ? "#F8FAFC" : "#fff",
            appearance:   "none",
            cursor:       disabled ? "not-allowed" : "pointer",
            transition:   "border-color 0.15s",
            fontFamily:   "inherit",
          }}
          onFocus={e => { e.currentTarget.style.borderColor = error ? COLORS.red : COLORS.primary; }}
          onBlur={e  => { e.currentTarget.style.borderColor = error ? COLORS.red : "#CBD5E1"; }}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        {/* Custom caret */}
        <span style={{
          position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
          pointerEvents: "none", color: COLORS.muted, fontSize: 11,
        }}>▾</span>
      </div>

      <HelperText error={error} hint={hint} />
    </div>
  );
}

// ── Checkbox ──────────────────────────────────────────────────────────────────
export function Checkbox({
  label,
  id,
  name,
  checked,
  onChange,
  disabled = false,
  style    = {},
}) {
  const autoId  = useId();
  const fieldId = id ?? autoId;

  return (
    <label
      htmlFor={fieldId}
      style={{
        display:    "inline-flex",
        alignItems: "center",
        gap:        8,
        cursor:     disabled ? "not-allowed" : "pointer",
        opacity:    disabled ? 0.55 : 1,
        fontSize:   13,
        color:      COLORS.text,
        ...style,
      }}
    >
      <input
        id={fieldId}
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={{ width: 15, height: 15, accentColor: COLORS.primary, cursor: "inherit" }}
      />
      {label}
    </label>
  );
}

// Default export for convenience (most common usage)
export default Input;