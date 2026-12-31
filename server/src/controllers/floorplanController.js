import { randomInt } from "node:crypto";
import { validateRoomPayload } from "../utils/validateRoom.js";
import HotelSetting from "../models/HotelSetting.js";
import mongoose from "mongoose";
import FloorPlanLayout from "../models/FloorPlanLayout.js";
import { GuestMap } from "../models/GuestMap.js";
import Stay from "../models/Stay.js";
import User from "../models/User.js";
import { buildingExists, buildingFilter } from "../models/Building.js";
import Room from "../models/Room.js";
import {
  analyzeFloorplanImage,
  generateSampleFloorplanPngs,
} from "../services/floorplanAnalyzer.js";
import { setupGuestRequestCatalog } from "../services/guestRequestRouting.js";
import { simulateStaffPositions } from "../services/indoorPositioningService.js";
import { recordActivity } from "../utils/activityFeed.js";
import { recordAudit } from "../utils/permissions.js";

export async function getSampleFloorplans(_req, res) {
  try {
    const samples = await generateSampleFloorplanPngs();
    return res.json({ samples });
  } catch (error) {
    return res.status(500).json({
      error: error.message || "Could not generate sample floor plans.",
    });
  }
}

export async function analyzeFloorplans(req, res) {
  const files = Array.isArray(req.files) ? req.files : [];
  if (files.length === 0) {
    return res.status(400).json({ error: "Upload at least one floor plan image." });
  }

  let floors, pdfTextByIndex;
  try {
    floors = JSON.parse(req.body?.floors ?? "[]");
    pdfTextByIndex = JSON.parse(req.body?.pdfTextByIndex ?? "[]");
    if(!Array.isArray(floors) || !Array.isArray(pdfTextByIndex)) throw Error();
  } catch {
    return res.status(400).json({error:"Check the page and floor assignments."});
  }
  const numbers=files.map((_,i)=>floors.length ? floors[i] : i+1);
  if(!numbers.every(Number.isSafeInteger) || new Set(numbers).size!==files.length){
    return res.status(400).json({error:"Use a separate whole floor number for every included page."});
  }
  const useCloud = req.body?.useCloud === "true";
  const useAiSemantics = req.body?.useAiSemantics !== "false";
  const autoFurnish = req.body?.autoFurnish !== "false";
  if(useCloud && !(process.env.GEMINI_API_KEY?.trim() && (await HotelSetting.findOne({key:"default"}).lean())?.aiFloorplanEnabled)){
    return res.status(400).json({error:"Cloud labeling is unavailable. Select local analysis."});
  }
  try {
    const results = [];
    for (let i = 0; i < files.length; i += 1) {
      const floorNumber = numbers[i];
      const pdfTextItems = Array.isArray(pdfTextByIndex[i]) ? pdfTextByIndex[i] : [];
      const analyzed = await analyzeFloorplanImage(files[i].buffer, {
        floor: floorNumber,
        useCloud,
        useAiSemantics,
        autoFurnish,
        pdfTextItems,
      });
      results.push(analyzed);
    }
    return res.json({ floors: results });
  } catch (error) {
    return res.status(422).json({
      error: "Could not read this floor plan. Choose a valid JPEG, PNG or rendered PDF page up to 40 megapixels.",
    });
  }
}

