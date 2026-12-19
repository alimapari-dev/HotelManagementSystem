import { validateRoomPayload } from "../utils/validateRoom.js";
import HotelSetting from "../models/HotelSetting.js";
import mongoose from "mongoose";
import FloorPlanLayout from "../models/FloorPlanLayout.js";
import { buildingExists, buildingFilter } from "../models/Building.js";
import Room from "../models/Room.js";
import {
  analyzeFloorplanImage,
  generateSampleFloorplanPngs,
} from "../services/floorplanAnalyzer.js";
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
  const useCloud=req.body?.useCloud==="true";
  if(useCloud && !(process.env.GEMINI_API_KEY?.trim() && (await HotelSetting.findOne({key:"default"}).lean())?.aiFloorplanEnabled)){
    return res.status(400).json({error:"Cloud labeling is unavailable. Select local analysis."});
  }
  try {
    const results = [];
    for (let i = 0; i < files.length; i += 1) {
      const floorNumber = numbers[i];
      const pdfTextItems = Array.isArray(pdfTextByIndex[i]) ? pdfTextByIndex[i] : [];
      const analyzed = await analyzeFloorplanImage(files[i].buffer, {
        floor: floorNumber, useCloud,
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
async function publish(items, scope, buildingId, moveFixtures, author, session) {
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
    if (current && moveFixtures && Array.isArray(item.amenities)) {
      if (fixtures.length !== item.amenities.length) throw conflict();
      fixtures = fixtures.map((fixture, index) => {
        const next = item.amenities[index];
        if (fixture.type !== next?.type) throw conflict();
        return { ...fixture, x: next.x, y: next.y };
      });
    }
    const { error, data } = validateRoomPayload({
      ...item, floor: item?.floor ?? 1, wallHeight: item?.wallHeight ?? current?.wallHeight ?? 3,
      amenities: fixtures, status: current?.status ?? item?.status,
    });
    if (error) throw new Error((item?.name || "Room") + " — " + error);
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
        if (!moveFixtures) delete data.amenities;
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
    const { buildingId = "main" } = req.body;
    if (!await buildingExists(buildingId)) return res.status(400).json({ error: "Unknown building." });
    const scope = buildingFilter(buildingId);
    const save = session => publish(items, scope, buildingId, req.body.updateAmenityPositions === true,
      req.user?.name || "Super Admin", session);
    const topology = mongoose.connection.client.topology.description.type;
    const { savedRooms, floorsTouched } = topology.startsWith("ReplicaSet") || topology === "Sharded"
      ? await mongoose.connection.transaction(save) : await save(null);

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
    }
    recordActivity(io, {
      type: "floorplan_imported",
      message: `Hotel map published (${savedRooms.length} structures saved)`,
    });

    return res.status(201).json({ rooms: savedRooms });
  } catch (error) {
    return res.status(error.status || 400).json({
      error: error.message || "Failed to save floor plan layout.",
    });
  }
}
