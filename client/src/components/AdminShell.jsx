import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowLeftRight, ChevronDown, LogOut, Menu, Moon, ShieldCheck, Sun, X } from "lucide-react";
import { useAuth } from "../utils/auth.jsx";
import { isOwnerTool } from "./OwnerNavigation.jsx";
import { hotelPalette, ThemeToggle, useHotelTheme } from "./HotelTheme.jsx";

import HotelBrand from "./HotelBrand.jsx";

const labels = {
  dashboard: "Dashboard", map: "Live map", tickets: "Tickets", staff: "Staff",
  guests: "Guests", rooms: "Rooms", dining: "Dining", catalog: "Catalog", "guest-map": "Guest tour",
};
const ownerThemeKey = "hotel3d.ownerTheme";

export default function AdminShell({ navItems, ownerConsole, ownerPage, onLogout, title, subtitle, actions, children }) {
  const { user, role, isSuperAdmin } = useAuth();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash === "#manager-workflow") document.getElementById("manager-workflow")?.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  const [menu, setMenu] = useState("");
  const [ownerDark, setOwnerDark] = useState(() => {
    try { return localStorage.getItem(ownerThemeKey) === "dark"; }
    catch { return false; }
  });
  const managerTheme = useHotelTheme();
  const theme = ownerConsole ? (ownerDark ? "dark" : "light") : managerTheme;
  const adminTheme = hotelPalette(theme);
  const toggle = (name) => setMenu(menu === name ? "" : name);
  const initials = user.name?.split(/\s+/).slice(0, 2).map(word => word[0]).join("") || "IS";

  function toggleOwnerTheme() {
    const next = !ownerDark;
    setOwnerDark(next);
    try { localStorage.setItem(ownerThemeKey, next ? "dark" : "light"); }
    catch { /* Keep the in-memory preference if storage is unavailable. */ }
  }

  const showNavigation = navItems.length > 0;
  const ownerToolsActive = isSuperAdmin && ownerConsole && isOwnerTool(pathname);
  const themeLabel = ownerDark ? "Switch to light mode" : "Switch to dark mode";
  const accountButton = <button className="admin-account" onClick={() => toggle("account")} aria-label="Account menu" aria-expanded={menu === "account"}>
    <span>{initials.toUpperCase()}</span><ChevronDown size={15}/>
  </button>;
  return <div className="portal-shell portal-admin hotel-ui manager-panel"
    data-theme={theme}
    data-admin-theme={adminTheme}
    data-owner-console={ownerConsole || undefined}>
    <header className="admin-bar" onKeyDown={e => e.key === "Escape" && setMenu("")}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(""); }}>
      {showNavigation && <button className="admin-menu" onClick={() => toggle("nav")} aria-label="Navigation" aria-expanded={menu === "nav"}>
        {menu === "nav" ? <X /> : <Menu />}
      </button>}
      <Link className="admin-brand" to={ownerConsole ? "/super-admin/dashboard"
        : "/admin" + (role === "chef" ? "/dining" : ["housekeeping", "maintenance"].includes(role) ? "/staff" : "/dashboard")} title="InnSight hotel overview"><HotelBrand /></Link>
      {showNavigation && <nav aria-label={ownerConsole ? "Super admin navigation" : "Admin navigation"} className={menu === "nav" ? "open" : ""}>
        {navItems.map(({ to, Icon, label }) => <NavLink key={to} to={to} title={label} onClick={() => setMenu("")}>
          <Icon size={16} aria-hidden="true"/>{!["admin", "super_admin"].includes(role) && to === "/admin/staff" ? "Tasks" : labels[to.split("/").pop()]}
        </NavLink>)}
        {isSuperAdmin && ownerConsole && <Link to="/super-admin/tools"
          className={ownerToolsActive ? "active" : ""}
          aria-current={ownerToolsActive ? (pathname === "/super-admin/tools" ? "page" : "location") : undefined}
          onClick={() => setMenu("")}><ShieldCheck size={16} aria-hidden="true"/>Owner tools</Link>}
      </nav>}
      {isSuperAdmin && ownerConsole ? (
        <div className="owner-header-controls">
          <button className="owner-theme-toggle" type="button" onClick={toggleOwnerTheme}
            aria-label={themeLabel} title={themeLabel}>
            {ownerDark ? <Sun size={17} aria-hidden="true"/> : <Moon size={17} aria-hidden="true"/>}
            <span>{ownerDark ? "Light mode" : "Dark mode"}</span>
          </button>
          {accountButton}
        </div>
      ) : <div className="admin-header-controls"><ThemeToggle />{accountButton}</div>}
      {menu === "account" && <div className="admin-popover">
        <strong>{user.name}</strong><small>{role.replaceAll("_", " ")}</small>
        {isSuperAdmin && <Link to={ownerConsole ? "/admin/dashboard" : "/super-admin/dashboard"} onClick={() => setMenu("")}>
          <ArrowLeftRight size={16}/>{ownerConsole ? "Manager view" : "Owner console"}
        </Link>}
        <button onClick={onLogout}><LogOut size={16}/>Log out</button>
      </div>}
    </header>
    <div className={["portal-workspace", title && "admin-management", ownerPage && "portal-super_admin"].filter(Boolean).join(" ")}>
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
