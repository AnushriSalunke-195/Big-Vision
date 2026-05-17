// src/components/auth/useSignup.js
// ─────────────────────────────────────────────────────────────────────────────
// Custom hook that owns all SignupPage logic:
//   • field state
//   • per-field validation + password strength
//   • async API call (swap the BASE_URL for your real backend)
//   • toast notification state
//
// Returns everything the SignupPage and SignupForm need — no business
// logic lives in the UI components.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback } from "react";

// ── API config — change BASE_URL to your real endpoint ───────────────────────
const BASE_URL = "https://api.example.com"; // TODO: replace with your API URL

// ── Role options (shared with the form) ──────────────────────────────────────
export const ROLE_OPTIONS = [
  { value: "",        label: "Select your role"         },
  { value: "owner",   label: "🏠  PG Owner"              },
  { value: "manager", label: "📋  Property Manager"      },
  { value: "staff",   label: "👷  Staff / Caretaker"     },
  { value: "student", label: "🎓  Student / Tenant"      },
];

// ── Initial form state ────────────────────────────────────────────────────────
const INITIAL_FORM = {
  fullName:        "",
  mobile:          "",
  email:           "",
  password:        "",
  confirmPassword: "",
  role:            "",
  agreeTerms:      false,
};

const INITIAL_ERRORS = Object.fromEntries(Object.keys(INITIAL_FORM).map(k => [k, ""]));

// ── Password strength ─────────────────────────────────────────────────────────
// Returns { score: 0–4, label, color }
export function getPasswordStrength(password) {
  if (!password) return { score: 0, label: "", color: "#E2E8F0" };
  let score = 0;
  if (password.length >= 8)              score++;
  if (/[A-Z]/.test(password))           score++;
  if (/[0-9]/.test(password))           score++;
  if (/[^A-Za-z0-9]/.test(password))    score++;

  const map = [
    { label: "Too weak",  color: "#EF4444" },
    { label: "Weak",      color: "#F97316" },
    { label: "Fair",      color: "#F59E0B" },
    { label: "Good",      color: "#10B981" },
    { label: "Strong",    color: "#2563EB" },
  ];
  return { score, ...map[score] };
}

// ── Field-level validators ────────────────────────────────────────────────────
function validateField(name, value, allValues) {
  switch (name) {
    case "fullName":
      if (!value.trim())               return "Full name is required.";
      if (value.trim().length < 2)     return "Name must be at least 2 characters.";
      if (!/^[a-zA-Z\s'.]+$/.test(value)) return "Name can only contain letters, spaces, apostrophes or dots.";
      return "";

    case "mobile":
      if (!value.trim())               return "Mobile number is required.";
      if (!/^\d{10,15}$/.test(value.replace(/[\s\-()]/g, "")))
                                       return "Enter a valid 10–15 digit mobile number.";
      return "";

    case "email":
      if (!value.trim())               return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                                       return "Enter a valid email address.";
      return "";

    case "password":
      if (!value)                      return "Password is required.";
      if (value.length < 8)            return "Password must be at least 8 characters.";
      if (!/[A-Z]/.test(value))        return "Include at least one uppercase letter.";
      if (!/[0-9]/.test(value))        return "Include at least one number.";
      return "";

    case "confirmPassword":
      if (!value)                      return "Please confirm your password.";
      if (value !== allValues.password) return "Passwords do not match.";
      return "";

    case "role":
      if (!value)                      return "Please select a role.";
      return "";

    case "agreeTerms":
      if (!value)                      return "You must accept the Terms & Privacy Policy.";
      return "";

    default:
      return "";
  }
}

// ── Mock API call — replace with your real fetch/axios ───────────────────────
async function callSignupAPI(payload) {
  // Simulate network latency
  await new Promise(r => setTimeout(r, 1500));

  // Simulate duplicate-email error for demo
  if (payload.email === "test@test.com") {
    const err = new Error("An account with this email already exists.");
    err.code  = "EMAIL_EXISTS";
    throw err;
  }

  // On success return the created user object
  return {
    id:    "usr_" + Math.random().toString(36).slice(2, 9),
    name:  payload.fullName,
    email: payload.email,
    role:  payload.role,
    token: "mock_jwt_token_" + Date.now(),
  };

  /* ── Real API example ──────────────────────────────────────────────────────
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err  = new Error(body.message ?? "Signup failed. Please try again.");
    err.code   = body.code ?? "UNKNOWN";
    throw err;
  }
  return res.json();
  ─────────────────────────────────────────────────────────────────────────── */
}

// ── The hook ──────────────────────────────────────────────────────────────────
export default function useSignup({ onSuccess } = {}) {
  const [form,    setForm]    = useState(INITIAL_FORM);
  const [errors,  setErrors]  = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast,   setToast]   = useState(null); // { type:"success"|"error", message }

  // ── Show / hide toast ─────────────────────────────────────────────────────
  const showToast = useCallback((type, message, duration = 4000) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), duration);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  // ── Update a single field ─────────────────────────────────────────────────
  const handleChange = useCallback((name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));

    // Live-validate only once the field has been touched
    if (touched[name]) {
      const newForm = { ...form, [name]: value };
      setErrors(prev => ({ ...prev, [name]: validateField(name, value, newForm) }));

      // Also re-validate confirmPassword when password changes
      if (name === "password" && touched.confirmPassword) {
        setErrors(prev => ({
          ...prev,
          confirmPassword: validateField("confirmPassword", newForm.confirmPassword, newForm),
        }));
      }
    }
  }, [form, touched]);

  // ── Mark field as touched on blur ─────────────────────────────────────────
  const handleBlur = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({
      ...prev,
      [name]: validateField(name, form[name], form),
    }));
  }, [form]);

  // ── Validate all fields before submit ─────────────────────────────────────
  function validateAll() {
    const allTouched = Object.fromEntries(Object.keys(INITIAL_FORM).map(k => [k, true]));
    setTouched(allTouched);

    const newErrors = {};
    for (const name of Object.keys(INITIAL_FORM)) {
      newErrors[name] = validateField(name, form[name], form);
    }
    setErrors(newErrors);
    return Object.values(newErrors).every(e => !e);
  }

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = useCallback(async () => {
    if (!validateAll()) return;

    setLoading(true);
    try {
      const { confirmPassword: _, agreeTerms: __, ...payload } = form;
      const user = await callSignupAPI(payload);
      showToast("success", `Welcome, ${user.name}! Your account has been created.`);
      setTimeout(() => onSuccess?.(user), 1600); // let the toast breathe
    } catch (err) {
      if (err.code === "EMAIL_EXISTS") {
        setErrors(prev => ({ ...prev, email: err.message }));
      }
      showToast("error", err.message ?? "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, showToast, onSuccess]);

  // ── Derived ───────────────────────────────────────────────────────────────
  const passwordStrength = getPasswordStrength(form.password);
  const isFormDirty      = Object.values(form).some(v => v !== "" && v !== false);

  return {
    form,
    errors,
    touched,
    loading,
    toast,
    passwordStrength,
    isFormDirty,
    handleChange,
    handleBlur,
    handleSubmit,
    dismissToast,
  };
}