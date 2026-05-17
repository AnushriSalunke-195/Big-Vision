// App.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Root component. Wires together:
//   LoginPage      – unauthenticated landing (email + OTP)
//   ProtectedRoute – auth guard
//   Dashboard      – the main app shell (sidebar, topbar, pages)
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { COLORS, Icon, icons } from "./constants";
import Login from "./pages/auth/Login";
import SignupPage     from "./components/auth/SignupPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// ── Nav items config ──────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard",    icon: "dashboard"  },
  { key: "rooms",     label: "Rooms",        icon: "rooms"      },
  { key: "students",  label: "Students",     icon: "students"   },
  { key: "rent",      label: "Rent Payments",icon: "rent"       },
  { key: "complaints",label: "Complaints",   icon: "complaints" },
  { key: "food",      label: "Food Menu",    icon: "food"       },
  { key: "notices",   label: "Notices",      icon: "notices"    },
  { key: "reports",   label: "Reports",      icon: "reports"    },
  { key: "profile",   label: "Profile",      icon: "profile"    },
  { key: "settings",  label: "Settings",     icon: "settings"   },
];

// ── Dashboard data ────────────────────────────────────────────────────────────
const PROPERTY_IMAGES = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&q=80",
];
const PROPERTIES = [
  { name: "Green Park PG",     loc: "Green Park, Delhi",     occ: "80% Occupied",  rent: "₹ 7,500 / Month", status: "Available",  statusColor: "#10B981" },
  { name: "Skyline Residency", loc: "Patel Nagar, Delhi",    occ: "90% Occupied",  rent: "₹ 8,500 / Month", status: "Available",  statusColor: "#10B981" },
  { name: "Comfort Living PG", loc: "Laxmi Nagar, Delhi",    occ: "90% Occupied",  rent: "₹ 9,000 / Month", status: "Almost Full",statusColor: "#F59E0B" },
  { name: "Royal PG House",    loc: "Rajouri Garden, Delhi",  occ: "100% Occupied", rent: "₹ 8,000 / Month", status: "Full",       statusColor: "#EF4444" },
];
const PAYMENTS = [
  { name: "Amit Kumar",  room: "Room 101 • May 2024", amount: "₹ 8,000", status: "Paid",    color: "#10B981", avatar: "AK" },
  { name: "Sneha Gupta", room: "Room 203 • May 2024", amount: "₹ 7,500", status: "Paid",    color: "#10B981", avatar: "SG" },
  { name: "Vikram Singh",room: "Room 305 • May 2024", amount: "₹ 8,500", status: "Pending", color: "#F97316", avatar: "VS" },
  { name: "Pooja Yadav", room: "Room 402 • May 2024", amount: "₹ 7,000", status: "Paid",    color: "#10B981", avatar: "PY" },
];
const NOTICES = [
  { title: "Maintenance Work", date: "10 May 2024", desc: "Water supply maintenance on 15 May 2024.", icon: "notices", color: "#EF4444" },
  { title: "New Mess Menu",    date: "09 May 2024", desc: "New mess menu will be effective from 20 May 2024.", icon: "food",    color: "#2563EB" },
];
const AVATAR_COLORS = ["#2563EB", "#8B5CF6", "#F97316", "#10B981"];

// ─────────────────────────────────────────────────────────────────────────────
// SUBCOMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, color, iconBg }) {
  return (
    <div style={{ background: "#fff", borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 8px rgba(0,0,0,0.07)", flex: 1, minWidth: 150 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <div style={{ background: iconBg, borderRadius: 10, padding: 8, display: "flex" }}>
          <Icon d={icons[icon]} size={20} color={color} stroke strokeWidth={2} />
        </div>
        <span style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600 }}>{label}</span>
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.text, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 12, color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}>{sub} →</div>
    </div>
  );
}

