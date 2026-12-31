const BUILDING_NAMES = {
  main: "Main Building",
  north: "North Garden Wing",
  tower: "Skyline Tower",
};

const DEPARTMENT_NAMES = {
  maintenance: "Maintenance",
  housekeeping: "Housekeeping",
  plumber: "Plumbing",
  electrician: "Electrical",
  it: "IT & Wi-Fi Support",
  it_support: "IT & Wi-Fi Support",
  room_service: "Room Service",
  food_and_beverage: "Dining & Kitchen",
  chef: "Dining & Kitchen",
  frontdesk: "Front Desk",
  reception: "Front Desk",
  security: "Security",
  operations: "Hotel Operations",
  executive: "Executive Office",
  general_services: "Guest Services",
  support: "Guest Support",
};

const ROLE_NAMES = {
  super_admin: "Owner / Super Admin",
  admin: "Hotel Manager",
  staff: "Department Staff",
  chef: "Executive Chef",
  guest: "Guest",
};

const STATUS_NAMES = {
  open: "Open",
  pending: "Pending",
  unassigned: "Unassigned",
  assigned: "Assigned",
  accepted: "Accepted",
  on_the_way: "On the Way",
  "on the way": "On the Way",
  in_progress: "In Progress",
  resolved: "Resolved",
  closed: "Closed",
  rejected: "Rejected",
  reassignment_required: "Needs Reassignment",
  cancelled: "Cancelled",
};

const PRIORITY_NAMES = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
  urgent: "Urgent",
  normal: "Normal",
};

const REASON_LABELS = {
  DEPARTMENT_MATCH: "Matching team",
  SKILL_MATCH: "Right specialist",
  AVAILABLE: "Currently free",
  LOW_TRAVEL_TIME: "Shortest walk",
  SAME_FLOOR: "Same floor",
  NEARBY_FLOOR: "Nearby floor",
  LOW_WORKLOAD: "Lightest workload",
  BALANCED_LOAD: "Balanced workload",
  FRESH_LOCATION: "Live location",
  REASSIGNED: "Reassigned",
  FALLBACK_RULE: "Priority routing",
  HIGH_URGENCY_FAST_RESPONSE: "Fast urgent response",
  AVAILABLE_SOON: "Available shortly",
};

const DISPATCH_MODE_LABELS = {
  hybrid_qwen3_ortools: "Smart Auto-Dispatch",
  ai_hybrid: "Smart Auto-Dispatch",
  ortools: "Optimal Route Dispatch",
  deterministic_fallback: "Smart Route & Load Dispatch",
  deterministic: "Smart Route & Load Dispatch",
  manual: "Manual Assignment",
  supervisor_review: "Supervisor Review",
};

const LOCATION_SOURCE_LABELS = {
  simulated: "Live Roster Sync",
  checkin: "Zone Check-in",
  qr: "QR Check-in",
  ble: "Indoor Beacon",
  wifi: "Property Wi-Fi",
  manual: "Staff Check-in",
};

const LANGUAGE_LABELS = {
  en: "English",
  hi: "Hindi",
  mr: "Marathi",
  ta: "Tamil",
  te: "Telugu",
  bn: "Bengali",
  gu: "Gujarati",
  pa: "Punjabi",
  kn: "Kannada",
  ml: "Malayalam",
  es: "Spanish",
  fr: "French",
  de: "German",
  ar: "Arabic",
  ja: "Japanese",
  zh: "Chinese",
  mixed: "Multilingual",
  auto: "Auto-Detect",
};

const AUDIT_ACTION_LABELS = {
  LAYOUT_PUBLISHED: "3D Layout Published",
  FLOORPLAN_PUBLISHED: "Floor Map Published",
  ROOM_CREATED: "Room Created",
  ROOM_UPDATED: "Room Updated",
  ROOM_ARCHIVED: "Room Archived",
  ROOM_DELETED: "Room Deleted",
  USER_CREATED: "Team Member Added",
  USER_UPDATED: "Team Member Updated",
  ROLE_PERMISSION_UPDATED: "Role Permissions Updated",
  SETTINGS_UPDATED: "Property Settings Updated",
  TICKET_OVERRIDDEN: "Request Overridden",
  TICKET_PROGRESS: "Task Progress Updated",
  TICKET_ASSIGNED: "Staff Assigned",
};

