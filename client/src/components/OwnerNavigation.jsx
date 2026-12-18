import { Link } from "react-router-dom";
import {
  ArrowUpRight, BedDouble, Boxes, Building2, ChartNoAxesCombined, ClipboardList,
  FileUp, History, Layers, Map, Settings, ShieldCheck, UsersRound,
} from "lucide-react";

const groups = [
  {
    title: "Property setup",
    tools: [
      ["hotel-builder", "Hotel builder", "Edit buildings, floor layouts and room geometry.", Building2],
      ["ai-floorplan", "Floor plan import", "Detect rooms from an architectural plan, then review and publish.", FileUp],
      ["floors", "Floors", "Manage the property's floor records.", Layers],
      ["room-configuration", "Room configuration", "Manage room and amenity settings.", BedDouble],
      ["digital-twin", "Hotel digital twin", "Inspect the full 3D hotel model.", Boxes],
      ["guest-map", "Guest hotel map", "Manage the maps and facilities guests can explore.", Map],
    ],
  },
  {
    title: "Oversight",
    tools: [
      ["ticket-log", "Ticket command center", "Review SLA timers, history and owner overrides.", ClipboardList],
      ["analytics", "Analytics", "Track occupancy, service levels and team performance.", ChartNoAxesCombined],
      ["audit-logs", "Activity log", "Review recorded account and system activity.", History],
    ],
  },
  {
    title: "Access and settings",
    tools: [
      ["admins", "Accounts", "Manage admin accounts and team access.", UsersRound],
      ["permissions", "Permissions", "Review and configure role permissions.", ShieldCheck],
      ["settings", "Hotel settings", "Manage hotel-wide defaults and policies.", Settings],
    ],
  },
];

export function isOwnerTool(pathname) {
  const path = pathname.replace(/\/$/, "");
  return path === "/super-admin/tools" ||
    groups.some(({ tools }) => tools.some(([route]) => path === "/super-admin/" + route));
}

export default function OwnerNavigation() {
  return <nav className="owner-directory" aria-label="Owner tools directory">
    {groups.map(({ title, tools }) => (
      <section key={title} className="owner-directory-group">
        <h2>{title}</h2>
        <ul>
          {tools.map(([route, label, description, Icon]) => (
            <li key={route}>
              <Link to={"/super-admin/" + route} className="owner-tool-card panel-card">
                <span className="owner-tool-icon"><Icon size={19} aria-hidden="true" /></span>
                <div><h3>{label}</h3><p>{description}</p></div>
                <ArrowUpRight size={16} className="owner-tool-arrow" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </nav>;
}
