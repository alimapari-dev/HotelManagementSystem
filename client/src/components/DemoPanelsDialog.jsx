import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  LayoutDashboard,
  ShieldCheck,
  UtensilsCrossed,
  Wrench,
  X,
} from "lucide-react";
import { demoTeams } from "../../../shared/demoStaff.js";
import "./demoPanels.css";

const STAFF_TEAMS = demoTeams.filter((team) =>
  ["maintenance", "housekeeping", "it", "electrician", "plumber", "frontdesk"].includes(team.department),
);
const CHEF_TEAM = demoTeams.find((team) => team.department === "kitchen");
const ADMIN_TEAM = demoTeams.find((team) => team.department === "management");

const GUEST_ROOMS = [
  { label: "Room 201", accessCode: "201VIP" },
  { label: "Garden N301", accessCode: "N301VIP" },
  { label: "Penthouse T501", accessCode: "T501VIP" },
];

const PANEL_FEATURES = {
  guest: [
    ["3D Suite", "/guest"],
    ["Voice AI Issue", "/guest/report-issue"],
    ["My Requests", "/guest/tickets"],
    ["Dining", "/guest/dining"],
    ["Hotel Map", "/guest/explore"],
  ],
  staffWorker: [
    ["Live Tasks", "/admin/staff"],
    ["3D Map", "/admin/map"],
    ["Tickets", "/admin/tickets"],
    ["Rooms", "/admin/rooms"],
  ],
  staffDesk: [
    ["Guest Check-In", "/admin/guests"],
    ["Dashboard", "/admin/dashboard"],
    ["Ticket Dispatch", "/admin/tickets"],
    ["Live 3D Map", "/admin/map"],
  ],
  chef: [
    ["Buffet Menus", "/admin/dining?view=menu"],
    ["Preorder Queue", "/admin/dining?view=orders"],
  ],
  admin: [
    ["Dashboard", "/admin/dashboard"],
    ["Live 3D Map", "/admin/map"],
    ["Dispatch", "/admin/tickets"],
    ["Staff", "/admin/staff"],
    ["Front Desk", "/admin/guests"],
    ["Catalog", "/admin/catalog"],
  ],
  owner: [
    ["Dashboard", "/super-admin/dashboard"],
    ["Hotel Builder", "/super-admin/hotel-builder"],
    ["AI Floor Plan", "/super-admin/ai-floorplan"],
    ["Command", "/super-admin/ticket-log"],
    ["Analytics", "/super-admin/analytics"],
    ["Digital Twin", "/super-admin/digital-twin"],
  ],
};