function PropertyCard({ prop, idx }) {
  return (
    <div style={{ borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", background: "#fff", minWidth: 200, flex: 1 }}>
      <div style={{ position: "relative" }}>
        <img src={PROPERTY_IMAGES[idx % PROPERTY_IMAGES.length]} alt={prop.name} style={{ width: "100%", height: 130, objectFit: "cover" }} />
        <span style={{ position: "absolute", top: 10, left: 10, background: prop.statusColor, color: "#fff", borderRadius: 6, fontSize: 11, fontWeight: 700, padding: "3px 10px" }}>
          {prop.status}
        </span>
      </div>
      <div style={{ padding: "12px 14px" }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{prop.name}</div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 6 }}>{prop.loc}</div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 4 }}>{prop.occ}</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.primary }}>{prop.rent}</div>
      </div>
    </div>
  );
}

function PaymentRow({ p, idx }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #F1F5F9" }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: AVATAR_COLORS[idx % 4], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
        {p.avatar}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
        <div style={{ fontSize: 11, color: COLORS.muted }}>{p.room}</div>
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color: p.color, background: p.color + "18", borderRadius: 20, padding: "3px 10px" }}>
        {p.status}
      </span>
      <div style={{ fontWeight: 700, fontSize: 14, minWidth: 70, textAlign: "right" }}>{p.amount}</div>
    </div>
  );
}

function QuickAction({ icon, label, bg, color }) {
  return (
    <button style={{ display: "flex", alignItems: "center", gap: 10, background: bg, borderRadius: 12, padding: "14px 18px", border: "none", cursor: "pointer", flex: 1, minWidth: 140 }}>
      <div style={{ background: color + "22", borderRadius: 8, padding: 7 }}>
        <Icon d={icons[icon]} size={18} color={color} stroke strokeWidth={2} />
      </div>
      <span style={{ fontWeight: 600, fontSize: 13, color: COLORS.text }}>{label}</span>
    </button>
  );
}

function NoticeItem({ n }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #F1F5F9" }}>
      <div style={{ width: 34, height: 34, borderRadius: 8, background: n.color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon d={icons[n.icon]} size={16} color={n.color} stroke strokeWidth={2} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
          <span style={{ fontWeight: 600, fontSize: 13 }}>{n.title}</span>
          <span style={{ fontSize: 10, color: n.color, fontWeight: 600 }}>{n.date}</span>
        </div>
        <div style={{ fontSize: 11, color: COLORS.muted, lineHeight: 1.5 }}>{n.desc}</div>
      </div>
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ active, setActive, open, setOpen, onLogout }) {
  return (
    <>
      {open && (
        <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 40 }} />
      )}
      <aside style={{
        position: "fixed", top: 0, left: open ? 0 : -260,
        width: 240, height: "100vh", background: COLORS.sidebar,
        zIndex: 50, display: "flex", flexDirection: "column",
        transition: "left 0.3s cubic-bezier(.4,0,.2,1)",
        boxShadow: open ? "4px 0 24px rgba(0,0,0,0.25)" : "none",
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid #1E293B" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#F59E0B,#F97316)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon d={icons.building} size={20} color="#fff" stroke strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, color: "#fff" }}>
                <span style={{ color: "#F59E0B" }}>PG</span> HOSTEL
              </div>
              <div style={{ fontSize: 10, color: "#94A3B8", letterSpacing: 1 }}>MANAGEMENT SYSTEM</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.key}
              onClick={() => { setActive(item.key); setOpen(false); }}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                width: "100%", padding: "11px 12px", marginBottom: 2,
                borderRadius: 10, border: "none", cursor: "pointer",
                background: active === item.key ? COLORS.primary : "transparent",
                color: active === item.key ? "#fff" : "#94A3B8",
                fontWeight: active === item.key ? 700 : 500,
                fontSize: 13, transition: "background 0.15s",
              }}
              onMouseEnter={e => { if (active !== item.key) e.currentTarget.style.background = "#1E293B"; }}
              onMouseLeave={e => { if (active !== item.key) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon d={icons[item.icon]} size={17} color={active === item.key ? "#fff" : "#94A3B8"} stroke strokeWidth={2} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid #1E293B" }}>
          <button
            onClick={onLogout}
            style={{
              display: "flex", alignItems: "center", gap: 12, width: "100%",
              padding: "11px 12px", borderRadius: 10, border: "none", cursor: "pointer",
              background: "transparent", color: "#EF4444", fontWeight: 600, fontSize: 13,
            }}
          >
            <Icon d={icons.logout} size={17} color="#EF4444" stroke strokeWidth={2} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

// ── Topbar ────────────────────────────────────────────────────────────────────
function Topbar({ setOpen, user }) {
  const initials = user?.email
    ? user.email[0].toUpperCase()
    : user?.phone
      ? "U"
      : "R";

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 30,
      background: "#fff", borderBottom: "1px solid #E2E8F0",
      display: "flex", alignItems: "center", gap: 14,
      padding: "12px 20px", boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
    }}>
      <button onClick={() => setOpen(p => !p)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", borderRadius: 8 }}>
        <Icon d={icons.menu} size={22} color={COLORS.text} stroke strokeWidth={2} />
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 24, padding: "8px 16px" }}>
        <Icon d={icons.search} size={16} color="#94A3B8" stroke strokeWidth={2} />
        <input placeholder="Search anything…" style={{ border: "none", background: "none", outline: "none", fontSize: 13, flex: 1 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginLeft: "auto" }}>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <Icon d={icons.bell} size={22} color={COLORS.muted} stroke strokeWidth={2} />
          <span style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, borderRadius: "50%", background: "#EF4444", color: "#fff", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
        </div>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          {initials}
        </div>
      </div>
    </header>
  );
}

