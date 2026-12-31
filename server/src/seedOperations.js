import { once } from "node:events";
import express from "express";
import { demoMenus } from "../../shared/demoMenus.js";
import BuffetMenu from "./models/BuffetMenu.js";
import Issue from "./models/Issue.js";
import IssueCatalog from "./models/IssueCatalog.js";
import Room from "./models/Room.js";
import Stay from "./models/Stay.js";
import User from "./models/User.js";
import authRoutes from "./routes/authRoutes.js";
import diningRoutes from "./routes/diningRoutes.js";
import issueRoutes from "./routes/issueRoutes.js";
import { getHotelDiningContext } from "./utils/hotelTime.js";

const tickets = [
  { room: 201, category: "Room service", issue: "Room service request", team: "frontdesk",
    note: "Could I collect a packed breakfast at reception before my early departure tomorrow?" },
  { room: 201, category: "Cleaning", issue: "towels needed", team: "housekeeping", assign: "housekeeping2",
    note: "Please bring two fresh bath towels and a hand towel." },
  { room: 102, category: "Wi-Fi", issue: "slow", team: "it", worker: "it2", steps: ["accepted"],
    note: "Video calls keep freezing at the writing desk. Please check the signal." },
  { room: 101, category: "Power", issue: "light fused", team: "electrician", worker: "electrician2",
    steps: ["assigned", "on_the_way"], note: "The bedside reading light on the window side needs a new bulb." },
  { room: 102, category: "AC", issue: "not cooling", team: "maintenance", worker: "maintenance2",
    steps: ["assigned", "on_the_way", "in_progress"], note: "The fan runs but the room is still warm after 30 minutes." },
  { room: 103, category: "Water", issue: "low pressure", team: "plumber", assign: "plumber2",
    note: "Housekeeping found weak water pressure at the basin during turnover." },
  { room: 201, category: "Wi-Fi", issue: "wrong password", team: "it", worker: "it3",
    steps: ["assigned", "on_the_way", "in_progress", "resolved"],
    note: "The Wi-Fi password on the welcome card is being rejected.",
    resolution: "We replaced the outdated welcome card and confirmed your device is connected." },
];

// Use the same authenticated routes as the panels, including validation, history,
// guest notifications and audit records, even when the dev server is offline.
export async function seedOperations(password) {
  const app = express();
  app.use(express.json());
  app.use("/auth", authRoutes);
  app.use("/dining", diningRoutes);
  app.use("/issues", issueRoutes);
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  const tokens = new Map();

  async function request(path, method, body, token) {
    const response = await fetch(base + path, {
      method, body: JSON.stringify(body),
      headers: { "Content-Type": "application/json", ...(token && { Authorization: "Bearer " + token }) },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(method + " " + path + " failed: " + data.error);
    return data;
  }

  async function as(login, method, path, body) {
    if (!tokens.has(login)) {
      const session = login === "guest201"
        ? await request("/auth/guest-login", "POST", { accessCode: "201VIP" })
        : await request("/auth/login", "POST", { email: login + "@hotel3d.local", password });
      tokens.set(login, session.token);
    }
    return request(path, method, body, tokens.get(login));
  }

  try {
    const { hotelNow: { date } } = await getHotelDiningContext();
    for (const [service, menu] of Object.entries(demoMenus)) {
      if (await BuffetMenu.exists({ date, service })) continue;
      await as("chef", "PUT", "/dining/menus", { ...menu, date, service, published: true, version: null });
      console.log("Published", date, service);
    }
    for (const ticket of tickets) await seedTicket(ticket, as);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

async function seedTicket(example, as) {
  const { category, issue, team, note, worker, assign, steps = [], resolution } = example;
  const room = await Room.findOne({ name: "Room " + example.room, archived: { $ne: true }, kind: { $ne: "corridor" } });
  if (!room || ["maintenance", "do_not_disturb"].includes(room.status)) return;
  const guest = example.room === 201;
  const stay = await Stay.findOne({ room: room._id, active: true });
  if (guest ? stay?.accessCode !== "201VIP" || stay.guestName !== "Room 201 Guest" : stay) return;
  const entry = await IssueCatalog.findOne({ category, issue, responsibleTeam: team, active: true });
  if (!entry) return;
  // Never reset an assignment or reopen a ticket when refreshing demo menus.
  const submissionKey = "hotel-demo-room201-" + team;
  if (await Issue.exists(guest ? { stay: stay._id, submissionKey } : { room: room._id, note })) return;

  let ticket = await as(guest ? "guest201" : "frontdesk2", "POST", "/issues", {
    catalogEntryId: entry.id, note, autoAssign: false, ...(guest ? { submissionKey } : { roomId: room.id }),
  });
  // Guest responses deliberately omit the staff version.
  if (guest && (assign || worker)) ticket = await Issue.findById(ticket._id);
  if (assign) {
    const member = await User.findOne({ email: assign + "@hotel3d.local", active: true });
    if (member && member.availability === "available") {
      ticket = await as("frontdesk2", "PATCH", "/issues/" + ticket._id, { assignedTo: member.id, version: ticket.__v });
    }
  }
  for (const status of steps) {
    ticket = await as(worker, "PATCH", "/issues/" + ticket._id + "/status", {
      status, expectedStatus: ticket.status, version: ticket.__v,
      ...(status === "resolved" && { guestResolution: resolution }),
    });
  }
  console.log("Created", ticket.ticketCode, room.name, team, ticket.status);
}
