import { randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { demoMenus } from "../../shared/demoMenus.js";
import AuditLog from "./models/AuditLog.js";
import BuffetMenu from "./models/BuffetMenu.js";
import Building from "./models/Building.js";
import FloorPlanLayout from "./models/FloorPlanLayout.js";
import { GuestMap } from "./models/GuestMap.js";
import HotelSetting from "./models/HotelSetting.js";
import Issue from "./models/Issue.js";
import IssueCatalog from "./models/IssueCatalog.js";
import MealPreorder from "./models/MealPreorder.js";
import OperationsActivity from "./models/OperationsActivity.js";
import OwnerComplaint from "./models/OwnerComplaint.js";
import Room from "./models/Room.js";
import Stay from "./models/Stay.js";
import User from "./models/User.js";
import { simulateStaffPositions } from "./services/indoorPositioningService.js";
import { setupGuestRequestCatalog } from "./services/guestRequestRouting.js";
import { getHotelDiningContext } from "./utils/hotelTime.js";
import { validateRoomPayload } from "./utils/validateRoom.js";

function rectPoints(x1, y1, x2, y2) {
  return [
    { x: x1, y: y1 },
    { x: x2, y: y1 },
    { x: x2, y: y2 },
    { x: x1, y: y2 },
  ];
}

function buildWalls(points, types) {
  return points.map((pt, i) => {
    const nextIdx = (i + 1) % points.length;
    const next = points[nextIdx];
    return {
      fromIndex: i,
      toIndex: nextIdx,
      length: Number(Math.hypot(next.x - pt.x, next.y - pt.y).toFixed(4)),
      type: types[i] || "plain",
    };
  });
}

function makeAmenities(x1, y1, x2, y2, { roomType = "standard", bank = "top" } = {}) {
  const w = x2 - x1;
  const h = y2 - y1;
  const isTop = bank !== "bottom";
  const includeFull = roomType === "deluxe" || roomType === "suite";

  const bedY = isTop ? y1 + h * 0.38 : y2 - h * 0.38;
  const routerY = isTop ? y1 + 0.35 : y2 - 0.35;
  const socketY = isTop ? y1 + 0.35 : y2 - 0.35;
  const acY = isTop ? y1 + 0.35 : y2 - 0.35;
  const minibarY = isTop ? y1 + 0.55 : y2 - 0.55;
  const tvY = isTop ? y1 + h * 0.46 : y2 - h * 0.46;
  const wardrobeY = isTop ? y2 - 0.72 : y1 + 0.72;
  const washY = isTop ? y2 - 0.72 : y1 + 0.72;

  const list = [
    { type: "bed", x: Number((x1 + 1.9).toFixed(2)), y: Number(bedY.toFixed(2)), rotation: isTop ? 0 : 180, status: "working" },
    { type: "AC", x: Number((x1 + w * 0.54).toFixed(2)), y: Number(acY.toFixed(2)), rotation: isTop ? 0 : 180, status: "working" },
    { type: "TV", x: Number((x2 - 0.38).toFixed(2)), y: Number(tvY.toFixed(2)), rotation: 90, status: "working" },
    { type: "WiFi router", x: Number((x1 + 0.45).toFixed(2)), y: Number(routerY.toFixed(2)), rotation: isTop ? 0 : 180, status: "working" },
    { type: "washroom unit", x: Number((x2 - 0.78).toFixed(2)), y: Number(washY.toFixed(2)), rotation: isTop ? 180 : 0, status: "working" },
  ];
  if (includeFull) {
    list.push(
      { type: "wardrobe", x: Number((x1 + 0.55).toFixed(2)), y: Number(wardrobeY.toFixed(2)), rotation: 90, status: "working" },
      { type: "minibar", x: Number((x2 - 0.55).toFixed(2)), y: Number(minibarY.toFixed(2)), rotation: -90, status: "working" },
      { type: "socket", x: Number((x1 + 1.15).toFixed(2)), y: Number(socketY.toFixed(2)), rotation: isTop ? 0 : 180, status: "working" },
    );
  }
  return list;
}

export const DEMO_BUILDINGS = [
  { _id: "main", name: "Main Building (Heritage Wing)" },
  { _id: "north", name: "North Garden Wing" },
  { _id: "tower", name: "Skyline Tower" },
];

export const DEMO_FLOOR_LAYOUTS = [
  // ===================== MAIN BUILDING (5 FLOORS) =====================
  {
    buildingId: "main",
    floor: 1,
    rooms: [
      { name: "Room 101", bank: "top", x1: 0, y1: 0, x2: 5.5, y2: 4.4, status: "ready", roomType: "standard", wallTypes: ["window", "washroom side", "door", "back side"] },
      { name: "Room 102", bank: "top", x1: 6, y1: 0, x2: 11.5, y2: 4.4, status: "occupied", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room 103", bank: "top", x1: 12, y1: 0, x2: 17.5, y2: 4.4, status: "cleaning_requested", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Heritage Corridor F1", kind: "corridor", x1: 0, y1: 4.9, x2: 17.5, y2: 6.9, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room 104", bank: "bottom", x1: 0, y1: 7.4, x2: 5.5, y2: 11.8, status: "ready", roomType: "deluxe", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room 105", bank: "bottom", x1: 6, y1: 7.4, x2: 11.5, y2: 11.8, status: "occupied", roomType: "suite", wallTypes: ["door", "balcony side", "window", "washroom side"] },
      { name: "Room 106", bank: "bottom", x1: 12, y1: 7.4, x2: 17.5, y2: 11.8, status: "ready", roomType: "standard", wallTypes: ["door", "plain", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "main",
    floor: 2,
    rooms: [
      { name: "Room 201", bank: "top", x1: 0, y1: 0, x2: 5.5, y2: 4.4, status: "ready", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room 202", bank: "top", x1: 6, y1: 0, x2: 11.5, y2: 4.4, status: "cleaning_in_progress", roomType: "standard", wallTypes: ["window", "plain", "door", "washroom side"] },
      { name: "Room 203", bank: "top", x1: 12, y1: 0, x2: 17.5, y2: 4.4, status: "do_not_disturb", roomType: "standard", wallTypes: ["balcony side", "window", "door", "washroom side"] },
      { name: "Heritage Corridor F2", kind: "corridor", x1: 0, y1: 4.9, x2: 17.5, y2: 6.9, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room 204", bank: "bottom", x1: 0, y1: 7.4, x2: 5.5, y2: 11.8, status: "ready", roomType: "suite", wallTypes: ["door", "balcony side", "window", "washroom side"] },
      { name: "Room 205", bank: "bottom", x1: 6, y1: 7.4, x2: 11.5, y2: 11.8, status: "occupied", roomType: "deluxe", wallTypes: ["door", "balcony side", "window", "washroom side"] },
      { name: "Room 206", bank: "bottom", x1: 12, y1: 7.4, x2: 17.5, y2: 11.8, status: "ready", roomType: "standard", wallTypes: ["door", "plain", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "main",
    floor: 3,
    rooms: [
      { name: "Room 301", bank: "top", x1: 0, y1: 0, x2: 5.6, y2: 4.5, status: "ready", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room 302", bank: "top", x1: 6.1, y1: 0, x2: 11.7, y2: 4.5, status: "occupied", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room 303", bank: "top", x1: 12.2, y1: 0, x2: 17.5, y2: 4.5, status: "ready", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Heritage Corridor F3", kind: "corridor", x1: 0, y1: 5.0, x2: 17.5, y2: 7.0, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room 304", bank: "bottom", x1: 0, y1: 7.5, x2: 8.4, y2: 11.9, status: "ready", roomType: "deluxe", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room 305", bank: "bottom", x1: 9.0, y1: 7.5, x2: 17.5, y2: 11.9, status: "occupied", roomType: "suite", wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "main",
    floor: 4,
    rooms: [
      { name: "Room 401", bank: "top", x1: 0, y1: 0, x2: 5.6, y2: 4.5, status: "ready", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room 402", bank: "top", x1: 6.1, y1: 0, x2: 11.7, y2: 4.5, status: "occupied", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room 403", bank: "top", x1: 12.2, y1: 0, x2: 17.5, y2: 4.5, status: "occupied", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Heritage Corridor F4", kind: "corridor", x1: 0, y1: 5.0, x2: 17.5, y2: 7.0, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room 404", bank: "bottom", x1: 0, y1: 7.5, x2: 8.4, y2: 12.0, status: "cleaning_requested", roomType: "suite", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room 405", bank: "bottom", x1: 9.0, y1: 7.5, x2: 17.5, y2: 12.0, status: "ready", roomType: "suite", wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "main",
    floor: 5,
    rooms: [
      { name: "Room 501", bank: "top", x1: 0, y1: 0, x2: 8.4, y2: 4.8, status: "occupied", roomType: "suite", wallHeight: 3.4, wallTypes: ["balcony side", "window", "door", "washroom side"] },
      { name: "Room 502", bank: "top", x1: 9.0, y1: 0, x2: 17.5, y2: 4.8, status: "occupied", roomType: "suite", wallHeight: 3.4, wallTypes: ["balcony side", "balcony side", "door", "washroom side"] },
      { name: "Heritage Corridor F5", kind: "corridor", x1: 0, y1: 5.3, x2: 17.5, y2: 7.3, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room 503", bank: "bottom", x1: 0, y1: 7.8, x2: 8.4, y2: 12.4, status: "ready", roomType: "deluxe", wallHeight: 3.2, wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room 504", bank: "bottom", x1: 9.0, y1: 7.8, x2: 17.5, y2: 12.4, status: "ready", roomType: "suite", wallHeight: 3.4, wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },

  // ===================== NORTH GARDEN WING (3 FLOORS) =====================
  {
    buildingId: "north",
    floor: 1,
    rooms: [
      { name: "Room N101", bank: "top", x1: 0, y1: 0, x2: 5.5, y2: 4.4, status: "ready", roomType: "standard", wallTypes: ["window", "plain", "door", "washroom side"] },
      { name: "Room N102", bank: "top", x1: 6, y1: 0, x2: 11.5, y2: 4.4, status: "occupied", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "North Corridor F1", kind: "corridor", x1: 0, y1: 4.9, x2: 11.5, y2: 6.8, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room N103", bank: "bottom", x1: 0, y1: 7.3, x2: 5.5, y2: 11.7, status: "ready", roomType: "standard", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room N104", bank: "bottom", x1: 6, y1: 7.3, x2: 11.5, y2: 11.7, status: "ready", roomType: "deluxe", wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "north",
    floor: 2,
    rooms: [
      { name: "Room N201", bank: "top", x1: 0, y1: 0, x2: 5.5, y2: 4.4, status: "ready", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room N202", bank: "top", x1: 6, y1: 0, x2: 11.5, y2: 4.4, status: "occupied", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "North Corridor F2", kind: "corridor", x1: 0, y1: 4.9, x2: 11.5, y2: 6.8, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room N203", bank: "bottom", x1: 0, y1: 7.3, x2: 5.5, y2: 11.7, status: "ready", roomType: "standard", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room N204", bank: "bottom", x1: 6, y1: 7.3, x2: 11.5, y2: 11.7, status: "ready", roomType: "deluxe", wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "north",
    floor: 3,
    rooms: [
      { name: "Room N301", bank: "top", x1: 0, y1: 0, x2: 5.5, y2: 4.6, status: "occupied", roomType: "suite", wallHeight: 3.2, wallTypes: ["balcony side", "window", "door", "washroom side"] },
      { name: "Room N302", bank: "top", x1: 6, y1: 0, x2: 11.5, y2: 4.6, status: "occupied", roomType: "deluxe", wallHeight: 3.2, wallTypes: ["balcony side", "balcony side", "door", "washroom side"] },
      { name: "North Corridor F3", kind: "corridor", x1: 0, y1: 5.1, x2: 11.5, y2: 7.0, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room N303", bank: "bottom", x1: 0, y1: 7.5, x2: 5.5, y2: 11.9, status: "ready", roomType: "suite", wallHeight: 3.2, wallTypes: ["door", "balcony side", "window", "washroom side"] },
      { name: "Room N304", bank: "bottom", x1: 6, y1: 7.5, x2: 11.5, y2: 11.9, status: "ready", roomType: "deluxe", wallHeight: 3.2, wallTypes: ["door", "plain", "window", "washroom side"] },
    ],
  },

  // ===================== SKYLINE TOWER (5 FLOORS) =====================
  {
    buildingId: "tower",
    floor: 1,
    rooms: [
      { name: "Room T101", bank: "top", x1: 0, y1: 0, x2: 5.8, y2: 4.4, status: "ready", roomType: "deluxe", wallTypes: ["window", "plain", "door", "washroom side"] },
      { name: "Room T102", bank: "top", x1: 6.3, y1: 0, x2: 12.2, y2: 4.4, status: "occupied", roomType: "deluxe", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Tower Corridor F1", kind: "corridor", x1: 0, y1: 4.9, x2: 12.2, y2: 6.8, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room T103", bank: "bottom", x1: 0, y1: 7.3, x2: 5.8, y2: 11.7, status: "ready", roomType: "standard", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room T104", bank: "bottom", x1: 6.3, y1: 7.3, x2: 12.2, y2: 11.7, status: "cleaning_requested", roomType: "deluxe", wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "tower",
    floor: 2,
    rooms: [
      { name: "Room T201", bank: "top", x1: 0, y1: 0, x2: 5.8, y2: 4.4, status: "occupied", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room T202", bank: "top", x1: 6.3, y1: 0, x2: 12.2, y2: 4.4, status: "ready", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Tower Corridor F2", kind: "corridor", x1: 0, y1: 4.9, x2: 12.2, y2: 6.8, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room T203", bank: "bottom", x1: 0, y1: 7.3, x2: 5.8, y2: 11.7, status: "do_not_disturb", roomType: "deluxe", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room T204", bank: "bottom", x1: 6.3, y1: 7.3, x2: 12.2, y2: 11.7, status: "ready", roomType: "standard", wallTypes: ["door", "plain", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "tower",
    floor: 3,
    rooms: [
      { name: "Room T301", bank: "top", x1: 0, y1: 0, x2: 5.8, y2: 4.6, status: "ready", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room T302", bank: "top", x1: 6.3, y1: 0, x2: 12.2, y2: 4.6, status: "occupied", roomType: "suite", wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Tower Corridor F3", kind: "corridor", x1: 0, y1: 5.1, x2: 12.2, y2: 7.0, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room T303", bank: "bottom", x1: 0, y1: 7.5, x2: 5.8, y2: 12.0, status: "cleaning_in_progress", roomType: "deluxe", wallTypes: ["door", "plain", "window", "washroom side"] },
      { name: "Room T304", bank: "bottom", x1: 6.3, y1: 7.5, x2: 12.2, y2: 12.0, status: "ready", roomType: "deluxe", wallTypes: ["door", "balcony side", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "tower",
    floor: 4,
    rooms: [
      { name: "Room T401", bank: "top", x1: 0, y1: 0, x2: 5.8, y2: 4.6, status: "occupied", roomType: "suite", wallHeight: 3.1, wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Room T402", bank: "top", x1: 6.3, y1: 0, x2: 12.2, y2: 4.6, status: "ready", roomType: "deluxe", wallHeight: 3.1, wallTypes: ["window", "balcony side", "door", "washroom side"] },
      { name: "Tower Corridor F4", kind: "corridor", x1: 0, y1: 5.1, x2: 12.2, y2: 7.0, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room T403", bank: "bottom", x1: 0, y1: 7.5, x2: 5.8, y2: 12.0, status: "occupied", roomType: "suite", wallHeight: 3.1, wallTypes: ["door", "balcony side", "window", "washroom side"] },
      { name: "Room T404", bank: "bottom", x1: 6.3, y1: 7.5, x2: 12.2, y2: 12.0, status: "ready", roomType: "deluxe", wallHeight: 3.1, wallTypes: ["door", "plain", "window", "washroom side"] },
    ],
  },
  {
    buildingId: "tower",
    floor: 5,
    rooms: [
      { name: "Room T501", bank: "top", x1: 0, y1: 0, x2: 5.8, y2: 4.8, status: "occupied", roomType: "suite", wallHeight: 3.4, wallTypes: ["balcony side", "window", "door", "washroom side"] },
      { name: "Room T502", bank: "top", x1: 6.3, y1: 0, x2: 12.2, y2: 4.8, status: "occupied", roomType: "suite", wallHeight: 3.4, wallTypes: ["balcony side", "balcony side", "door", "washroom side"] },
      { name: "Tower Corridor F5", kind: "corridor", x1: 0, y1: 5.3, x2: 12.2, y2: 7.2, status: "ready", roomType: "corridor", wallTypes: ["plain", "door", "plain", "door"] },
      { name: "Room T503", bank: "bottom", x1: 0, y1: 7.7, x2: 5.8, y2: 12.4, status: "ready", roomType: "suite", wallHeight: 3.4, wallTypes: ["door", "balcony side", "window", "washroom side"] },
      { name: "Room T504", bank: "bottom", x1: 6.3, y1: 7.7, x2: 12.2, y2: 12.4, status: "ready", roomType: "deluxe", wallHeight: 3.2, wallTypes: ["door", "plain", "window", "washroom side"] },
    ],
  },
];

const FLOOR_LABELS = {
  1: "Floor 1 · Lobby & Courtyard",
  2: "Floor 2 · Classic Wing",
  3: "Floor 3 · Garden & Premier",
  4: "Floor 4 · Executive Club",
  5: "Floor 5 · Penthouse & Skyline Suites",
};

const DEPARTMENT_SKILLS = {
  maintenance: [
    ["ac", "hvac", "tv", "wardrobe"],
    ["ac", "hvac", "carpentry", "gym_equipment"],
    ["tv", "wardrobe", "general_repair"],
  ],
  electrician: [
    ["power", "wiring", "circuit_breaker", "socket", "lighting"],
    ["lighting", "socket", "power"],
    ["wiring", "lighting", "socket"],
  ],
  plumber: [
    ["plumbing", "leakage", "geyser", "hot_water", "drainage"],
    ["leakage", "tap", "drainage"],
    ["geyser", "hot_water", "plumbing"],
  ],
  it: [
    ["wifi", "router", "network", "smart_tv"],
    ["wifi", "network"],
    ["router", "wifi", "smart_tv"],
  ],
  housekeeping: [
    ["cleaning", "linen", "towels", "sanitization"],
    ["towels", "bedding", "cleaning"],
    ["sanitization", "cleaning", "turndown"],
  ],
  frontdesk: [
    ["concierge", "room_service", "luggage", "guest_relations"],
    ["room_service", "concierge"],
    ["luggage", "guest_relations"],
  ],
};

const DEMO_STAYS = [
  { buildingId: "main", roomName: "Room 102", guestName: "Aarav Mehta", accessCode: "M102VIP" },
  { buildingId: "main", roomName: "Room 105", guestName: "Diya Kapoor", accessCode: "M105VIP" },
  { buildingId: "main", roomName: "Room 205", guestName: "Karan Sengupta", accessCode: "M205VIP" },
  { buildingId: "main", roomName: "Room 302", guestName: "Meera Nair", accessCode: "M302VIP" },
  { buildingId: "main", roomName: "Room 305", guestName: "Arjun Oberoi", accessCode: "M305VIP" },
  { buildingId: "main", roomName: "Room 402", guestName: "Priya Deshmukh", accessCode: "M402VIP" },
  { buildingId: "main", roomName: "Room 403", guestName: "Vikramaditya Rao", accessCode: "M403VIP" },
  { buildingId: "main", roomName: "Room 501", guestName: "Neha Kulkarni", accessCode: "M501VIP" },
  { buildingId: "main", roomName: "Room 502", guestName: "Rajeev Chawla", accessCode: "M502VIP" },
  { buildingId: "north", roomName: "Room N102", guestName: "Sneha Joshi", accessCode: "N102VIP" },
  { buildingId: "north", roomName: "Room N202", guestName: "Kabir Malhotra", accessCode: "N202VIP" },
  { buildingId: "north", roomName: "Room N301", guestName: "Ananya Roy", accessCode: "N301VIP" },
  { buildingId: "north", roomName: "Room N302", guestName: "Devansh Kulkarni", accessCode: "N302VIP" },
  { buildingId: "tower", roomName: "Room T102", guestName: "Ishaan Parekh", accessCode: "T102VIP" },
  { buildingId: "tower", roomName: "Room T201", guestName: "Rohan Khanna", accessCode: "T201VIP" },
  { buildingId: "tower", roomName: "Room T302", guestName: "Tanya Bhatia", accessCode: "T302VIP" },
  { buildingId: "tower", roomName: "Room T401", guestName: "Siddharth Verma", accessCode: "T401VIP" },
  { buildingId: "tower", roomName: "Room T403", guestName: "Kavya Iyer", accessCode: "T403VIP" },
  { buildingId: "tower", roomName: "Room T501", guestName: "Aditi Singhania", accessCode: "T501VIP" },
  { buildingId: "tower", roomName: "Room T502", guestName: "Nikhil Banerji", accessCode: "T502VIP" },
];

// Showcase issues span TWO buildings ("main" + "tower") while leaving "north" (North Garden Wing)
// completely clear (0 issues) so presentations can contrast active incident workflows vs. a 100% healthy wing.
const BUILDING_LABELS = Object.fromEntries(DEMO_BUILDINGS.map((b) => [b._id, b.name]));

const DEMO_ISSUES = [
  // ---- Main Building (Heritage Wing) ----
  {
    key: "demo-main-403-ac",
    buildingId: "main",
    roomName: "Room 403",
    category: "AC",
    issue: "not cooling",
    team: "maintenance",
    amenity: "AC",
    amenityStatus: "needs_attention",
    status: "in_progress",
    source: "voice",
    requiredSkills: ["ac", "hvac"],
    note: "Suite feels warm near the balcony bay despite thermostat set to 19C.",
    voiceTranscript: "Room 403 ka AC bilkul thanda nahi kar raha hai please inspect",
    language: "hi",
    slaTargetMinutes: 30,
    ageMinutes: 14,
  },
  {
    key: "demo-main-501-wifi",
    buildingId: "main",
    roomName: "Room 501",
    category: "Wi-Fi",
    issue: "no signal",
    team: "it",
    amenity: "WiFi router",
    amenityStatus: "needs_attention",
    status: "on_the_way",
    source: "text",
    requiredSkills: ["wifi", "router"],
    note: "Presidential suite desk access point keeps dropping video call connection.",
    slaTargetMinutes: 30,
    ageMinutes: 9,
  },
  {
    key: "demo-main-302-cleaning",
    buildingId: "main",
    roomName: "Room 302",
    category: "Cleaning",
    issue: "Room cleaning",
    team: "housekeeping",
    amenity: "washroom unit",
    amenityStatus: "needs_attention",
    status: "assigned",
    source: "text",
    requiredSkills: ["cleaning", "sanitization"],
    note: "Evening turndown and washroom mirror sanitization pending since 4 PM.",
    slaTargetMinutes: 20,
    ageMinutes: 31, // Intentionally past 20m SLA to showcase Overdue & escalation alerts
  },
  {
    key: "demo-main-105-power",
    buildingId: "main",
    roomName: "Room 105",
    category: "Power",
    issue: "socket not working",
    team: "electrician",
    amenity: "socket",
    amenityStatus: "not_working",
    status: "open", // Intentionally unassigned for live AI Auto-Assign pitch demo
    source: "text",
    requiredSkills: ["socket", "wiring"],
    note: "Bedside dual USB and AC outlet has no power on Floor 1 Suite 105.",
    slaTargetMinutes: 30,
    ageMinutes: 4,
  },
  {
    key: "demo-main-205-water",
    buildingId: "main",
    roomName: "Room 205",
    category: "Water",
    issue: "leakage",
    team: "plumber",
    amenity: "washroom unit",
    amenityStatus: "not_working",
    status: "accepted",
    source: "voice",
    requiredSkills: ["leakage", "plumbing"],
    note: "Washbasin angle valve dripping continuously in Suite 205.",
    voiceTranscript: "Room 205 madhe washroom tap madhun paani leak hot ahe",
    language: "mr",
    slaTargetMinutes: 15,
    ageMinutes: 22, // Critical SLA breached for escalation showcase
  },
  {
    key: "demo-main-102-resolved",
    buildingId: "main",
    roomName: "Room 102",
    category: "TV",
    issue: "TV not working",
    team: "maintenance",
    amenity: "TV",
    status: "resolved",
    source: "text",
    requiredSkills: ["tv"],
    note: "Smart TV stuck on standby mode after check-in.",
    resolution: "Reset HDMI ARC module and paired remote cleanly.",
    slaTargetMinutes: 30,
    ageMinutes: 64,
    resolvedMinutesAgo: 50,
  },
  {
    key: "demo-main-305-resolved",
    buildingId: "main",
    roomName: "Room 305",
    category: "Cleaning",
    issue: "Room cleaning",
    team: "housekeeping",
    amenity: "",
    status: "resolved",
    source: "text",
    requiredSkills: ["cleaning", "towels"],
    note: "Fresh bath linen and evening room refresh requested.",
    resolution: "Completed full room refresh and placed fresh plush linen.",
    slaTargetMinutes: 30,
    ageMinutes: 48,
    resolvedMinutesAgo: 32,
  },

  // ---- Skyline Tower ----
  {
    key: "demo-tower-401-tv",
    buildingId: "tower",
    roomName: "Room T401",
    category: "TV",
    issue: "TV not working",
    team: "maintenance",
    amenity: "TV",
    amenityStatus: "needs_attention",
    status: "open", // Intentionally unassigned for live AI Auto-Assign demo on Skyline Tower
    source: "text",
    requiredSkills: ["tv"],
    note: "Living lounge TV shows no HDMI input in Skyline Executive T401.",
    slaTargetMinutes: 30,
    ageMinutes: 5,
  },
  {
    key: "demo-tower-501-cleaning",
    buildingId: "tower",
    roomName: "Room T501",
    category: "Cleaning",
    issue: "Room cleaning",
    team: "housekeeping",
    amenity: "",
    status: "assigned",
    source: "voice",
    requiredSkills: ["towels", "cleaning"],
    note: "Extra bath towels and evening turndown requested in Skyline Penthouse T501.",
    voiceTranscript: "Skyline penthouse T501 madhe extra towels aani room cleaning pathva",
    language: "mr",
    slaTargetMinutes: 30,
    ageMinutes: 6,
  },
  {
    key: "demo-tower-302-wifi",
    buildingId: "tower",
    roomName: "Room T302",
    category: "Wi-Fi",
    issue: "no signal",
    team: "it",
    amenity: "WiFi router",
    amenityStatus: "needs_attention",
    status: "accepted",
    source: "text",
    requiredSkills: ["wifi", "router"],
    note: "5 GHz Wi-Fi SSID unreachable near bedroom balcony in Skyline T302.",
    slaTargetMinutes: 30,
    ageMinutes: 11,
  },
  {
    key: "demo-tower-102-power",
    buildingId: "tower",
    roomName: "Room T102",
    category: "Power",
    issue: "light fused",
    team: "electrician",
    amenity: "socket",
    amenityStatus: "needs_attention",
    status: "in_progress",
    source: "voice",
    requiredSkills: ["lighting", "power"],
    note: "Bedside reading sconce bulb needs replacement in T102.",
    voiceTranscript: "Tower T102 bedroom side lamp fuse ho gaya hai",
    language: "hi",
    slaTargetMinutes: 45,
    ageMinutes: 16,
  },
  {
    key: "demo-tower-201-resolved",
    buildingId: "tower",
    roomName: "Room T201",
    category: "Water",
    issue: "no hot water",
    team: "plumber",
    amenity: "washroom unit",
    status: "resolved",
    source: "text",
    requiredSkills: ["hot_water", "geyser"],
    note: "Shower mixer took over 5 minutes to reach warm temperature.",
    resolution: "Balanced the Skyline Floor 2 riser loop and confirmed 44C hot water flow.",
    slaTargetMinutes: 30,
    ageMinutes: 55,
    resolvedMinutesAgo: 34,
  },
];

async function ensureGuestMapsForFloors(floors) {
  for (const floor of floors) {
    if (await GuestMap.exists({ floor })) continue;
    const rooms = await Room.find({
      floor,
      published: { $ne: false },
      archived: { $ne: true },
    })
      .select("points buildingId")
      .lean();
    if (!rooms.length) continue;

    // Offset buildings horizontally in normalized floor-overview space so no wings collide
    const buildingOffsets = { main: 0, north: 22, tower: 38 };
    const shiftedPolygons = rooms.map((r) => {
      const ox = buildingOffsets[r.buildingId || "main"] ?? 0;
      return (r.points || []).map((p) => ({ x: p.x + ox, y: p.y }));
    });
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    for (const poly of shiftedPolygons) {
      for (const p of poly) {
        left = Math.min(left, p.x);
        top = Math.min(top, p.y);
        right = Math.max(right, p.x);
        bottom = Math.max(bottom, p.y);
      }
    }
    const width = Math.max(1, right - left);
    const height = Math.max(1, bottom - top);
    const geometry = shiftedPolygons.map((poly) =>
      poly.map((p) => ({
        x: Number(((p.x - left) / width).toFixed(4)),
        y: Number(((p.y - top) / height).toFixed(4)),
      })),
    );
    const draft = {
      label: FLOOR_LABELS[floor] || `Floor ${floor}`,
      aspectRatio: Number(Math.max(0.5, Math.min(4, width / height)).toFixed(2)),
      geometry,
      places: [
        {
          name: `${FLOOR_LABELS[floor] || `Floor ${floor}`} Lounge`,
          description: "Guest elevator foyer and floor concierge seating across wings.",
          location: `Floor ${floor} Central Atrium`,
          hours: "24 hours",
          x: 0.5,
          y: 0.52,
          gallery: [],
          links: [],
        },
      ],
    };
    await GuestMap.create({
      floor,
      draft,
      publicMap: draft,
      publishedAt: new Date(),
    });
  }
}

export async function seedOperationalHotelData({ resetShowcase = false } = {}) {
  await setupGuestRequestCatalog();

  if (resetShowcase) {
    // Keep North Garden Wing completely clear (0 issues, all working amenities) and clean old demo artifacts
    const northRooms = await Room.find({ buildingId: "north" }).select("_id").lean();
    const northRoomIds = northRooms.map((r) => r._id);
    const staleKeys = [
      "demo-north-301-water",
      "demo-north-102-power",
      "demo-main-501-wifi",
      "demo-main-302-cleaning",
      "demo-tower-401-ac",
      "demo-tower-501-towels",
      "2aee5bc1ca2265877fa6086599d1ef67",
      "3505ce18665f0c3e6cc236985ad365c7",
    ];
    const staleIssues = await Issue.find({
      $or: [{ room: { $in: northRoomIds } }, { submissionKey: { $in: staleKeys } }],
    })
      .select("_id")
      .lean();
    if (staleIssues.length) {
      const staleIds = staleIssues.map((i) => i._id);
      await Issue.deleteMany({ _id: { $in: staleIds } });
      await OwnerComplaint.deleteMany({ issue: { $in: staleIds } });
      await OperationsActivity.deleteMany({ ticketId: { $in: staleIds } });
    }
    if (northRoomIds.length) {
      await Room.updateMany({ _id: { $in: northRoomIds } }, { $set: { "amenities.$[].status": "working" } });
    }

    // Backfill empty assignee names on any legacy seed tickets (e.g. Room 102 Wi-Fi)
    const orphanAccepted = await Issue.find({ status: { $ne: "open" }, assignedTo: null, assignedTeam: "it" });
    const fallbackIt = await User.findOne({ department: "it", active: { $ne: false } }).sort({ email: 1 }).lean();
    if (fallbackIt && orphanAccepted.length) {
      for (const doc of orphanAccepted) {
        doc.assignedTo = fallbackIt._id;
        doc.assignedToName = fallbackIt.name;
        await doc.save();
      }
    }
  }

  let staysCreated = 0;
  for (const s of DEMO_STAYS) {
    const room = await Room.findOne({
      name: s.roomName,
      buildingId: s.buildingId,
      archived: { $ne: true },
    });
    if (!room) continue;
    const hasStay = await Stay.exists({ room: room._id, active: true });
    if (hasStay) continue;
    if (await Stay.exists({ accessCode: s.accessCode, active: true })) continue;

    await Room.updateOne({ _id: room._id }, { $set: { status: "occupied" } });
    await Stay.create({
      guestName: s.guestName,
      room: room._id,
      accessCode: s.accessCode,
      active: true,
      demoGuest: false,
      checkIn: new Date(Date.now() - 1000 * 60 * 60 * 8),
    });
    staysCreated += 1;
  }

  let issuesCreated = 0;
  const teamCursor = new Map();
  for (const spec of DEMO_ISSUES) {
    const existing = await Issue.exists({ submissionKey: spec.key });
    if (existing) continue;

    const room = await Room.findOne({
      name: spec.roomName,
      buildingId: spec.buildingId,
      archived: { $ne: true },
    });
    const entry = await IssueCatalog.findOne({
      category: spec.category,
      issue: spec.issue,
      responsibleTeam: spec.team,
      active: true,
    }).lean();
    if (!room || !entry) continue;

    const stay = await Stay.findOne({ room: room._id, active: true }).lean();
    const staffPool = await User.find({
      department: spec.team,
      role: { $ne: "guest" },
      active: { $ne: false },
    })
      .sort({ email: 1 })
      .lean();
    let assignee = null;
    if (spec.status !== "open" && staffPool.length) {
      const idx = teamCursor.get(spec.team) || 0;
      assignee = staffPool[idx % staffPool.length];
      teamCursor.set(spec.team, idx + 1);
    }

    const createdAt = new Date(Date.now() - (spec.ageMinutes || 10) * 60000);
    const resolvedAt =
      spec.status === "resolved"
        ? new Date(Date.now() - (spec.resolvedMinutesAgo || 5) * 60000)
        : null;
    const resolutionDurationMs =
      resolvedAt ? Math.max(60000, resolvedAt.getTime() - createdAt.getTime()) : null;

    const buildingLabel = BUILDING_LABELS[spec.buildingId] || spec.buildingId;
    const history = [
      {
        status: "open",
        action: "reported",
        actorName: stay?.guestName || "Front Desk Monitor",
        actorRole: stay ? "guest_stay" : "frontdesk",
        note: `Reported via ${spec.source === "voice" ? "Voice Assistant" : "Guest Request Portal"} in ${buildingLabel}`,
        timestamp: createdAt,
      },
    ];
    if (assignee) {
      history.push({
        status: "assigned",
        action: "ai_assigned",
        assignee: assignee.name,
        team: spec.team,
        actorName: "Smart Dispatch",
        actorRole: "system",
        note: `Assigned to ${assignee.name} (${buildingLabel})`,
        timestamp: new Date(createdAt.getTime() + 15000),
      });
    }
    if (["accepted", "on_the_way", "in_progress", "resolved"].includes(spec.status) && assignee) {
      history.push({
        status: "accepted",
        action: "accepted",
        assignee: assignee.name,
        team: spec.team,
        actorName: assignee.name,
        actorRole: assignee.role,
        note: "Staff accepted assignment",
        timestamp: new Date(createdAt.getTime() + 60000),
      });
    }
    if (["on_the_way", "in_progress", "resolved"].includes(spec.status) && assignee) {
      history.push({
        status: "on_the_way",
        action: "on_the_way",
        assignee: assignee.name,
        team: spec.team,
        actorName: assignee.name,
        actorRole: assignee.role,
        note: "En route to suite",
        timestamp: new Date(createdAt.getTime() + 90000),
      });
    }
    if (["in_progress", "resolved"].includes(spec.status) && assignee) {
      history.push({
        status: "in_progress",
        action: "in_progress",
        assignee: assignee.name,
        team: spec.team,
        actorName: assignee.name,
        actorRole: assignee.role,
        note: "Diagnostic & repair underway",
        timestamp: new Date(createdAt.getTime() + 180000),
      });
    }
    if (spec.status === "resolved" && assignee) {
      history.push({
        status: "resolved",
        action: "resolved",
        assignee: assignee.name,
        team: spec.team,
        actorName: assignee.name,
        actorRole: assignee.role,
        note: spec.resolution || "Resolved cleanly",
        durationMs: resolutionDurationMs,
        timestamp: resolvedAt,
      });
    }

    const createdIssue = await Issue.create({
      ticketCode: "TKT-" + randomBytes(5).toString("hex").toUpperCase(),
      room: room._id,
      stay: stay?._id || null,
      location: { kind: "room", name: room.name, floor: room.floor },
      submissionKey: spec.key,
      amenity: spec.amenity || "",
      catalogEntry: entry._id,
      category: entry.category,
      issue: entry.issue,
      severity: entry.severity,
      priority: entry.severity,
      slaTargetMinutes: spec.slaTargetMinutes || entry.timeLimitMinutes || 30,
      status: spec.status,
      reportedBy: stay?.guestName || "Front Desk Monitor",
      assignedTeam: spec.team,
      assignedTo: assignee?._id || null,
      assignedToName: assignee?.name || "",
      assignedAt: assignee ? new Date(createdAt.getTime() + 15000) : null,
      acceptedAt:
        assignee && ["accepted", "on_the_way", "in_progress", "resolved"].includes(spec.status)
          ? new Date(createdAt.getTime() + 60000)
          : null,
      assignmentAcceptedAt:
        assignee && ["accepted", "on_the_way", "in_progress", "resolved"].includes(spec.status)
          ? new Date(createdAt.getTime() + 60000)
          : null,
      note: spec.note,
      guestResolution: spec.resolution || "",
      startedAt: createdAt,
      createdAt,
      resolvedAt,
      resolutionDurationMs,
      source: spec.source || "text",
      requiredSkills: spec.requiredSkills || [],
      voiceMetadata:
        spec.source === "voice"
          ? {
              originalTranscript: spec.voiceTranscript || spec.note,
              normalizedDescription: spec.note,
              detectedLanguage: spec.language || "en",
              intent: "service_request",
              aiCategory: entry.category,
              aiModel: "qwen3:4b",
            }
          : null,
      assignmentDecision: assignee
        ? {
            mode: "hybrid_qwen3_ortools",
            model: "qwen3:4b",
            optimizerStatus: "OPTIMAL",
            score: 92,
            reasonCodes: ["DEPARTMENT_MATCH", "SKILL_MATCH", "LOW_TRAVEL_TIME"],
            summary: `Smart route selected ${assignee.name} in ${BUILDING_LABELS[spec.buildingId] || spec.buildingId} Floor ${room.floor}.`,
            candidatesConsidered: Math.max(1, staffPool.length),
            estimatedTravelTimeSec: 45,
            estimatedTravelDistanceM: 32,
            decidedAt: createdAt,
          }
        : null,
      history,
    });

    if (spec.amenity && spec.amenityStatus && spec.status !== "resolved") {
      await Room.updateOne(
        { _id: room._id, "amenities.type": spec.amenity },
        { $set: { "amenities.$.status": spec.amenityStatus } },
      );
    }

    await OperationsActivity.create({
      type: spec.status === "resolved" ? "issue_resolved" : "issue_created",
      roomId: room._id,
      ticketId: createdIssue._id,
      severity: entry.severity,
      message: `${room.name} (${BUILDING_LABELS[spec.buildingId] || spec.buildingId} · Floor ${room.floor}) · ${entry.category}: ${entry.issue}`,
      createdAt,
    });

    issuesCreated += 1;
  }

  let menusSeeded = 0;
  let preordersCreated = 0;
  let complaintsCreated = 0;

  if (resetShowcase) {
    // Seed published dining menus for today's hotel date so Guest Dining and Chef Kitchen are active
    const { hotelNow } = await getHotelDiningContext();
    const chefUser = await User.findOne({ role: "chef", active: { $ne: false } }).lean();
    const menusByService = new Map();
    for (const [service, menuSpec] of Object.entries(demoMenus)) {
      const existingMenu = await BuffetMenu.findOne({ date: hotelNow.date, service });
      if (existingMenu) {
        if (!existingMenu.published) {
          existingMenu.published = true;
          await existingMenu.save();
        }
        menusByService.set(service, existingMenu);
      } else {
        const createdMenu = await BuffetMenu.create({
          date: hotelNow.date,
          service,
          ...menuSpec,
          published: true,
          updatedBy: chefUser?.name || "Executive Chef",
        });
        menusByService.set(service, createdMenu);
        menusSeeded += 1;
      }
    }

    // Ensure showcase preorders exist across today's dining queue & guest stays (including Room 201, North Garden N301, Skyline T501)
    const now = Date.now();
    const orderSpecs = [
      {
        key: `demo-order-${hotelNow.date}-201vip`,
        accessCode: "201VIP",
        service: "dinner",
        dishIdx: 0,
        servings: 2,
        requestedTime: "20:00",
        status: "preparing",
        dietaryNotes: "Warm spice level",
      },
      {
        key: `demo-order-${hotelNow.date}-t501`,
        accessCode: "T501VIP",
        service: "dinner",
        dishIdx: 2,
        servings: 2,
        requestedTime: "20:30",
        status: "confirmed",
        dietaryNotes: "Extra saffron rice on the side",
      },
      {
        key: `demo-order-${hotelNow.date}-n301`,
        accessCode: "N301VIP",
        service: "outside",
        dishIdx: 0,
        servings: 1,
        requestedTime: "17:45",
        status: "pending",
        dietaryNotes: "No green chilli please",
      },
      {
        key: `demo-order-${hotelNow.date}-m403`,
        accessCode: "M403VIP",
        service: "lunch",
        dishIdx: 3,
        servings: 2,
        requestedTime: "13:30",
        status: "served",
        dietaryNotes: "",
      },
      {
        key: `demo-order-${hotelNow.date}-m302`,
        accessCode: "M302VIP",
        service: "dinner",
        dishIdx: 1,
        servings: 1,
        requestedTime: "19:30",
        status: "ready",
        dietaryNotes: "",
      },
    ];
    for (const spec of orderSpecs) {
      const stayDoc = await Stay.findOne({ accessCode: spec.accessCode, active: true }).populate("room").lean();
      const menuDoc = menusByService.get(spec.service);
      if (!stayDoc || !stayDoc.room || !menuDoc?.dishes?.length) continue;
      if (await MealPreorder.exists({ stay: stayDoc._id, submissionKey: spec.key })) continue;
      const dishItem = menuDoc.dishes[spec.dishIdx % menuDoc.dishes.length];
      await MealPreorder.create({
        submissionKey: spec.key,
        menu: menuDoc._id,
        stay: stayDoc._id,
        room: stayDoc.room._id,
        date: hotelNow.date,
        service: spec.service,
        roomName: stayDoc.room.name,
        guestName: stayDoc.guestName,
        requestType: "dish",
        dishId: String(dishItem._id || ""),
        dishName: dishItem.name,
        dishDietary: dishItem.dietary,
        dishDescription: dishItem.description,
        dishAllergens: dishItem.allergens,
        preparationMinutes: dishItem.preparationMinutes || 12,
        servings: spec.servings,
        dietaryNotes: spec.dietaryNotes,
        allergyConfirmed: true,
        requestedTime: spec.requestedTime,
        confirmedTime: ["confirmed", "preparing", "ready", "served"].includes(spec.status) ? spec.requestedTime : null,
        status: spec.status,
        requestedAt: new Date(now - 25 * 60000),
        confirmedAt: ["confirmed", "preparing", "ready", "served"].includes(spec.status) ? new Date(now - 18 * 60000) : null,
        preparingAt: ["preparing", "ready", "served"].includes(spec.status) ? new Date(now - 12 * 60000) : null,
        readyAt: ["ready", "served"].includes(spec.status) ? new Date(now - 4 * 60000) : null,
        servedAt: spec.status === "served" ? new Date(now - 2 * 60000) : null,
      });
      preordersCreated += 1;
    }

    // Seed Owner Complaints (1 waiting in Main Building Suite 302 + 1 answered in Suite 102)
    const complaintSpecs = [
      {
        submissionKey: "demo-owner-complaint-m302",
        issueKey: "demo-main-302-cleaning",
        message: "Evening housekeeping refresh has crossed the expected time window — we have guests arriving at 5:30 PM.",
        status: "submitted",
      },
      {
        submissionKey: "demo-owner-complaint-m102",
        issueKey: "demo-main-102-resolved",
        message: "Lounge TV took a little while to reset on check-in; thank you for sending engineering promptly.",
        status: "answered",
        response: "Thank you for flagging this, Aarav. Our engineering team verified the suite setup and added complimentary evening refreshments.",
      },
    ];
    for (const c of complaintSpecs) {
      const targetIssue = await Issue.findOne({ submissionKey: c.issueKey }).lean();
      if (!targetIssue?.stay) continue;
      if (await OwnerComplaint.exists({ stay: targetIssue.stay, submissionKey: c.submissionKey })) continue;
      await OwnerComplaint.create({
        stay: targetIssue.stay,
        issue: targetIssue._id,
        submissionKey: c.submissionKey,
        message: c.message,
        status: c.status,
        acknowledgedAt: c.status === "answered" ? new Date(now - 40 * 60000) : null,
        answeredAt: c.status === "answered" ? new Date(now - 35 * 60000) : null,
        response: c.response || undefined,
      });
      complaintsCreated += 1;
    }

    // Ensure clean human-readable AuditLog entries exist
    const existingAudits = await AuditLog.countDocuments();
    if (existingAudits < 3) {
      const ownerUser = await User.findOne({ role: "super_admin" }).lean();
      if (ownerUser) {
        await AuditLog.create([
          {
            actor: ownerUser._id,
            actorName: ownerUser.name,
            actorRole: "super_admin",
            actionType: "LAYOUT_PUBLISHED",
            resourceType: "FloorPlanLayout",
            resourceId: "main-tower-north",
            summary: "Published 5F Heritage Wing, 5F Skyline Tower, and 3F North Garden Wing 3D digital twin",
            reason: "Multi-wing property commissioning",
          },
          {
            actor: ownerUser._id,
            actorName: ownerUser.name,
            actorRole: "super_admin",
            actionType: "SETTINGS_UPDATED",
            resourceType: "HotelSetting",
            resourceId: "default",
            summary: "Enabled smart auto-dispatch and multilingual voice assistant routing",
            reason: "Hospitality showcase readiness",
          },
        ]);
      }
    }
  }

  await ensureGuestMapsForFloors([1, 2, 3, 4, 5]);
  return { staysCreated, issuesCreated, menusSeeded, preordersCreated, complaintsCreated };
}

export async function runDemoHotelSeed({ includeOperationalData = false, resetShowcase = false } = {}) {
  for (const b of DEMO_BUILDINGS) {
    await Building.updateOne({ _id: b._id }, { $set: { name: b.name } }, { upsert: true });
  }

  let roomsCreated = 0;
  let roomsUpdated = 0;
  const touchedFloors = new Set();

  for (const floorSpec of DEMO_FLOOR_LAYOUTS) {
    touchedFloors.add(floorSpec.floor);
    for (const r of floorSpec.rooms) {
      const points = rectPoints(r.x1, r.y1, r.x2, r.y2);
      const walls = buildWalls(points, r.wallTypes);
      const kind = r.kind || "room";
      const amenities =
        kind === "corridor"
          ? []
          : makeAmenities(r.x1, r.y1, r.x2, r.y2, {
              roomType: r.roomType || "standard",
              bank: r.bank || "top",
            });
      const payload = {
        buildingId: floorSpec.buildingId,
        name: r.name,
        floor: floorSpec.floor,
        points,
        walls,
        wallHeight: r.wallHeight || (kind === "corridor" ? 2.6 : 3),
        amenities,
        status: r.status,
        kind,
        roomType: r.roomType || "standard",
        archived: false,
        published: true,
      };
      const check = validateRoomPayload(payload);
      if (check.error) throw new Error(`Invalid demo room ${r.name}: ${check.error}`);

      const existing = await Room.findOne({ name: r.name, buildingId: floorSpec.buildingId });
      if (existing) {
        await Room.updateOne(
          { _id: existing._id },
          {
            $set: {
              floor: floorSpec.floor,
              points,
              walls,
              wallHeight: payload.wallHeight,
              amenities,
              kind,
              roomType: payload.roomType,
              archived: false,
              published: true,
              ...(resetShowcase && floorSpec.buildingId === "north" ? { status: r.status } : {}),
            },
          },
        );
        roomsUpdated += 1;
      } else {
        await Room.create(payload);
        roomsCreated += 1;
      }
    }
  }

  for (const floorNumber of Array.from(touchedFloors).sort((a, b) => a - b)) {
    await FloorPlanLayout.updateOne(
      { floorNumber },
      {
        $set: {
          label: FLOOR_LABELS[floorNumber] || `Floor ${floorNumber}`,
          published: true,
        },
        $setOnInsert: {
          floorNumber,
          sourceType: "manual",
        },
      },
      { upsert: true },
    );
  }

  // Assign default skills per department & member index only when not already populated
  for (const [dept, skillGroups] of Object.entries(DEPARTMENT_SKILLS)) {
    const members = await User.find({ department: dept, role: { $ne: "guest" } }).sort({ email: 1 });
    for (let i = 0; i < members.length; i += 1) {
      const m = members[i];
      if (!m.skills?.length) {
        m.skills = skillGroups[i % skillGroups.length];
      }
      if (!m.maxConcurrentTasks) {
        m.maxConcurrentTasks = 3;
      }
      await m.save();
    }
  }

  // Enable intelligent auto-dispatch in HotelSetting
  await HotelSetting.findOneAndUpdate(
    { key: "default" },
    {
      $set: {
        assistedDispatch: true,
        aiAutoAssignEnabled: true,
        aiVoiceEnabled: true,
      },
    },
    { upsert: true },
  );

  let operational = { staysCreated: 0, issuesCreated: 0, menusSeeded: 0, preordersCreated: 0, complaintsCreated: 0 };
  if (includeOperationalData) {
    operational = await seedOperationalHotelData({ resetShowcase });
  }

  const positioned = await simulateStaffPositions({ onlyMissing: false });
  return {
    buildings: DEMO_BUILDINGS.length,
    floors: touchedFloors.size,
    roomsCreated,
    roomsUpdated,
    staffPositioned: positioned.length,
    ...operational,
  };
}

const invokedDirectly =
  process.argv[1]?.endsWith("seedDemoHotel.js") ||
  import.meta.url === `file:///${(process.argv[1] || "").replaceAll("\\", "/")}`;

if (invokedDirectly) {
  const allowProd =
    process.argv.includes("--allow-production") || process.env.ALLOW_PRODUCTION_SEED === "true";
  if (process.env.NODE_ENV === "production" && !allowProd) {
    throw new Error("Demo data is only available outside production.");
  }
  if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in environment or server/.env.");
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  try {
    const summary = await runDemoHotelSeed({ includeOperationalData: true, resetShowcase: true });
    console.log("Demo hotel 5F/5F/3F layout & real operational data seeded:", summary);
  } finally {
    await mongoose.disconnect();
  }
}
