## PortalLayout.jsx
`client/src/components/PortalLayout.jsx`
Role-based shell, title and actions
```jsx
import { createContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ArrowLeftRight,
  BarChart3,
  BookOpen,
  Building2,
  ConciergeBell,
  DoorOpen,
  Hotel,
  Layers,
  LayoutDashboard,
  LogOut,
  Map,
  MapPinned,
  Menu,
  ScanLine,
  ScrollText,
  Settings,
  ShieldCheck,
  Ticket,
  UserCog,
  Users,
  Utensils,
} from "lucide-react";
import { useAuth } from "../utils/auth.jsx";
import { ReconnectingBanner } from "./AuthBar.jsx";
import AdminShell from "./AdminShell.jsx";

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
  { to: "/admin/catalog", Icon: BookOpen, label: "Issue Catalog", roles: ["admin"] },
];

const SUPER_ADMIN_NAV = [
  { to: "/super-admin/dashboard", Icon: LayoutDashboard, label: "Executive Dashboard" },
  { to: "/super-admin/map", Icon: Map, label: "Live Hotel Digital Twin" },
  { to: "/super-admin/hotel-builder", Icon: Building2, label: "Hotel Builder" },
  { to: "/super-admin/guest-map", Icon: MapPinned, label: "Guest Hotel Map" },
  { to: "/super-admin/ai-floorplan", Icon: ScanLine, label: "AI Floor Plan Generator" },
  { to: "/super-admin/floors", Icon: Layers, label: "Floor Management" },
  { to: "/super-admin/rooms", Icon: DoorOpen, label: "Room Configuration" },
  { to: "/super-admin/tickets", Icon: Ticket, label: "Ticket Command Center" },
  { to: "/super-admin/staff", Icon: Users, label: "Staff Management" },
  { to: "/super-admin/guests", Icon: ConciergeBell, label: "Guest Management" },
  { to: "/super-admin/dining", Icon: Utensils, label: "Dining Management" },
  { to: "/super-admin/analytics", Icon: BarChart3, label: "Performance Analytics" },
  { to: "/super-admin/admins", Icon: UserCog, label: "Admin Management" },
  { to: "/super-admin/permissions", Icon: ShieldCheck, label: "Roles & Permissions" },
  { to: "/super-admin/audit-logs", Icon: ScrollText, label: "Audit Logs" },
  { to: "/super-admin/settings", Icon: Settings, label: "System Settings" },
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navItems =
    activePanel === "super_admin"
      ? SUPER_ADMIN_NAV
      : ADMIN_NAV.filter((item) => role === "super_admin" || item.roles.includes(role));

  if (activePanel === "admin") {
    return <PortalContext.Provider value={true}>
      <ReconnectingBanner isReconnecting={reconnecting} force />
      <AdminShell navItems={navItems} onLogout={handleLogout} title={title} subtitle={subtitle} actions={actions}>
        {children}
      </AdminShell>
    </PortalContext.Provider>;
  }

  return (
    <PortalContext.Provider value={true}>
    <div className={`portal-shell portal-${activePanel}`}>
      <ReconnectingBanner isReconnecting={reconnecting} force />
      <aside className={`portal-sidebar ${mobileMenuOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-mark" aria-hidden="true">
            <Hotel size={18} />
          </span>
          <div>
            <strong>Grand Horizon 3D</strong>
            <small>{activePanel === "super_admin" ? "Owner console" : "Operations"}</small>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Portal navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? "is-active" : ""}`}
            >
              <item.Icon size={18} aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          {isSuperAdmin && activePanel === "admin" && (
            <Link className="btn-switch-portal" to="/super-admin/dashboard">
              <ArrowLeftRight size={16} aria-hidden="true" /> Owner console
            </Link>
          )}
          {isSuperAdmin && activePanel === "super_admin" && (
            <Link className="btn-switch-portal" to="/admin/dashboard">
              <ArrowLeftRight size={16} aria-hidden="true" /> Operations view
            </Link>
          )}
          <div className="sidebar-user">
            <span className="user-avatar" aria-hidden="true">
              {(user?.name || "S").slice(0, 2).toUpperCase()}
            </span>
            <div>
              <span>{user?.name || "Staff"}</span>
              <small>{role?.replaceAll("_", " ")}</small>
            </div>
            <button type="button" className="btn-logout-icon" onClick={handleLogout} aria-label="Log out" title="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="portal-workspace">
        <header className="workspace-topbar">
          <div className="workspace-title-row">
            <button
              type="button"
              className="btn-mobile-menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              <Menu size={20} />
            </button>
            <div>
              {title && <h1>{title}</h1>}
              {subtitle && <p className="portal-subtitle">{subtitle}</p>}
            </div>
          </div>
          <div className="workspace-actions">{actions}</div>
        </header>

        <div className="workspace-content">{children}</div>
      </div>
    </div>
    </PortalContext.Provider>
  );
}

```

