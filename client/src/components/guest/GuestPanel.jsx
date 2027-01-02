import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Box,
  ChevronRight,
  KeyRound,
  LogOut,
  Menu,
  Mic,
  PanelsTopLeft,
  RefreshCw,
  X,
} from "lucide-react";
import { useAuth } from "../../utils/auth.jsx";
import { useStay } from "./stay.js";
import { hotelPalette, ThemeToggle, useHotelTheme } from "../HotelTheme.jsx";
import HotelBrand from "../HotelBrand.jsx";
import Sky from "./arrival/Sky.jsx";
import { DOOR, chapters, SKY_END } from "./arrival/path.js";
import { useJourney } from "./arrival/motion.js";
import DoorLogin from "./arrival/DoorLogin.jsx";
import RoomPlan from "./arrival/RoomPlan.jsx";
import { preparePlan } from "./arrival/plan.js";
import "./app.css";
import "./arrival/sky.css";
import "./arrival/journey.css";

const Scene = lazy(() => import("./arrival/Scene.jsx"));
const IssueForm = lazy(() => import("./Requests.jsx").then((m) => ({ default: m.IssueForm })));
const Tickets = lazy(() => import("./Requests.jsx").then((m) => ({ default: m.Tickets })));
const Explore = lazy(() => import("./Explore.jsx"));
const Notifications = lazy(() => import("./Notifications.jsx"));
const Dining = lazy(() => import("./Dining.jsx").then((m) => ({ default: m.Dining })));
const Orders = lazy(() => import("./Dining.jsx").then((m) => ({ default: m.Orders })));
const services = {
  room: "My room",
  "report-issue": "Report an issue",
  tickets: "Requests",
  dining: "Dining",
  orders: "My orders",
  explore: "Hotel map",
  notifications: "Notifications",
  account: "My stay",
};
const aliases = { stay: "account", dashboard: "room", concierge: "room" };
const roomLabel = (name) => name?.replace(/^room\s+/i, "");

// This subtree alone opens a stay socket. Keep the public camera mounted across login.
function StayFeed({ publish, session }) {
  const data = useStay();
  const { home, food, inbox, offline, errors, isReconnecting, mapRevision } = data;
  useEffect(() => {
    publish({ ...data, session });
  }, [session, publish, home, food, inbox, offline, errors, isReconnecting, mapRevision]);
  return null;
}
function Service({ page, data, initial }) {
  const { home } = data;
  switch (page) {
    case "report-issue":
      return <IssueForm {...data} initial={initial || {}} />;
    case "tickets":
      return <Tickets {...data} />;
    case "dining":
      return <Dining {...data} />;
    case "orders":
      return <Orders {...data} />;
    case "explore":
      return <Explore mapRevision={data.mapRevision} />;
    case "notifications":
      return <Notifications {...data} />;
    case "account":
      return (
        <section className="lr-record">
          <h2>My stay</h2>
          <p>{home.guestName}</p>
          <p>
            {home.room.name} · Floor {home.room.floor}
          </p>
          <p>Checked in {new Date(home.checkIn).toLocaleDateString()}</p>
        </section>
      );
  }
}