const PERMISSION_LABELS = {
  "ops.dashboard.read": "View Operations Dashboard",
  "ops.tickets.read": "View Service Requests",
  "ops.tickets.assign": "Assign & Reassign Staff",
  "ops.tickets.progress": "Update Task Progress",
  "ops.staff.read": "View Staff Roster",
  "ops.staff.manage": "Manage Staff Roster",
  "ops.rooms.read": "View Rooms & Spaces",
  "ops.rooms.manage": "Edit Rooms & Floor Plans",
  "ops.guests.read": "View Guest Stays",
  "ops.guests.manage": "Manage Guest Check-ins",
  "ops.dining.read": "View Dining & Kitchen",
  "ops.dining.manage": "Manage Menus & Orders",
  "ops.catalog.read": "View Service Catalog",
  "ops.catalog.manage": "Edit Service Catalog",
  "ops.tour.publish": "Publish 3D Layout Updates",
  "owner.analytics.read": "View Property Analytics",
  "owner.admins.read": "View Admin Accounts",
  "owner.admins.manage": "Manage Admin Accounts",
  "owner.permissions.manage": "Configure Role Permissions",
  "owner.audit.read": "View Audit Trail",
  "owner.settings.manage": "Manage Property Settings",
  "owner.complaints.read": "View Owner Complaint Inbox",
  "owner.complaints.reply": "Respond to Guest Escalations",
};

function titleWords(value) {
  if (!value) return "";
  return String(value)
    .trim()
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function formatBuildingName(buildingId, customNames) {
  if (!buildingId) return "Main Building";
  const key = String(buildingId).trim().toLowerCase();
  return customNames?.[key] || customNames?.[buildingId] || BUILDING_NAMES[key] || titleWords(buildingId);
}

export function formatDepartment(dept) {
  if (!dept) return "General";
  const key = String(dept).trim().toLowerCase();
  return DEPARTMENT_NAMES[key] || titleWords(dept);
}

export function formatRole(role) {
  if (!role) return "Member";
  const key = String(role).trim().toLowerCase();
  return ROLE_NAMES[key] || titleWords(role);
}

export function formatStatus(status) {
  if (!status) return "Open";
  const key = String(status).trim().toLowerCase();
  return STATUS_NAMES[key] || titleWords(status);
}

export function formatPriority(priority) {
  if (!priority) return "Medium";
  const key = String(priority).trim().toLowerCase();
  return PRIORITY_NAMES[key] || titleWords(priority);
}

export function formatReasonCodes(codes, limit = 3) {
  if (!Array.isArray(codes) || !codes.length) return "";
  return codes
    .slice(0, limit)
    .map((code) => REASON_LABELS[code] || titleWords(String(code).toLowerCase()))
    .join(" · ");
}

export function formatDispatchMode(mode) {
  if (!mode) return "Smart Dispatch";
  const key = String(mode).trim().toLowerCase();
  return DISPATCH_MODE_LABELS[key] || titleWords(mode);
}

export function formatLocationSource(source) {
  if (!source) return "Live Roster Sync";
  const key = String(source).trim().toLowerCase();
  return LOCATION_SOURCE_LABELS[key] || titleWords(source);
}

export function formatLanguage(code) {
  if (!code) return "English";
  const key = String(code).trim().toLowerCase();
  return LANGUAGE_LABELS[key] || key.toUpperCase();
}

export function formatAuditAction(action) {
  if (!action) return "Activity";
  return AUDIT_ACTION_LABELS[action] || titleWords(String(action).toLowerCase());
}

export function formatPermission(perm) {
  if (!perm) return "";
  return PERMISSION_LABELS[perm] || titleWords(perm);
}

export function formatAnalyzerEngine(engine) {
  if (!engine) return "Precision Blueprint Engine";
  const key = String(engine).toLowerCase();
  if (key.includes("qwen") && (key.includes("cv") || key.includes("ocr") || key.includes("precision"))) {
    return "Precision Vision & Spatial AI Engine";
  }
  if (key.includes("cv") || key.includes("ocr") || key.includes("precision")) {
    return "Precision Blueprint Geometry Engine";
  }
  if (key.includes("qwen") || key.includes("ai")) {
    return "Spatial AI Floor Plan Engine";
  }
  return titleWords(engine);
}