## AdminShell.jsx
`client/src/components/AdminShell.jsx`
Admin navigation and account menu
```jsx
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowLeftRight, ChevronDown, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../utils/auth.jsx";

const labels = {
  dashboard: "Dashboard", map: "Live map", tickets: "Tickets", staff: "Staff",
  guests: "Guests", rooms: "Rooms", dining: "Dining", catalog: "Catalog",
};

export default function AdminShell({ navItems, onLogout, title, subtitle, actions, children }) {
  const { user, role, isSuperAdmin, homeRoute } = useAuth();
  const [menu, setMenu] = useState("");
  const toggle = (name) => setMenu(menu === name ? "" : name);
  const initials = user.name?.split(/\s+/).slice(0, 2).map(word => word[0]).join("") || "GH";

  return <div className="portal-shell portal-admin">
    <header className="admin-bar" onKeyDown={e => e.key === "Escape" && setMenu("")}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(""); }}>
      <button className="admin-menu" onClick={() => toggle("nav")} aria-label="Navigation" aria-expanded={menu === "nav"}>
        {menu === "nav" ? <X /> : <Menu />}
      </button>
      <Link className="admin-brand" to={isSuperAdmin ? "/admin/dashboard" : homeRoute}>
        <svg width="35" height="35" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
          <path d="M2 30V12L10 8v22zM14 30V6l8-4v28zM26 30V13l8 4v13z"/>
        </svg>
        Grand Horizon
      </Link>
      <nav aria-label="Admin navigation" className={menu === "nav" ? "open" : ""}>
        {navItems.map(({ to, Icon, label }) => <NavLink key={to} to={to} title={label} onClick={() => setMenu("")}>
          <Icon size={16}/>{labels[to.split("/").pop()]}
        </NavLink>)}
      </nav>
      <button className="admin-account" onClick={() => toggle("account")} aria-label="Account menu" aria-expanded={menu === "account"}>
        <span>{initials.toUpperCase()}</span><ChevronDown size={15}/>
      </button>
      {menu === "account" && <div className="admin-popover">
        <strong>{user.name}</strong><small>{role.replaceAll("_", " ")}</small>
        {isSuperAdmin && <Link to="/super-admin/dashboard"><ArrowLeftRight size={16}/>Owner console</Link>}
        <button onClick={onLogout}><LogOut size={16}/>Log out</button>
      </div>}
    </header>
    <div className="portal-workspace">
      {title && <header className="workspace-topbar">
        <div className="workspace-title-row"><div>
          <h1>{title}</h1>{subtitle && <p className="portal-subtitle">{subtitle}</p>}
        </div></div>
        <div className="workspace-actions">{actions}</div>
      </header>}
      <div className="workspace-content">{children}</div>
    </div>
  </div>;
}

```

