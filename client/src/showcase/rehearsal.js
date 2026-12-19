import { useEffect, useState, useRef } from "react";
import { serverUrl } from "../utils/api.js";

const session = import.meta.env.VITE_HOTEL_REHEARSAL;
const api = serverUrl + "/api";
const auth = {};
export const idOf = (x) => x?._id || x;
export const sampleKey = (label) => session + "-" + label;
export const clock = (time, offset) => new Date(Date.parse(time) + offset * 60000).toISOString().slice(11, 19);

export async function request(role, path, body, method = body ? "POST" : "GET") {
  if (role && !auth[role]) throw Error("Sign in to the sample room first.");
  const response = await fetch(api + path, {
    method,
    signal: AbortSignal.timeout(12000),
    headers: {
      "Content-Type": "application/json",
      ...(role && { Authorization: "Bearer " + auth[role].token }),
    },
    body: JSON.stringify(body),
  });
  if (response.ok && path.startsWith("/guest/map/media/")) return response.blob();
  const data = await response.json();
  if (!response.ok) throw Error(data.error || "Could not update the sample property.");
  return data;
}

export async function enter(code, number = "204") {
  const result = await request(null, "/auth/guest-login", { roomNumber: number, accessCode: code });
  if (number === "201") auth.sample = result;
  else {
    auth.visitor = result;
    sessionStorage.setItem(sampleKey("guest"), JSON.stringify(result));
  }
}

async function connect() {
  if (
    !session ||
    serverUrl !== "http://127.0.0.1:5460" ||
    location.origin !== "http://127.0.0.1:4460" ||
    (await request(null, "/rehearsal")).session !== session
  )
    throw Error("Run npm run showcase to start a local rehearsal.");
  await Promise.all(
    ["owner", "admin", "frontdesk", "it", "it2", "it3", "chef"].map(async (role) => {
      auth[role] = await request(null, "/auth/login", {
        email: role + "@hotel3d.local",
        password: "password123",
      });
    }),
  );
  await enter("201VIP", "201");
  auth.visitor = JSON.parse(sessionStorage.getItem(sampleKey("guest")) || "null");
}

export function panel(role, path) {
  const child = window.open("about:blank", "_blank");
  if (!child) throw Error("Allow new tabs to open the full panel.");
  child.sessionStorage.removeItem(sampleKey("guest"));
  child.sessionStorage.setItem("hotel3d.auth", JSON.stringify(auth[role]));
  child.opener = null;
  child.location.replace(path);
}

async function snapshot() {
  const [rooms, stays, issues, people, complaints] = await Promise.all([
    request("admin", "/rooms"),
    request("frontdesk", "/stays"),
    request("admin", "/issues"),
    request("admin", "/issues/assignees"),
    request("owner", "/super-admin/complaints"),
  ]);
  const room = rooms.find((r) => r.name === "Room 204" && (r.buildingId || "main") === "main");
  const stay = stays.find((s) => s.active && idOf(s.room) === room?._id);
  if (auth.visitor && (!stay || auth.visitor.user.stayId !== stay._id)) {
    delete auth.visitor;
    sessionStorage.removeItem(sampleKey("guest"));
  }
  const role = auth.visitor ? "visitor" : "sample";
  const [home, menu, kitchen, visitorMap] = await Promise.all([
    request(role, "/guest/my-room"),
    request(role, "/dining/today"),
    request("chef", "/dining/preorders"),
    request(role, "/guest/map"),
  ]);
  const sample = issues.find((t) => t.ticketCode === "TKT-2032");
  const wifi =
    role === "visitor" && home.issues.find((t) => t.category === "Wi-Fi" && t.location.kind === "room");
  const ticket = issues.find((t) => t._id === wifi?._id);
  const tech = ["it", "it2", "it3"].find((key) => auth[key].user.id === idOf(ticket?.assignedTo));
  return {
    rooms,
    room,
    stay,
    stays,
    issues,
    sample,
    people,
    complaints,
    map: visitorMap,
    home,
    menu,
    kitchen,
    role,
    wifi,
    ticket,
    tech,
    time: (value) => clock(value, menu.hotelNow.timezoneOffsetMinutes),
  };
}

export function useRehearsal() {
  const [data, setData] = useState();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [offline, setOffline] = useState(false);
  const lock = useRef(false);
  const refresh = useRef();
  useEffect(() => {
    let current = true;
    let seq = 0;
    async function update() {
      const id = ++seq;
      const next = await snapshot();
      if (current && id === seq) {
        setData(next);
        setOffline(false);
      }
    }
    refresh.current = update;
    let timer;
    connect()
      .then(update)
      .then(() => {
        if (current)
          timer = setInterval(() => {
            if (!lock.current && !document.hidden) update().catch(() => setOffline(true));
          }, 10000);
      })
      .catch((e) => setError(e.message));
    return () => {
      current = false;
      clearInterval(timer);
    };
  }, []);
  async function run(action) {
    if (lock.current) return;
    lock.current = true;
    setError("");
    setBusy(true);
    try {
      await action();
    } catch (e) {
      setError(e.message);
    } finally {
      try {
        await refresh.current();
      } catch (e) {
        setError(e.message);
      }
      lock.current = false;
      setBusy(false);
    }
  }
  function open(role, path) {
    try {
      panel(role, path);
    } catch (e) {
      setError(e.message);
    }
  }
  return {
    data,
    run,
    open,
    error: error || (offline ? "Waiting to reconnect to the sample hotel…" : ""),
    busy,
    clear: () => {
      setError("");
      setOffline(false);
    },
  };
}
