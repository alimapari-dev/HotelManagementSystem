import Room from "../models/Room.js";
import User from "../models/User.js";
import { issueWorkers } from "../utils/issueOperations.js";

const DEFAULT_STALE_SECONDS = 300;
let liveSimTimer = null;

export function isLocationFresh(location, staleSeconds = DEFAULT_STALE_SECONDS, nowMs = Date.now()) {
  if (!location || !location.updatedAt) return false;
  const ageMs = nowMs - new Date(location.updatedAt).getTime();
  return Number.isFinite(ageMs) && ageMs >= 0 && ageMs <= staleSeconds * 1000;
}

export function roomCenter(room) {
  const pts = Array.isArray(room?.points) ? room.points : [];
  if (!pts.length) return { x: 0, y: 0 };
  const sum = pts.reduce((acc, p) => ({ x: acc.x + Number(p.x || 0), y: acc.y + Number(p.y || 0) }), { x: 0, y: 0 });
  return {
    x: Number((sum.x / pts.length).toFixed(2)),
    y: Number((sum.y / pts.length).toFixed(2)),
  };
}

function randomLocationFromRooms(rooms, preferredBuildingId = null, preferredFloor = null) {
  if (!rooms.length) {
    return {
      buildingId: "main",
      floor: 1,
      zone: "Lobby",
      coordinates: { x: 2, y: 2 },
      accuracyMeters: 2.0,
      source: "simulated",
    };
  }
  let pool = rooms;
  if (preferredBuildingId && preferredFloor != null) {
    const sameFloor = rooms.filter(
      (r) => (r.buildingId || "main") === preferredBuildingId && Number(r.floor) === Number(preferredFloor),
    );
    if (sameFloor.length) pool = sameFloor;
  }
  const anchor = pool[Math.floor(Math.random() * pool.length)];
  const center = roomCenter(anchor);
  const jitterX = (Math.random() - 0.5) * 1.2;
  const jitterY = (Math.random() - 0.5) * 1.2;
  return {
    buildingId: anchor.buildingId || "main",
    floor: Number(anchor.floor) || 1,
    zone: anchor.kind === "corridor" ? `${anchor.name}` : `Near ${anchor.name}`,
    roomId: String(anchor._id),
    roomName: anchor.name,
    coordinates: {
      x: Number((center.x + jitterX).toFixed(2)),
      y: Number((center.y + jitterY).toFixed(2)),
    },
    accuracyMeters: 1.8,
    source: "simulated",
  };
}

// Default simulated positioning provider. Physical BLE/ESP32/UWB/QR/Wi-Fi
// adapters can implement the same updateStaffLocation contract later.
export async function updateStaffLocation(userId, payload) {
  const floor = Number.isFinite(Number(payload.floor)) ? Number(payload.floor) : 1;
  const x = Number.isFinite(Number(payload.coordinates?.x)) ? Number(payload.coordinates.x) : 0;
  const y = Number.isFinite(Number(payload.coordinates?.y)) ? Number(payload.coordinates.y) : 0;
  const allowedSources = ["simulated", "ble", "esp32", "uwb", "qr", "wifi", "manual"];
  const source = allowedSources.includes(payload.source) ? payload.source : "manual";

  const location = {
    buildingId: payload.buildingId || "main",
    floor,
    zone: typeof payload.zone === "string" && payload.zone.trim() ? payload.zone.trim() : `Floor ${floor} corridor`,
    coordinates: { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) },
    updatedAt: new Date(),
    accuracyMeters: Number.isFinite(Number(payload.accuracyMeters)) ? Number(payload.accuracyMeters) : 2.0,
    source,
  };

  return User.findByIdAndUpdate(userId, { $set: { currentLocation: location } }, { new: true })
    .select("name role department availability skills currentLocation")
    .lean();
}

export async function ensureStaffLiveLocationOnLogin(user, io = null) {
  if (!user || !["admin", ...issueWorkers].includes(user.role)) {
    return user?.currentLocation || null;
  }
  const rooms = await Room.find({ archived: { $ne: true } })
    .select("name floor kind buildingId points")
    .lean();
  const sample = randomLocationFromRooms(rooms);
  const location = {
    buildingId: sample.buildingId,
    floor: sample.floor,
    zone: sample.zone,
    coordinates: sample.coordinates,
    updatedAt: new Date(),
    accuracyMeters: sample.accuracyMeters,
    source: "simulated",
  };
  await User.updateOne({ _id: user._id }, { $set: { currentLocation: location } });
  if (io) {
    io.to("operations-map").to("ticket-managers").to("ticket-dispatch").emit("staff:location_changed", {
      userId: String(user._id),
      name: user.name,
      department: user.department,
      location,
    });
  }
  return location;
}

export async function simulateStaffPositions({ onlyMissing = false } = {}) {
  const [rooms, staff] = await Promise.all([
    Room.find({ archived: { $ne: true } }).select("name floor kind buildingId points").lean(),
    User.find({
      active: { $ne: false },
      role: { $in: issueWorkers },
    }).select("_id name role department availability currentLocation").lean(),
  ]);

  const updated = [];
  for (let i = 0; i < staff.length; i += 1) {
    const member = staff[i];
    if (onlyMissing && member.currentLocation?.updatedAt) continue;
    const prev = member.currentLocation;
    // 70% chance to patrol nearby on same building/floor, 30% chance to move between floors/wings
    const stayOnSameFloor = prev && Math.random() < 0.7;
    const next = randomLocationFromRooms(
      rooms,
      stayOnSameFloor ? prev.buildingId : null,
      stayOnSameFloor ? prev.floor : null,
    );
    const location = {
      buildingId: next.buildingId,
      floor: next.floor,
      zone: next.zone,
      coordinates: next.coordinates,
      updatedAt: new Date(),
      accuracyMeters: next.accuracyMeters,
      source: "simulated",
    };
    await User.updateOne({ _id: member._id }, { $set: { currentLocation: location } });
    updated.push({
      _id: member._id,
      name: member.name,
      role: member.role,
      department: member.department,
      availability: member.availability || "available",
      currentLocation: location,
    });
  }
  return updated;
}

export function getLiveSimulationStatus() {
  return { running: Boolean(liveSimTimer) };
}

export function startLiveStaffSimulation(io, intervalMs = 6000) {
  if (liveSimTimer) return getLiveSimulationStatus();
  const step = async () => {
    try {
      const updated = await simulateStaffPositions({ onlyMissing: false });
      if (io && updated.length) {
        io.to("operations-map").to("ticket-managers").to("ticket-dispatch").emit("staff:location_changed", {
          staff: updated,
          timestamp: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.error("Live staff simulation tick failed:", err.message);
    }
  };
  liveSimTimer = setInterval(step, intervalMs);
  step();
  return getLiveSimulationStatus();
}

export function stopLiveStaffSimulation() {
  if (liveSimTimer) {
    clearInterval(liveSimTimer);
    liveSimTimer = null;
  }
  return getLiveSimulationStatus();
}