## AuthBar.jsx
`client/src/components/AuthBar.jsx`
Identity and reconnect state
```jsx
import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../utils/auth.jsx";
import { PortalContext } from "./PortalLayout.jsx";
import { useToast } from "./ToastProvider.jsx";

export function ReconnectingBanner({ isReconnecting, force = false }) {
  const inPortal = useContext(PortalContext);
  if (!isReconnecting || (inPortal && !force)) return null;

  return (
    <div className="reconnecting-banner" role="alert">
      Reconnecting...
    </div>
  );
}

export function AuthBar() {
  const inPortal = useContext(PortalContext);
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();

  if (inPortal) return null;

  if (!isAuthenticated) {
    return (
      <Link to="/login" className="editor-link">
        Sign in
      </Link>
    );
  }

  return (
    <div className="auth-chip">
      <span className="auth-user-name">{user.name}</span>
      <span className="auth-role-badge">{user.role}</span>
      <button
        type="button"
        className="auth-logout-btn"
        onClick={() => {
          logout();
          showToast("Signed out.", "info");
        }}
      >
        Sign out
      </button>
    </div>
  );
}

export function NavLinks({ dark = false }) {
  const inPortal = useContext(PortalContext);
  const { pathname } = useLocation();
  const { isAdmin, role } = useAuth();

  if (inPortal) return null;

  const links = [
    { to: "/dashboard", label: "Dashboard", show: true },
    { to: "/super-admin", label: "Super Admin", show: isAdmin },
    { to: "/import", label: "Import Plan", show: isAdmin },
    { to: "/map-editor", label: "Map Editor", show: isAdmin },
    { to: "/rooms", label: "Rooms", show: true },
    { to: "/room-3d", label: "3D Map", show: true },
    { to: "/room-editor", label: "Room Editor", show: true },
    {
      to: "/frontdesk",
      label: "Front Desk",
      show: role === "admin" || role === "frontdesk",
    },
    {
      to: "/kitchen",
      label: "Kitchen",
      show: role === "chef" || role === "admin",
    },
    {
      to: "/tasks",
      label: "Tasks",
      show: ["admin", "housekeeping", "maintenance", "frontdesk"].includes(role),
    },
    { to: "/catalog", label: "Catalog", show: isAdmin },
    { to: "/guest", label: "Guest View", show: true },
    { to: "/dining", label: "Dining", show: true },
  ];

  return (
    <nav className={`app-nav-links ${dark ? "is-dark" : ""}`} aria-label="Primary">
      {links
        .filter((item) => item.show)
        .map((item) => {
          const active =
            pathname === item.to ||
            (item.to !== "/" && pathname.startsWith(`${item.to}/`));
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`editor-link ${active ? "is-nav-active" : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
    </nav>
  );
}

```

## GuestPanel.jsx
`client/src/components/guest/GuestPanel.jsx`
Guest shell
```jsx
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, Navigate, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, BedDouble, Bell, BellRing, Box, Compass, KeyRound, LogOut, Map, MapPin, Utensils, X } from "lucide-react";
import { useAuth } from "../../utils/auth.jsx";
import { getApiErrorMessage } from "../../utils/api.js";
import ProtectedRoute from "../ProtectedRoute.jsx";
import { useStay } from "./stay.js";
import { IssueForm, Tickets, topics } from "./Requests.jsx";
import Explore from "./Explore.jsx";
import Notifications from "./Notifications.jsx";
import { submissionFor, ticketLabels } from "./serviceAdapter.js";
import { Dining, Orders } from "./Dining.jsx";
import { RoomView, webGL } from "./Room.jsx";
import { IssueSymbolIcon, getIssueIconKind } from "../IssueSymbol.jsx";
import { useToast } from "../ToastProvider.jsx";
import "@fontsource-variable/manrope";
import "./app.css";

// The scroll film is heavy (2,600 frames), so it only loads when a guest opens the tour.
const Walkthrough = lazy(() => import("./Walkthrough.jsx"));

const tabs = [
  ["", "My room", BedDouble],
  ["tickets", "Requests", BellRing],
  ["dining", "Dining", Utensils],
  ["explore", "Explore", MapPin],
];

// Old URLs (from the walkthrough, toasts and earlier links) that now point at a tab.
const aliases = { room: "", stay: "", dashboard: "", concierge: "" };
const pages = ["", "tickets", "dining", "orders", "report-issue", "arrival", "explore", "notifications", "account"];

const statusText = (s) => ticketLabels[s] || s.replaceAll("_", " ");

