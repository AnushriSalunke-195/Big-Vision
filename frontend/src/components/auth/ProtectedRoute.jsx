// ProtectedRoute.jsx
// ─────────────────────────────────────────────────────────────────────────────
// A route guard that prevents unauthenticated users from accessing
// protected pages of the PG Hostel Management System.
//
// Usage (with react-router-dom v6):
//   <Route element={<ProtectedRoute />}>
//     <Route path="/dashboard" element={<Dashboard />} />
//     <Route path="/rooms"     element={<Rooms />}     />
//   </Route>
//
// Usage (without react-router – pure state guard):
//   <ProtectedRoute isAuthenticated={!!user} fallback={<LoginPage />}>
//     <Dashboard />
//   </ProtectedRoute>
//
// Props (state-based mode — used in this project):
//   isAuthenticated  boolean      Whether the user is logged in
//   children         ReactNode    The protected page/component to render
//   fallback         ReactNode    What to render when NOT authenticated (default: null)
//   requiredRole     string       Optional role check ("owner" | "admin" | "staff")
//   userRole         string       The current user's role (compared to requiredRole)
//   loadingElement   ReactNode    Shown while auth state is being determined
//   isLoading        boolean      Pass true while auth is resolving (e.g. token refresh)
//
// ─────────────────────────────────────────────────────────────────────────────

import { COLORS, Icon, icons } from "../../constants";

// ── Unauthorized screen ───────────────────────────────────────────────────────
function UnauthorizedScreen({ requiredRole }) {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: COLORS.bg, padding: 32, textAlign: "center",
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: 20,
        background: "#FEF2F2", display: "flex",
        alignItems: "center", justifyContent: "center", marginBottom: 20,
      }}>
        <Icon d={icons.shield} size={36} color={COLORS.red} stroke strokeWidth={1.5} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, marginBottom: 8 }}>
        Access Denied
      </h2>
      <p style={{ fontSize: 14, color: COLORS.muted, maxWidth: 340, lineHeight: 1.6 }}>
        You don't have permission to view this page.
        {requiredRole && (
          <> This area requires the <strong>{requiredRole}</strong> role.</>
        )}
      </p>
    </div>
  );
}

// ── Loading screen ────────────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: COLORS.bg, gap: 16,
    }}>
      {/* Spinning ring */}
      <div style={{
        width: 48, height: 48, borderRadius: "50%",
        border: `4px solid #E2E8F0`,
        borderTop: `4px solid ${COLORS.primary}`,
        animation: "pg-spin 0.8s linear infinite",
      }} />

      {/* Inject keyframe once */}
      <style>{`
        @keyframes pg-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <p style={{ fontSize: 14, color: COLORS.muted, fontWeight: 500 }}>
        Checking authentication…
      </p>
    </div>
  );
}

// ── Main ProtectedRoute component ─────────────────────────────────────────────
export default function ProtectedRoute({
  isAuthenticated,
  children,
  fallback       = null,
  requiredRole   = null,
  userRole       = null,
  isLoading      = false,
  loadingElement = <LoadingScreen />,
}) {
  // 1. Auth state still resolving (e.g. validating stored token)
  if (isLoading) return loadingElement;

  // 2. Not logged in → show fallback (login page)
  if (!isAuthenticated) return fallback;

  // 3. Role check (if a specific role is required)
  if (requiredRole && userRole !== requiredRole) {
    return <UnauthorizedScreen requiredRole={requiredRole} />;
  }

  // 4. All checks passed → render the protected content
  return children;
}

// ── Named exports for convenience ─────────────────────────────────────────────
export { LoadingScreen, UnauthorizedScreen };