// Replica sets commit as a transaction. On standalone MongoDB keep before-images
// and undo only our own writes if a later write fails or conflicts.
async function publish(items, scope, buildingId, moveFixtures, replaceAmenities, author, session) {
  const ids = items.map(item => item?.linkedRoomId || item?._id).filter(Boolean);
  const conflict = () => Object.assign(new Error("A room changed or is linked twice. Reload the layout."), { status: 409 });
  if (ids.some(id => !mongoose.isObjectIdOrHexString(id)) || new Set(ids.map(id => String(id).toLowerCase())).size !== ids.length) throw conflict();
  const rooms = await Room.find({ ...scope, _id: { $in: ids } }).session(session).lean();
  if (rooms.length !== ids.length) throw conflict();
  const byId = new Map(rooms.map(room => [String(room._id), room]));
  const plans = [];
  for (const item of items) {
    const current = byId.get(String(item?.linkedRoomId || item?._id).toLowerCase());
    let fixtures = current?.amenities || item?.amenities || [];
    if (current && replaceAmenities && Array.isArray(item.amenities)) {
      fixtures = item.amenities;
    } else if (current && moveFixtures && Array.isArray(item.amenities)) {
      if (fixtures.length !== item.amenities.length) throw conflict();
      fixtures = fixtures.map((fixture, index) => {
        const next = item.amenities[index];
        if (fixture.type !== next?.type) throw conflict();
        return { ...fixture, x: next.x, y: next.y };
      });
    }
    const allowedRoomTypes = ["standard", "deluxe", "suite", "corridor", "common"];
    const roomType = allowedRoomTypes.includes(item?.roomType) ? item.roomType : undefined;
    const { error, data } = validateRoomPayload({
      ...item, floor: item?.floor ?? 1, wallHeight: item?.wallHeight ?? current?.wallHeight ?? 3,
      amenities: fixtures, status: current?.status ?? item?.status,
    });
    if (error) throw new Error((item?.name || "Room") + " — " + error);
    if (roomType) data.roomType = roomType;
    const record = new Room({ ...current, ...data, buildingId });
    await record.validate();
    plans.push({ current, record, data });
  }

  const savedRooms = [];
  const floorsTouched = [...new Set(plans.map(plan => plan.record.floor))];
  const undo = [];
  try {
    for (const { current, record, data } of plans) {
      if (current) {
        delete data.status;
        if (!moveFixtures && !replaceAmenities) delete data.amenities;
        const saved = await Room.findOneAndUpdate({ _id: current._id, ...scope, updatedAt: current.updatedAt },
          { $set: data }, { new: true, runValidators: true, session });
        if (!saved) throw conflict();
        undo.push(() => Room.collection.replaceOne({ _id: current._id, updatedAt: saved.updatedAt }, current));
        savedRooms.push(saved);
      } else {
        await record.save({ session });
        undo.push(() => Room.collection.deleteOne({ _id: record._id, updatedAt: record.updatedAt }));
        savedRooms.push(record);
      }
    }
    for (const floorNumber of floorsTouched) {
      const previous = await FloorPlanLayout.findOne({ floorNumber }).session(session).lean();
      if (previous && buildingId !== "main") continue;
      const publishedAt = new Date();
      const layout = await FloorPlanLayout.findOneAndUpdate(
        previous ? { _id: previous._id, updatedAt: previous.updatedAt } : { floorNumber },
        { [previous ? "$set" : "$setOnInsert"]: {
          floorNumber, label: "Floor " + floorNumber, published: true, publishedAt,
          publishedBy: author, sourceType: "ai_hybrid",
        } }, { upsert: !previous, new: true, session, runValidators: true });
      if (!layout) throw conflict();
      const guard = { _id: layout._id, publishedAt };
      undo.push(() => previous ? FloorPlanLayout.collection.replaceOne(guard, previous)
        : FloorPlanLayout.collection.deleteOne(guard));
    }
    return { savedRooms, floorsTouched };
  } catch (error) {
    if (!session) {
      for (const restore of undo.reverse()) await restore();
    }
    throw error;
  }
}

