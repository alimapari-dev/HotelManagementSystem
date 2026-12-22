import "../styles.css";
import "../admin.css";
import "../workspaces.css";
import { createContext, lazy, Suspense } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ConciergeBell,
  DoorOpen,
  LayoutDashboard,
  Map,
  Ticket,
  Users,
  Utensils,
} from "lucide-react";
import { useAuth } from "../utils/auth.jsx";
import { ReconnectingBanner } from "./AuthBar.jsx";
import AdminShell from "./AdminShell.jsx";
import { useOperationsBase } from "../utils/useOperationsBase.js";

import HotelBrand from "./HotelBrand.jsx";

const Room3D = lazy(() => import("../pages/Room3D.jsx"));

export const PortalContext = createContext(false);

const GUEST_NAV = [
  { to: "/guest/dashboard", label: "Home" },
  { to: "/guest/report-issue", label: "Report an Issue" },
  { to: "/guest/tickets", label: "My Tickets" },
  { to: "/guest/dining", label: "Dining Menu" },
  { to: "/guest/orders", label: "My Food Orders" },
];

const ADMIN_NAV = [
  { to: "/admin/dashboard", Icon: LayoutDashboard, label: "Operations Dashboard", roles: ["admin", "frontdesk"] },
  { to: "/admin/map", Icon: Map, label: "Live 3D Hotel Map", roles: ["admin", "frontdesk", "housekeeping", "maintenance"] },
  { to: "/admin/tickets", Icon: Ticket, label: "Ticket Management", roles: ["admin", "frontdesk", "housekeeping", "maintenance"] },
  { to: "/admin/staff", Icon: Users, label: "Staff & Team Tasks", roles: ["admin", "frontdesk", "housekeeping", "maintenance"] },
  { to: "/admin/guests", Icon: ConciergeBell, label: "Guest Management", roles: ["admin", "frontdesk"] },
  { to: "/admin/rooms", Icon: DoorOpen, label: "Room Management", roles: ["admin", "frontdesk", "housekeeping", "maintenance"] },
  { to: "/admin/dining", Icon: Utensils, label: "Dining Management", roles: ["admin", "chef"] },
  { to: "/admin/guest-map", Icon: Map, label: "Guest tour", roles: ["admin"] },
  { to: "/admin/catalog", Icon: BookOpen, label: "Issue Catalog", roles: ["admin"] },
];

export default function PortalLayout({
  panel,
  title,
  subtitle,
  reconnecting = false,
  actions = null,
  children,
}) {
  const { user, role, logout, isSuperAdmin } = useAuth();
  const navigate = useNavigate();
  const base = useOperationsBase();
  const { pathname } = useLocation();
  const liveTitle = {
    tickets: "Live tickets",
    staff: "Live tasks",
    rooms: "Live rooms",
    guests: "Live guests",
  }[pathname.split("/").pop()];
  const pageTitle = title && (liveTitle || title);
  const showOverview = ["housekeeping", "maintenance", "frontdesk"].includes(role) && Boolean(title);

  const activePanel =
    panel || (role === "super_admin" ? "super_admin" : role === "guest_stay" || role === "guest" ? "guest" : "admin");

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  if (activePanel === "guest") {
    return (
      <PortalContext.Provider value={true}>
      <div className="portal-shell portal-guest">
        <ReconnectingBanner isReconnecting={reconnecting} force />
        <header className="guest-topbar">
          <div className="guest-brand">
            <HotelBrand />
            <span className="portal-kicker">Guest Concierge</span>
            <strong>{user?.roomName ? `${user.roomName} · ${user.name}` : user?.name || "Hotel Guest"}</strong>
          </div>
          <div className="guest-topbar-actions">
            {actions}
            <button type="button" className="btn-ghost-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>

        <nav className="guest-nav-bar" aria-label="Guest navigation">
          {GUEST_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `guest-nav-pill ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="guest-main">
          {title && (
            <div className="portal-page-head">
              <h1>{title}</h1>
              {subtitle && <p className="portal-subtitle">{subtitle}</p>}
            </div>
          )}
          {children}
        </main>
      </div>
      </PortalContext.Provider>
    );
  }

  const navItems = ADMIN_NAV
    .filter(item => item.to === "/admin/guest-map" ? user?.canPublishTour : isSuperAdmin || item.roles.includes(role))
    .map(item => ({ ...item, to: item.to.replace("/admin", base) }));

  return <PortalContext.Provider value={true}>
    <ReconnectingBanner isReconnecting={reconnecting} force />
    <AdminShell navItems={navItems} ownerConsole={base === "/super-admin"} ownerPage={panel === "super_admin"}
      onLogout={handleLogout} title={showOverview && liveTitle ? null : pageTitle} subtitle={subtitle} actions={actions}>
      {showOverview && (
        <section className="role-hotel-overview" aria-label={liveTitle || "Hotel overview"}>
          <Suspense fallback={<p role="status">Loading hotel overview...</p>}><Room3D adminView overviewTitle={liveTitle} /></Suspense>
        </section>
      )}
      {children}
    </AdminShell>
  </PortalContext.Provider>;
}