function Login() {
  const { guestLogin, isAuthenticated, logout, homeRoute } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("credentials");
  const navigate = useNavigate();

  async function enter(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const fields = Object.fromEntries(new FormData(e.currentTarget));
      if (fields.accessCode) fields.accessCode = fields.accessCode.trim().toUpperCase();
      await guestLogin(fields);
      navigate("/guest", { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not verify your stay code."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="ga ga-login">
      <section className="ga-card">
        <span className="ga-icon">
          <KeyRound />
        </span>
        {isAuthenticated ? (
          <>
            <h1>You are signed in as staff</h1>
            <p>Sign out to enter a guest stay code.</p>
            <div className="ga-row">
              <button className="ga-btn" onClick={logout}>
                Sign out
              </button>
              <Link className="ga-ghost" to={homeRoute}>
                Back to work
              </Link>
            </div>
          </>
        ) : (
          <form onSubmit={enter}>
            <h1>Guest access</h1>
            <div className="ga-seg" role="group" aria-label="Sign-in method">
              <button type="button" aria-pressed={mode === "credentials"} onClick={() => { setMode("credentials"); setError(""); }}>
                Login ID
              </button>
              <button type="button" aria-pressed={mode === "code"} onClick={() => { setMode("code"); setError(""); }}>
                Stay code
              </button>
            </div>
            {mode === "credentials" ? (
              <>
                <label htmlFor="ga-id">Login ID</label>
                <input id="ga-id" name="loginId" required autoComplete="username" maxLength={100} />
                <label htmlFor="ga-pass">Password</label>
                <input id="ga-pass" name="password" type="password" required autoComplete="current-password" />
                <label htmlFor="ga-room">Room number</label>
                <input id="ga-room" name="roomNumber" required maxLength={100} />
              </>
            ) : (
              <>
                <label htmlFor="ga-code">Stay code</label>
                <input
                  id="ga-code"
                  className="ga-code"
                  name="accessCode"
                  required
                  autoFocus
                  autoComplete="one-time-code"
                  autoCapitalize="characters"
                  spellCheck={false}
                  minLength={6}
                  maxLength={6}
                />
              </>
            )}
            {error && (
              <p className="ga-error" role="alert">
                {error}
              </p>
            )}
            <button disabled={busy} className="ga-btn ga-wide">
              {busy ? "Checking..." : "Open my stay"} <ArrowRight />
            </button>
            <small>Need help signing in? Ask the front desk.</small>
          </form>
        )}
      </section>
    </main>
  );
}

// The room is the whole screen: tap an item, then tap what is wrong. No forms.
function Visual({ home, post, offline }) {
  const [focus, select] = useState(null);
  const [flat, setFlat] = useState(() => !webGL());
  const [busy, setBusy] = useState("");
  const attempts = useRef({});
  const { showSuccess, showError } = useToast();
  const amenity = home.room.amenities[focus];
  const category = amenity ? topics[amenity.type] : "Cleaning";
  const options = home.catalog.filter((c) => c.category === category);
  const open = home.tickets.filter((t) => t.status !== "resolved");
  const pending = (c) => open.find((t) => t.issue === c.issue && t.category === c.category);

  async function send(c) {
    setBusy(c._id);
    try {
      // One key per option, so a retry of the same tap is recognised and not filed twice.
      attempts.current[c._id] ||= { current: null };
      const where = amenity ? `the ${amenity.type}` : "the room";
      const payload = submissionFor(attempts.current[c._id], {
        title: c.issue,
        description: `Reported from the room view: ${c.issue} (${where}).`,
        ...(amenity ? { amenity: amenity.type } : {}),
        ...(c.allowsCustomTitle ? {} : { catalogEntryId: c._id }),
      });
      const res = await post("/api/guest/requests", payload, "home");
      if (res) showSuccess(`Sent: ${c.issue}. The team has been notified.`);
    } catch (err) {
      showError(err.message);
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="ga-visual">
      <div className="ga-stage">
        <RoomView home={home} focus={focus} select={select} flat={flat} alerts={open.map((t) => t.amenity)} />
      </div>

      <div className="ga-float ga-float-top">
        {open.length > 0 && (
          <Link to="/guest/tickets" className="ga-chip">
            <BellRing /> {open.length} open
          </Link>
        )}
        <Link to="/guest/arrival" className="ga-chip" title="Guided walk to your room (large download)">
          <Compass /> Tour
        </Link>
        {webGL() && (
          <button className="ga-chip" onClick={() => setFlat(!flat)}>
            {flat ? <Box /> : <Map />} {flat ? "3D" : "Plan"}
          </button>
        )}
      </div>

      <section className={amenity ? "ga-panel" : "ga-panel ga-compact"} aria-live="polite">
        <div className="ga-between">
          <strong className={amenity ? "ga-cap" : ""}>{amenity ? amenity.type : "Tap anything in your room"}</strong>
          {amenity && (
            <button className="ga-iconbtn" aria-label="Clear selection" onClick={() => select(null)}>
              <X />
            </button>
          )}
        </div>
        <small>{amenity ? "What is wrong?" : "Or ask housekeeping"}</small>
        {options.length ? (
          <div className="ga-options">
            {options.map((c) => {
              const sent = pending(c);
              return (
                <button key={c._id} disabled={Boolean(sent) || busy || offline} onClick={() => send(c)}>
                  <IssueSymbolIcon kind={getIssueIconKind({ category: c.category })} />
                  {busy === c._id ? "Sending..." : c.issue}
                  {sent && <em>{statusText(sent.status)}</em>}
                </button>
              );
            })}
          </div>
        ) : (
          <small>Nothing to report for this item. Call the front desk if you need help.</small>
        )}
      </section>
    </div>
  );
}

function App({ page }) {
  const data = useStay();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { home, errors, offline, isReconnecting, sync } = data;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  if (page === "arrival" && home)
    return (
      <Suspense fallback={<div className="ga ga-loading">Loading the tour...</div>}>
        <div className="lr lr-cinema">
          <Walkthrough key={home.room._id} home={home} page={page}>
            {() => (
              <header className="lr-head">
                <Link to="/guest" className="lr-access">
                  Back to my stay <ArrowRight />
                </Link>
              </header>
            )}
          </Walkthrough>
        </div>
      </Suspense>
    );

  return (
    <div className="ga ga-app">
      <header className="ga-top">
        <Link to="/guest/account" className="ga-who" aria-label="My account">
          <strong>{home?.hotelName || "Guest services"}</strong>
          {home && <small>{home.room.name}</small>}
        </Link>
        <div className="ga-row">
          <Link
            to="/guest/notifications"
            className="ga-iconbtn ga-bell"
            aria-label={"Notifications" + (data.inbox?.unreadCount ? `, ${data.inbox.unreadCount} unread` : "")}
          >
            <Bell />
            {data.inbox?.unreadCount > 0 && <span>{data.inbox.unreadCount}</span>}
          </Link>
          <button
            className="ga-iconbtn"
            aria-label="Sign out"
            title="Sign out"
            onClick={() => {
              logout();
              navigate("/guest", { replace: true });
            }}
          >
            <LogOut />
          </button>
        </div>
      </header>

      <nav className="ga-tabs" aria-label="Guest sections">
        {tabs.map(([slug, label, Icon]) => (
          <NavLink key={label} to={"/guest/" + slug} end>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {(offline || isReconnecting || errors.home || errors.food) && (
        <div className="ga-alert" role="status">
          {offline ? "You are offline. Showing the last update." : errors.home || errors.food || "Reconnecting..."}
          <button onClick={sync}>Retry</button>
        </div>
      )}

      <main className={page === "" ? "ga-main ga-full" : "ga-main"}>
        {!home ? (
          errors.home ? (
            <p className="ga-empty">{errors.home}</p>
          ) : (
            <div className="ga-skeleton" aria-label="Loading your stay" role="status">
              <span />
              <span />
              <span />
            </div>
          )
        ) : (
          <>
            {page === "" && <Visual {...data} />}
            {page === "tickets" && <Tickets home={home} />}
            {page === "dining" && <Dining {...data} />}
            {page === "orders" && <Orders {...data} />}
            {page === "report-issue" && <IssueForm {...data} initial={state || {}} />}
            {page === "explore" && <Explore mapRevision={data.mapRevision} />}
            {page === "notifications" && <Notifications {...data} />}
            {page === "account" && (
              <section className="lr-record">
                <h1>My account</h1>
                <p>
                  {home.guestName} · {home.room.name} · Floor {home.room.floor}
                </p>
                <p>Checked in {new Date(home.checkIn).toLocaleDateString()}</p>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function GuestPanel() {
  const { isGuestStay, token, isAuthenticated } = useAuth();
  const raw = useLocation().pathname.split("/")[2] || "";

  useEffect(() => {
    const title = document.title;
    document.title = "Guest services";
    // Another tab signing in or out swaps the stored token, so reload to stay in sync.
    function check(e) {
      if (!e.key || e.key === "hotel3d.auth") window.location.reload();
    }
    window.addEventListener("storage", check);
    return () => {
      document.title = title;
      window.removeEventListener("storage", check);
    };
  }, []);

  if (raw in aliases) return <Navigate to={"/guest/" + aliases[raw]} replace />;
  if (!pages.includes(raw)) return <Navigate to="/guest" replace />;
  if (!(isGuestStay && isAuthenticated)) return <Login />;
  return (
    <ProtectedRoute allowedRoles={["guest_stay"]}>
      <App page={raw} key={token} />
    </ProtectedRoute>
  );
}

```