export async function commitFloorplanRooms(req, res) {
  const items = Array.isArray(req.body?.rooms) ? req.body.rooms : [];
  if (items.length === 0) {
    return res.status(400).json({ error: "No rooms to save." });
  }

  try {
    const { buildingId = "main", hotelSetup = null } = req.body;
    if (!await buildingExists(buildingId)) return res.status(400).json({ error: "Unknown building." });
    const scope = buildingFilter(buildingId);
    const save = session => publish(
      items,
      scope,
      buildingId,
      req.body.updateAmenityPositions === true,
      req.body.replaceAmenities === true,
      req.user?.name || "Super Admin",
      session,
    );
    const topology = mongoose.connection.client.topology.description.type;
    const { savedRooms, floorsTouched } = topology.startsWith("ReplicaSet") || topology === "Sharded"
      ? await mongoose.connection.transaction(save) : await save(null);

    const setupResult = hotelSetup && typeof hotelSetup === "object"
      ? await generateOwnerHotelData(savedRooms, floorsTouched, hotelSetup)
      : null;

    await recordAudit({
      req,
      actionType: "LAYOUT_PUBLISHED",
      resourceType: "FloorPlanLayout",
      resourceId: floorsTouched.join(","),
      summary: `Published ${savedRooms.length} structures across Floor(s) ${floorsTouched.join(", ")}`,
    });

    const io = req.app.get("io");
    if (io) {
      io.to("management").emit("floorplan:updated", { count: savedRooms.length });
      if (setupResult?.guestMapsUpdated) {
        io.to("operations-map").emit("issue:map_changed");
        io.to("active-guests").emit("guest:map_changed");
      }
      if (setupResult?.stays?.length) {
        io.to("frontdesk").emit("stay:checked_in", { count: setupResult.stays.length });
      }
    }
    recordActivity(io, {
      type: "floorplan_imported",
      message: `Hotel map published (${savedRooms.length} structures saved)`,
    });

    return res.status(201).json({ rooms: savedRooms, setupResult });
  } catch (error) {
    return res.status(error.status || 400).json({
      error: error.message || "Failed to save floor plan layout.",
    });
  }
}