// ── Dashboard page ────────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div style={{ padding: "24px 20px", maxWidth: 1200 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 4px" }}>Welcome back, Rahul! 👋</h1>
          <p style={{ color: COLORS.muted, fontSize: 13, margin: 0 }}>Here's what's happening in your PG today.</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 10, padding: "8px 14px" }}>
          <Icon d={icons.calendar} size={16} color={COLORS.primary} stroke strokeWidth={2} />
          <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.primary }}>12 May 2024</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 14, marginBottom: 28, flexWrap: "wrap" }}>
        <StatCard icon="building"  label="Total Rooms"    value="120"        sub="View all rooms"  color="#2563EB" iconBg="#EFF6FF" />
        <StatCard icon="rooms"     label="Occupied Rooms" value="98"         sub="View details"    color="#10B981" iconBg="#ECFDF5" />
        <StatCard icon="students"  label="Total Students" value="156"        sub="View students"   color="#8B5CF6" iconBg="#F5F3FF" />
        <StatCard icon="rent"      label="Pending Rent"   value="₹ 18,500"   sub="View payments"   color="#F59E0B" iconBg="#FFFBEB" />
        <StatCard icon="chart"     label="Total Revenue"  value="₹ 1,25,000" sub="View reports"    color="#10B981" iconBg="#ECFDF5" />
      </div>

      {/* Properties */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>PG / Hostel Overview</h2>
          <span style={{ fontSize: 13, color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}>View All Properties →</span>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {PROPERTIES.map((p, i) => <PropertyCard key={i} prop={p} idx={i} />)}
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {/* Payments */}
        <div style={{ flex: 2, minWidth: 280, background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 1px 8px rgba(0,0,0,0.07)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>Recent Rent Payments</h3>
            <span style={{ fontSize: 13, color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}>View All →</span>
          </div>
          {PAYMENTS.map((p, i) => <PaymentRow key={i} p={p} idx={i} />)}
        </div>

        {/* Right col */}
        <div style={{ flex: 1, minWidth: 260, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 1px 8px rgba(0,0,0,0.07)" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>Quick Actions</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <QuickAction icon="plus"     label="Add Room"    bg="#EFF6FF" color="#2563EB" />
              <QuickAction icon="user_plus"label="Add Student" bg="#F5F3FF" color="#8B5CF6" />
              <QuickAction icon="payment"  label="Add Payment" bg="#FFFBEB" color="#F59E0B" />
              <QuickAction icon="notice"   label="Add Notice"  bg="#FFF1F2" color="#EF4444" />
            </div>
          </div>
          <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 1px 8px rgba(0,0,0,0.07)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>Notice Board</h3>
              <span style={{ fontSize: 13, color: COLORS.primary, cursor: "pointer", fontWeight: 600 }}>View All →</span>
            </div>
            {NOTICES.map((n, i) => <NoticeItem key={i} n={n} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Placeholder page ──────────────────────────────────────────────────────────
function PlaceholderPage({ title, icon }) {
  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <div style={{ width: 72, height: 72, background: "#EFF6FF", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        <Icon d={icons[icon] || icons.building} size={32} color={COLORS.primary} stroke strokeWidth={1.5} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{title}</h2>
      <p style={{ color: COLORS.muted, fontSize: 14 }}>
        This section is coming soon. Go to <strong>Dashboard</strong> to see the full UI.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  // Auth state — in a real app replace with context / zustand / redux
  const [user,        setUser]        = useState(null);   // null = logged out
  const [authView,    setAuthView]    = useState("login"); // "login" | "signup"
  const [active,      setActive]      = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  function handleLogin(userData) {
    setUser(userData);
    setAuthView("login");
  }

  function handleSignupSuccess(userData) {
    setUser(userData);
    setAuthView("login");
  }

  function handleLogout() {
    setUser(null);
    setActive("dashboard");
  }

  // ── Unauthenticated screens ───────────────────────────────────────────────
  const unauthScreen = authView === "signup"
    ? <SignupPage  onSuccess={handleSignupSuccess} onLoginClick={() => setAuthView("login")} />
    : <Login   onLogin={handleLogin}           onSignupClick={() => setAuthView("signup")} />;

  const PAGE_MAP = {
    dashboard:  <Dashboard />,
    rooms:      <PlaceholderPage title="Room Management"      icon="rooms"      />,
    students:   <PlaceholderPage title="Student Management"   icon="students"   />,
    rent:       <PlaceholderPage title="Rent Payments"        icon="rent"       />,
    complaints: <PlaceholderPage title="Complaints"           icon="complaints" />,
    food:       <PlaceholderPage title="Food Menu"            icon="food"       />,
    notices:    <PlaceholderPage title="Notice Board"         icon="notices"    />,
    reports:    <PlaceholderPage title="Reports & Analytics"  icon="reports"    />,
    profile:    <PlaceholderPage title="My Profile"           icon="profile"    />,
    settings:   <PlaceholderPage title="Settings"            icon="settings"   />,
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/*
        ProtectedRoute guards the entire app shell.
        When isAuthenticated is false it renders <LoginPage> as the fallback.
      */}
      <ProtectedRoute
        isAuthenticated={!!user}
        fallback={unauthScreen}
      >
        {/* ── Authenticated app shell ── */}
        <div style={{ minHeight: "100vh", background: COLORS.bg }}>
          <Sidebar
            active={active}
            setActive={setActive}
            open={sidebarOpen}
            setOpen={setSidebarOpen}
            onLogout={handleLogout}
          />
          <div style={{
            marginLeft: sidebarOpen ? 240 : 0,
            transition: "margin-left 0.3s cubic-bezier(.4,0,.2,1)",
            minHeight: "100vh",
          }}>
            <Topbar setOpen={setSidebarOpen} user={user} />
            <main>{PAGE_MAP[active] || <Dashboard />}</main>
          </div>
        </div>
      </ProtectedRoute>
    </div>
  );
}