function Arrival({ page }) {
  const theme = useHotelTheme();
  const { isGuestStay, user, token, logout } = useAuth();
  const navigate = useNavigate(),
    location = useLocation();
  function signOut() {
    logout();
    navigate("/login", { replace: true, state: { guestSignIn: true } });
  }
  const [feed, publish] = useState(null);
  const data = isGuestStay && feed?.session === token ? feed : null;
  const home = data?.home,
    room = home?.room;
  // Refreshing requests should not rebuild the 3D scene. Use the same
  // placements for the room, its accessible plan and the layout caption.
  const signature = room && JSON.stringify([room.points, room.walls, room.amenities, room.wallHeight, room.roomType, room.arrival]);
  const plan = useMemo(() => room?.points?.length >= 3 ? preparePlan(room) : null, [signature]);
  const [menu, setMenu] = useState(false);
  const [pins, setPins] = useState(true);
  const [flat, setFlat] = useState(false);
  const [space, setSpace] = useState("suite");
  const [ready, setReady] = useState(false);
  const [suiteReady, setSuiteReady] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [freshArrival, setFreshArrival] = useState(() => location.state?.startArrival === true);
  const [unlockedEntry, setUnlockedEntry] = useState(false);
  const restored = useRef(isGuestStay && !freshArrival);
  useEffect(() => {
    if (location.state?.startArrival) {
      navigate(location.pathname + location.search, { replace: true, state: null });
    }
  }, [location.key, location.pathname, location.search, location.state, navigate]);
  const [hint] = useState(() => {
    const n = new URLSearchParams(location.search).get("room");
    return /^\d{1,6}$/.test(n) ? n : import.meta.env.VITE_ARRIVAL_DEMO === "true" ? "201" : "";
  });
  const number = roomLabel(room?.name || user?.roomName) || hint;
  const { surface, skyLayer, railProgress, guideProgress, distance, state, controls, ui } = useJourney(
    !!room,
    restored.current,
    ready || fallback,
    freshArrival,
  );
  const go = (p, d) => {
    setMenu(false);
    controls.current.go(p, d);
  };
  const serviceOpen = room && !!page && page !== "room";
  const floorPlan = ui.inRoom && !!plan && (flat || fallback);
  const view = plan?.ensuite && ui.chapter >= 6 && space !== "suite" ? plan[space] : plan;
  const inBath = view?.key === "washroom";
  useEffect(() => { setSpace("suite"); }, [plan]);
  useEffect(() => { if (ui.chapter < 6) setSpace("suite"); }, [ui.chapter]);
  function switchSpace(next) {
    const motion = state.current;
    motion.orbit = motion.orbitGoal = motion.tilt = motion.tiltGoal = 0;
    motion.look = 0;
    setSpace(next);
    if (next === "suite" && !ui.inRoom) go(1);
    motion.invalidate?.();
  }
  useEffect(() => {
    if (fallback && plan) controls.current.go(1, 0);
  }, [fallback, plan, controls]);
  function chooseView(usePlan) {
    setFlat(usePlan);
    if (!ui.inRoom) go(1, usePlan ? 0 : undefined);
  }
  useEffect(() => {
    if (!unlockedEntry || !room) return;
    setUnlockedEntry(false);
    controls.current.go(1, controls.current.reduced ? 0 : 1.15);
  }, [unlockedEntry, room, controls]);
  const door = ui.atDoor && !room;
  const showServices = room && (ui.inRoom || serviceOpen);
  const rail = !ui.showSky || menu || serviceOpen;
  const busy = isGuestStay && !room;
  const directWait = !ui.showSky && !door && !fallback && !floorPlan && (busy || !ready || (ui.inRoom && !!plan && !suiteReady));
  const report = useCallback((amenity, fixture) => navigate("/guest/report-issue", {
    state: { amenity, ...(fixture && { category: "Water · " + fixture }) },
  }), [navigate]);
  const handleFallback = useCallback(() => setFallback(true), []);
  const handleSuiteReady = useCallback(() => setSuiteReady(true), []);
  const dialog = useRef(null);
  useEffect(() => {
    if (!isGuestStay) {
      restored.current = false;
      setFreshArrival(false);
      setUnlockedEntry(false);
      setSuiteReady(false);
      publish(null);
    }
  }, [isGuestStay]);
  useEffect(() => {
    if (serviceOpen) {
      dialog.current?.showModal();
      dialog.current?.scrollTo(0, 0);
    } else dialog.current?.close();
    setMenu(false);
  }, [serviceOpen, page]);
  useEffect(() => {
    function esc(e) {
      if (e.key === "Escape") setMenu(false);
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const chapter = chapters[ui.chapter];
  return (
    <div className="mh-scroll" style={{ height: "calc(100% + " + distance + "px)" }}>
      <div
        ref={surface} data-theme={theme} data-admin-theme={hotelPalette(theme)}
        className={
          "mh hotel-ui" +
          (ui.inRoom ? " mh-inside" : "") +
          (menu ? " mh-menu-open" : "") +
          (door ? " mh-door" : "")
        }
      >
        {isGuestStay && token && <StayFeed key={token} publish={publish} session={token} />}
        <div className="mh-stage">
          {!fallback && (
            <Suspense fallback={null}>
              <Scene
                motion={state.current}
                plan={plan}
                view={view}
                number={number}
                active={ui.inRoom && !floorPlan}
                canLook={!floorPlan && !ui.showSky && !door && !busy && !ui.unlocked && !serviceOpen && !menu}
                pins={pins}
                report={report}
                onReady={setReady}
                onSuiteReady={handleSuiteReady}
                onFallback={handleFallback}
              />
            </Suspense>
          )}
          <div className={"mh-stage-veil" + (directWait ? "" : " is-clear")} aria-hidden={!directWait || undefined}>
            {directWait && !data?.errors?.home && (
              <div className="mh-loading-pill" role="status">
                {busy ? (restored.current ? "Opening your room…" : "Verifying your stay…") : "Preparing the 3D view…"}
              </div>
            )}
          </div>
          {floorPlan ? (
            <RoomPlan plan={view} report={report} pins={pins} />
          ) : (
            fallback && (
              <div className="mh-fallback">
                <HotelBrand />
                <h2>{room ? room.name : chapter[1]}</h2>
                <p>3D view unavailable on this device.</p>
                {!room && !door && (
                  <button onClick={() => go(DOOR, 0)}>Continue to door</button>
                )}
              </div>
            )
          )}
          {plan && (ui.inRoom || ui.chapter >= 6) && (
            <div className="mh-projection" role="group" aria-label="Room view">
              <button aria-pressed={floorPlan} onClick={() => chooseView(true)} title="Show floor plan">
                <PanelsTopLeft size={16} aria-hidden />2D
              </button>
              <button aria-pressed={!floorPlan} disabled={fallback} onClick={() => chooseView(false)}
                title={fallback ? "3D unavailable on this device" : "Explore in 3D"}>
                <Box size={16} aria-hidden />3D
              </button>
            </div>
          )}
          {plan?.ensuite && ui.chapter >= 6 && (
            <div className="mh-projection mh-spaces" role="group" aria-label="Explore a space">
              {[["suite", "Full suite"], ["bedroom", "Bedroom"], ["ensuite", "Washroom"]].map(([id, label]) => (
                <button key={id} onClick={() => switchSpace(id)}
                  aria-pressed={id === (!ui.inRoom && !inBath ? "bedroom" : space)}>{label}</button>
              ))}
            </div>
          )}
          {ui.inRoom && room && (
            <div className="mh-room-title">
              <div className="mh-small">
                {room.name} · Floor {room.floor}
              </div>
              <h2>{inBath ? "Washroom" : view === plan?.bedroom ? "Bedroom" :
                room.arrival?.title || (plan?.roomType?.toLowerCase() === "suite" ? "Your suite" : "Your room")}</h2>
              <span>
                {plan?.key ? "Illustrative layout" : "Your stay"}
                {floorPlan ? " · Floor plan" : " · Drag to rotate"}
              </span>
              <div className="mh-views">
                {!fallback && <button onClick={() => { setFlat(false); go(0.901); }}>Step inside</button>}
                <button aria-pressed={pins} onClick={() => setPins(!pins)}>
                  {pins ? "Hide" : "Show"} markers
                </button>
              </div>
            </div>
          )}
          {ui.inRoom && room && (
            <div className="mh-help">
              {import.meta.env.VITE_ENABLE_VOICE_DISPATCH !== "false" && (
                <Link
                  className="mh-voice"
                  aria-label="Report a request by voice"
                  to="/guest/report-issue"
                  state={{ voice: true, ...(inBath ? { amenity: "washroom unit" } : {}) }}
                >
                  <Mic size={17} aria-hidden="true" /> Speak
                </Link>
              )}
              <select
                aria-label="Report an amenity issue"
                value=""
                onChange={(e) => e.target.value && (inBath ? report("washroom unit", e.target.value) : report(e.target.value))}
              >
                <option value="" disabled>
                  {inBath ? "Washroom fixtures" : "Room amenities"}
                </option>
                {(view?.items || room.amenities || []).map((a, i) => (
                  <option key={i} value={a.fixture || a.type}>
                    {a.fixture || a.type} · {a.status?.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
              <Link to="/guest/report-issue" state={inBath ? { amenity: "washroom unit" } : undefined}>
                Report an issue <ArrowRight size={17} />
              </Link>
            </div>
          )}
          {door && !busy && (
            <DoorLogin
              number={hint}
              onUnlocked={() => {
                restored.current = true;
                setUnlockedEntry(true);
              }}
            />
          )}
          {busy && data?.errors?.home && (
            <div className="mh-busy" role="status">
              {data.errors.home}
              <button onClick={data.sync}>Retry</button>
              <button onClick={signOut}>Sign out</button>
            </div>
          )}
          {room && (data.offline || data.errors.home || data.errors.food || data.isReconnecting) && (
            <div className="mh-network" role="status">
              {data.offline ? "Offline" : data.errors.home || data.errors.food || "Reconnecting…"}{" "}
              <button onClick={data.sync}>Retry</button>
            </div>
          )}
          {!ui.showSky && !ui.inRoom && !door && !busy && !fallback && (
            <div className={"mh-guide" + (ui.unlocked ? " mh-unlocked" : "")}>
              <span className="mh-location">{ui.unlocked ? "Room " + number + " unlocked" : inBath ? "Washroom" : chapter[1]}</span>
              {room && ui.chapter >= 6 && <Link to="/guest/report-issue" state={inBath ? { amenity: "washroom unit" } : undefined}>Report an issue</Link>}
              {!ui.unlocked && <span className="mh-look-hint">Drag to look around</span>}
              <button
                aria-label="Next view"
                onClick={() => go(chapters[Math.min(chapters.length - 1, ui.chapter + 1)][0])}
              >
                <ArrowDown size={17} strokeWidth={1.5} />
                {ui.unlocked ? "Scroll to open" : ui.chapter >= 6 ? "Scroll to reveal your room" : "Scroll to walk"}
              </button>
              <div className="mh-meter" aria-hidden="true">
                <span ref={guideProgress} style={{ transform: "scaleX(" + state.current.p + ")" }} />
              </div>
            </div>
          )}
        </div>
        {!ui.showSky && (
          <button
            className="mh-toggle"
            aria-label="Guest menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        )}
        {menu && <button className="mh-dismiss" aria-label="Close menu" onClick={() => setMenu(false)} />}
        <aside className="mh-rail" inert={!rail || undefined}>
          <span className="mh-rail-progress" ref={railProgress} aria-hidden="true" />
          <div className="mh-brand">
            <HotelBrand />
            <span>Mumbai</span>
          </div>
          <nav aria-label={showServices ? "Guest services" : "Journey"}>
            <div className="mh-small">{showServices ? room.name : "The journey"}</div>
            {showServices
              ? Object.entries(services).map(([key, label]) => (
                  <Link
                    key={key}
                    to={"/guest/" + key}
                    onClick={() => setMenu(false)}
                    aria-current={(page || "room") === key ? "page" : undefined}
                  >
                    {label}
                    {key === "notifications" && data.inbox?.unreadCount > 0 ? (
                      <Bell size={15} />
                    ) : (
                      <ChevronRight size={14} />
                    )}
                  </Link>
                ))
              : chapters.slice(0, room ? chapters.length : 6).map(([t, name], i) => (
                  <button
                    key={name}
                    onClick={() => go(t)}
                    aria-current={i === ui.chapter ? "step" : undefined}
                  >
                    <em>0{i + 1}</em>
                    {name}
                  </button>
                ))}
          </nav>
          <div className="mh-bottom">
            <ThemeToggle showLabel />
            {showServices ? (
              <>
                <button
                  onClick={() => {
                    navigate("/guest/room");
                    go(0);
                  }}
                >
                  <RefreshCw /> Replay arrival
                </button>
                <button onClick={signOut}>
                  <LogOut /> Sign out
                </button>
              </>
            ) : (
              <button
                onClick={() => go(door ? 0 : room ? 1 : DOOR, door ? undefined : 0.85)}
              >
                <KeyRound />
                {door ? "Start again" : room ? "My room" : "Go to door"}
              </button>
            )}
          </div>
        </aside>
        {ui.showSky && (
          <Sky
            layer={skyLayer}
            progress={state.current.p}
            poster={!ready || fallback}
            hidden={ui.skyPassed}
            number={number}
            onDoor={() => go(room ? 1 : DOOR, 0.85)}
            onScroll={() => go(SKY_END, 5.6)}
          />
        )}
        {serviceOpen && (
          <dialog
            ref={dialog}
            className="ga mh-drawer"
            aria-label={services[page]}
            onCancel={() => navigate("/guest/room")}
            onClick={(e) => {
              if (e.target === dialog.current) navigate("/guest/room");
            }}
          >
            <div>
              <button
                className="ga-iconbtn mh-close"
                aria-label="Close panel"
                onClick={() => navigate("/guest/room")}
              >
                <X />
              </button>
              <div className="ga-main">
                <Suspense fallback={<p role="status">Loading…</p>}>
                  <Service key={location.key} page={page} data={data} initial={location.state} />
                </Suspense>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </div>
  );
}
export default function GuestPanel() {
  const slug = useLocation().pathname.split("/")[2] || "";
  useEffect(() => {
    const title = document.title;
    document.title = "InnSight · Arrival";
    const check = (e) => {
      if (!e.key || e.key === "hotel3d.auth") window.location.reload();
    };
    window.addEventListener("storage", check);
    return () => {
      document.title = title;
      window.removeEventListener("storage", check);
    };
  }, []);
  if (Object.hasOwn(aliases, slug)) return <Navigate to={"/guest/" + aliases[slug]} replace />;
  if (slug && !Object.hasOwn(services, slug)) return <Navigate to="/guest" replace />;
  return <Arrival page={slug} />;
}