async function generateOwnerHotelData(savedRooms, floorsTouched, hotelSetup) {
  const result = {
    guestMapsUpdated: 0,
    stays: [],
    staffPositioned: 0,
    hotelNameUpdated: false,
  };

  if (typeof hotelSetup.hotelName === "string" && hotelSetup.hotelName.trim()) {
    await HotelSetting.findOneAndUpdate(
      { key: "default" },
      {
        $set: {
          hotelName: hotelSetup.hotelName.trim().slice(0, 80),
          assistedDispatch: true,
          aiAutoAssignEnabled: true,
          aiVoiceEnabled: true,
        },
      },
      { upsert: true },
    );
    result.hotelNameUpdated = true;
  }

  const floorLabels = hotelSetup.floorLabels && typeof hotelSetup.floorLabels === "object"
    ? hotelSetup.floorLabels
    : {};

  for (const floorNumber of floorsTouched) {
    const customLabel = typeof floorLabels[floorNumber] === "string" && floorLabels[floorNumber].trim()
      ? floorLabels[floorNumber].trim().slice(0, 120)
      : `Floor ${floorNumber}`;
    await FloorPlanLayout.updateOne(
      { floorNumber },
      { $set: { label: customLabel, published: true, sourceType: "ai_hybrid" } },
      { upsert: true },
    );
  }

  if (hotelSetup.syncGuestMap) {
    for (const floorNumber of floorsTouched) {
      const floorRooms = await Room.find({
        floor: floorNumber,
        published: { $ne: false },
        archived: { $ne: true },
      })
        .select("points buildingId")
        .lean();
      if (!floorRooms.length) continue;

      const byBuilding = [...new Set(floorRooms.map((r) => String(r.buildingId || "main")))];
      const offsets = new Map(byBuilding.map((bId, idx) => [bId, idx * 28]));
      const polys = floorRooms.map((r) => {
        const ox = offsets.get(String(r.buildingId || "main")) || 0;
        return (r.points || []).map((p) => ({ x: p.x + ox, y: p.y }));
      });
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      for (const poly of polys) {
        for (const p of poly) {
          left = Math.min(left, p.x);
          top = Math.min(top, p.y);
          right = Math.max(right, p.x);
          bottom = Math.max(bottom, p.y);
        }
      }
      const width = Math.max(1, right - left);
      const height = Math.max(1, bottom - top);
      const geometry = polys.slice(0, 500).map((poly) =>
        poly.slice(0, 128).map((p) => ({
          x: Number(Math.max(0, Math.min(1, (p.x - left) / width)).toFixed(4)),
          y: Number(Math.max(0, Math.min(1, (p.y - top) / height)).toFixed(4)),
        })),
      );
      const existingMap = await GuestMap.findOne({ floor: floorNumber });
      const label = typeof floorLabels[floorNumber] === "string" && floorLabels[floorNumber].trim()
        ? floorLabels[floorNumber].trim().slice(0, 120)
        : `Floor ${floorNumber}`;
      const nextContent = {
        label,
        aspectRatio: Number(Math.max(0.2, Math.min(8, width / height)).toFixed(2)),
        geometry,
        places: existingMap?.draft?.places?.length
          ? existingMap.draft.places.map((p) => (p.toObject ? p.toObject() : p))
          : [
              {
                name: `${label} Lounge & Concierge`,
                description: "Central guest elevator landing and floor service desk.",
                location: `Floor ${floorNumber}`,
                hours: "24 hours",
                x: 0.5,
                y: 0.5,
                gallery: [],
                links: [],
              },
            ],
      };
      if (existingMap) {
        existingMap.draft = nextContent;
        existingMap.publicMap = nextContent;
        existingMap.publishedAt = new Date();
        await existingMap.save();
      } else {
        await GuestMap.create({
          floor: floorNumber,
          draft: nextContent,
          publicMap: nextContent,
          publishedAt: new Date(),
        });
      }
      result.guestMapsUpdated += 1;
    }
  }

  if (hotelSetup.generateOperationalData) {
    await setupGuestRequestCatalog();
    await HotelSetting.findOneAndUpdate(
      { key: "default" },
      { $set: { assistedDispatch: true, aiAutoAssignEnabled: true, aiVoiceEnabled: true } },
      { upsert: true },
    );
    const defaultSkillsByDept = {
      maintenance: ["ac", "hvac", "tv", "wardrobe"],
      electrician: ["power", "wiring", "socket", "lighting"],
      plumber: ["plumbing", "leakage", "geyser", "hot_water"],
      it: ["wifi", "router", "network"],
      housekeeping: ["cleaning", "towels", "bedding", "sanitization"],
      frontdesk: ["concierge", "room_service", "guest_relations"],
    };
    for (const [dept, skills] of Object.entries(defaultSkillsByDept)) {
      await User.updateMany(
        { department: dept, role: { $ne: "guest" }, $or: [{ skills: { $exists: false } }, { skills: { $size: 0 } }] },
        { $set: { skills, maxConcurrentTasks: 3 } },
      );
    }

    const sleepingRooms = savedRooms.filter(
      (r) => r.kind === "room" && r.roomType !== "common" && r.status === "ready",
    );
    const maxStays = Math.min(sleepingRooms.length, Number(hotelSetup.starterStaysCount) || 3);
    const sampleNames = [
      "Aarav Sharma",
      "Maya Nair",
      "Rohan Kapoor",
      "Ananya Iyer",
      "Kabir Verma",
      "Neha Kulkarni",
    ];
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    for (let i = 0; i < maxStays; i += 1) {
      const target = sleepingRooms[i];
      if (await Stay.exists({ room: target._id, active: true })) continue;
      let accessCode = "";
      for (let attempt = 0; attempt < 8; attempt += 1) {
        let code = "";
        for (let k = 0; k < 6; k += 1) code += chars[randomInt(chars.length)];
        if (!(await Stay.exists({ accessCode: code, active: true }))) {
          accessCode = code;
          break;
        }
      }
      if (!accessCode) continue;
      await Room.updateOne({ _id: target._id }, { $set: { status: "occupied" } });
      const guestName = sampleNames[i % sampleNames.length];
      await Stay.create({
        guestName,
        room: target._id,
        accessCode,
        active: true,
        checkIn: new Date(),
      });
      result.stays.push({
        roomId: String(target._id),
        roomName: target.name,
        floor: target.floor,
        guestName,
        accessCode,
      });
    }

    const positioned = await simulateStaffPositions({ onlyMissing: false });
    result.staffPositioned = positioned.length;
  }

  return result;
}