export default function DemoPanelsDialog({
  dialogRef,
  context = "guest",
  busy = false,
  onSelect,
  onClose,
}) {
  const [guestCode, setGuestCode] = useState("201VIP");
  const [staffDept, setStaffDept] = useState("maintenance");
  const [staffIndex, setStaffIndex] = useState(0);
  const [chefIndex, setChefIndex] = useState(0);
  const [adminIndex, setAdminIndex] = useState(0);

  const activeStaffTeam = STAFF_TEAMS.find((team) => team.department === staffDept) || STAFF_TEAMS[0];
  const activeStaffMember = activeStaffTeam.members[staffIndex] || activeStaffTeam.members[0];
  const activeChefMember = CHEF_TEAM?.members[chefIndex] || CHEF_TEAM?.members[0];
  const activeAdminMember = ADMIN_TEAM?.members[adminIndex] || ADMIN_TEAM?.members[0];

  const closeAnimated = useCallback(() => {
    const el = dialogRef.current;
    if (!el?.open) return;
    const supportsTopLayer =
      CSS?.supports?.("overlay", "auto") && CSS?.supports?.("transition-behavior", "allow-discrete");
    if (supportsTopLayer || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.close();
      onClose?.();
      return;
    }
    el.setAttribute("data-closing", "");
    const animations = el.getAnimations?.({ subtree: true }) || [];
    Promise.race([
      Promise.allSettled(animations.map((anim) => anim.finished)),
      new Promise((resolve) => setTimeout(resolve, 260)),
    ]).then(() => {
      el.removeAttribute("data-closing");
      if (el.open) el.close();
      onClose?.();
    });
  }, [dialogRef, onClose]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const handleCancel = (event) => {
      event.preventDefault();
      closeAnimated();
    };
    el.addEventListener("cancel", handleCancel);
    return () => el.removeEventListener("cancel", handleCancel);
  }, [dialogRef, closeAnimated]);

  function handleBackdropClick(event) {
    const el = dialogRef.current;
    if (!el || event.target !== el) return;
    const rect = el.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) closeAnimated();
  }

  function pick(account, isGuest = false, targetRoute = null) {
    dialogRef.current?.close();
    onSelect(account, isGuest, targetRoute);
  }

  function FeatureLinks({ items, account, isGuest = false }) {
    return (
      <div className="demo-feature-row" aria-label="Panel features">
        {items.map(([label, route]) => (
          <button
            key={route}
            type="button"
            className="demo-feature-link"
            disabled={busy}
            onClick={() => pick(account, isGuest, route)}
          >
            {label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="demo-panels-dialog"
      closedby="any"
      onClick={handleBackdropClick}
      aria-labelledby="demo-panels-title"
    >
      <div className="demo-panels-head">
        <div>
          <span className="demo-panels-kicker">5 Role-Based Panels · Instant Access</span>
          <h2 id="demo-panels-title">Choose a Demo Panel</h2>
          <p>Select any hotel panel by feature to sign in and test it directly.</p>
        </div>
        <button
          className="demo-panels-close"
          type="button"
          aria-label="Close"
          onClick={closeAnimated}
        >
          <X />
        </button>
      </div>

      <div className="demo-panels-list">
        {/* 01. GUEST PANEL */}
        <article className={`demo-panel-card ${context === "guest" ? "is-current" : ""}`}>
          <div className="demo-panel-top">
            <span className="demo-panel-icon" aria-hidden="true">
              <BedDouble />
            </span>
            <div className="demo-panel-title">
              <div className="demo-panel-name">
                <span className="demo-panel-num">01</span>
                <h3>Guest Panel</h3>
                {context === "guest" && <em>Current sign-in</em>}
              </div>
              <FeatureLinks items={PANEL_FEATURES.guest} account={{ accessCode: guestCode }} isGuest />
            </div>
            <button
              type="button"
              className="demo-panel-go"
              disabled={busy}
              onClick={() => pick({ accessCode: guestCode }, true, "/guest")}
            >
              Open Guest <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <div className="demo-panel-opts">
            <div className="demo-chip-row" role="group" aria-label="Demo guest rooms">
              {GUEST_ROOMS.map((room) => (
                <button
                  key={room.accessCode}
                  type="button"
                  aria-pressed={guestCode === room.accessCode}
                  onClick={() => setGuestCode(room.accessCode)}
                >
                  {room.label}
                </button>
              ))}
            </div>
            <small>Stay code: {guestCode}</small>
          </div>
        </article>

        {/* 02. STAFF PANEL */}
        <article className={`demo-panel-card ${context === "staff" ? "is-current" : ""}`}>
          <div className="demo-panel-top">
            <span className="demo-panel-icon" aria-hidden="true">
              <Wrench />
            </span>
            <div className="demo-panel-title">
              <div className="demo-panel-name">
                <span className="demo-panel-num">02</span>
                <h3>Staff Panel</h3>
                {context === "staff" && <em>Staff portal</em>}
              </div>
              <FeatureLinks
                items={staffDept === "frontdesk" ? PANEL_FEATURES.staffDesk : PANEL_FEATURES.staffWorker}
                account={{ email: activeStaffMember.email, password: "password123" }}
              />
            </div>
            <button
              type="button"
              className="demo-panel-go"
              disabled={busy}
              onClick={() => pick({ email: activeStaffMember.email, password: "password123" }, false)}
            >
              {staffDept === "frontdesk" ? "Open Desk" : "Open Staff"} <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <div className="demo-panel-opts">
            <label className="demo-select-wrap">
              <span>Team</span>
              <select
                aria-label="Staff team"
                value={staffDept}
                onChange={(event) => {
                  setStaffDept(event.target.value);
                  setStaffIndex(0);
                }}
              >
                {STAFF_TEAMS.map((team) => (
                  <option key={team.department} value={team.department}>
                    {team.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="demo-select-wrap">
              <span>Member</span>
              <select
                aria-label="Staff member"
                value={staffIndex}
                onChange={(event) => setStaffIndex(Number(event.target.value))}
              >
                {activeStaffTeam.members.map((member, index) => (
                  <option key={member.email} value={index}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </article>

        {/* 03. CHEF / KITCHEN PANEL */}
        <article className="demo-panel-card">
          <div className="demo-panel-top">
            <span className="demo-panel-icon" aria-hidden="true">
              <UtensilsCrossed />
            </span>
            <div className="demo-panel-title">
              <div className="demo-panel-name">
                <span className="demo-panel-num">03</span>
                <h3>Chef Panel</h3>
              </div>
              <FeatureLinks
                items={PANEL_FEATURES.chef}
                account={{ email: activeChefMember.email, password: "password123" }}
              />
            </div>
            <button
              type="button"
              className="demo-panel-go"
              disabled={busy}
              onClick={() => pick({ email: activeChefMember.email, password: "password123" }, false, "/admin/dining")}
            >
              Open Chef <ArrowRight aria-hidden="true" />
            </button>
          </div>
          {CHEF_TEAM && (
            <div className="demo-panel-opts">
              <div className="demo-chip-row" role="group" aria-label="Chef accounts">
                {CHEF_TEAM.members.map((member, index) => (
                  <button
                    key={member.email}
                    type="button"
                    aria-pressed={chefIndex === index}
                    onClick={() => setChefIndex(index)}
                  >
                    {member.name}
                  </button>
                ))}
              </div>
              <small>{activeChefMember.email}</small>
            </div>
          )}
        </article>

        {/* 04. ADMIN / MANAGER PANEL */}
        <article className={`demo-panel-card ${context === "staff" ? "is-current" : ""}`}>
          <div className="demo-panel-top">
            <span className="demo-panel-icon" aria-hidden="true">
              <LayoutDashboard />
            </span>
            <div className="demo-panel-title">
              <div className="demo-panel-name">
                <span className="demo-panel-num">04</span>
                <h3>Admin Panel</h3>
                {context === "staff" && <em>Current sign-in</em>}
              </div>
              <FeatureLinks
                items={PANEL_FEATURES.admin}
                account={{ email: activeAdminMember.email, password: "password123" }}
              />
            </div>
            <button
              type="button"
              className="demo-panel-go"
              disabled={busy}
              onClick={() => pick({ email: activeAdminMember.email, password: "password123" }, false, "/admin/dashboard")}
            >
              Open Admin <ArrowRight aria-hidden="true" />
            </button>
          </div>
          {ADMIN_TEAM && (
            <div className="demo-panel-opts">
              <div className="demo-chip-row" role="group" aria-label="Admin accounts">
                {ADMIN_TEAM.members.map((member, index) => (
                  <button
                    key={member.email}
                    type="button"
                    aria-pressed={adminIndex === index}
                    onClick={() => setAdminIndex(index)}
                  >
                    Manager {index + 1}
                  </button>
                ))}
              </div>
              <small>{activeAdminMember.email}</small>
            </div>
          )}
        </article>

        {/* 05. SUPER ADMIN / OWNER PANEL */}
        <article className="demo-panel-card">
          <div className="demo-panel-top">
            <span className="demo-panel-icon" aria-hidden="true">
              <ShieldCheck />
            </span>
            <div className="demo-panel-title">
              <div className="demo-panel-name">
                <span className="demo-panel-num">05</span>
                <h3>Super Admin Panel</h3>
              </div>
              <FeatureLinks
                items={PANEL_FEATURES.owner}
                account={{ email: "owner@hotel3d.local", password: "password123" }}
              />
            </div>
            <button
              type="button"
              className="demo-panel-go"
              disabled={busy}
              onClick={() => pick({ email: "owner@hotel3d.local", password: "password123" }, false, "/super-admin/dashboard")}
            >
              Open Owner <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </dialog>
  );
}
