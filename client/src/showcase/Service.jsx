import { useState } from "react";
import { ArrowUpRight, BellRing, Check, KeyRound, LockKeyhole, Wifi } from "lucide-react";
import { enter, idOf, request, sampleKey } from "./rehearsal.js";

export function Panel({ open, role, path, children = "Full panel" }) {
  return (
    <button className="sp-link" onClick={() => open(role, path)}>
      {children} <ArrowUpRight size={17} />
    </button>
  );
}

function progress(t) {
  if (!t) return "Waiting for a request";
  if (t.status === "assigned" && t.assignmentAcceptedAt) return "Accepted";
  return {
    open: "Reported",
    assigned: "Assigned",
    accepted: "Accepted",
    on_the_way: "On the way",
    in_progress: "Work underway",
    resolved: "Resolved",
  }[t.status];
}

export function Arrival({ room, stay, role, home, wifi, ticket, run, time, open, go }) {
  const [name, setName] = useState("Anya Patel");
  const [picked, pick] = useState(false);
  const [code, setCode] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const entry = home.catalog.find((t) => t.category === "Wi-Fi" && t.issue === "no signal");
  const activeCode = code ?? stay?.accessCode ?? "";
  const checkIn = () => request("frontdesk", "/stays/checkin", { roomId: room._id, guestName: name.trim() });
  const checkOut = async () => {
    await request("frontdesk", "/stays/" + stay._id + "/checkout", {});
    setLeaving(false);
    setCode(null);
    pick(false);
  };
  const send = () =>
    request("visitor", "/guest/requests", {
      title: "no signal",
      description: "No Wi-Fi signal at the desk.",
      catalogEntryId: entry._id,
      submissionKey: sampleKey("wifi-" + stay._id),
    });
  return (
    <div className="sp-pair sp-reception">
      <div className="sp-stack">
        <div className="sp-kicker">Admin · Front desk</div>
        <h2>
          One stay.
          <br />
          <em>One access code.</em>
        </h2>
        <div className="sp-card sp-stack">
          <div className="sp-line">
            <h3>{room.name}</h3>
            <b className="sp-pill">{room.status.replaceAll("_", " ")}</b>
          </div>
          {stay ? (
            <>
              <div className="sp-line">
                {stay.guestName} <b className="sp-code">{stay.accessCode}</b>
              </div>
              <div className="sp-row">
                <button onClick={() => (leaving ? run(checkOut) : setLeaving(true))}>
                  {leaving ? "Confirm checkout" : "Check out"}
                </button>
                {leaving && <button onClick={() => setLeaving(false)}>Cancel</button>}
              </div>
            </>
          ) : room.status === "ready" ? (
            <>
              <label>
                Guest name
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={64} />
              </label>
              <button className="sp-cta" disabled={!name.trim()} onClick={() => run(checkIn)}>
                <KeyRound />
                Check in
              </button>
            </>
          ) : (
            <button
              onClick={() =>
                run(() => request("admin", "/rooms/" + room._id + "/status", { status: "ready" }, "PATCH"))
              }
            >
              Confirm cleaned &amp; ready
            </button>
          )}
        </div>
        <div className="sp-line">
          <small>
            <LockKeyhole size={15} /> Access ends at checkout
          </small>
          <Panel open={open} role="frontdesk" path="/admin/guests">
            Reception
          </Panel>
        </div>
      </div>
      <div className="sp-phone sp-stack">
        <div className="sp-kicker">Guest · Room 204</div>
        {role !== "visitor" ? (
          <>
            <h3>
              Welcome to
              <br />
              Grand Horizon
            </h3>
            <label>
              Room number
              <input value="204" readOnly />
            </label>
            <label>
              Stay code
              <input
                value={activeCode}
                placeholder="Issued at check-in"
                onChange={(e) => setCode(e.target.value)}
              />
            </label>
            <button
              className="sp-cta"
              disabled={!stay || !activeCode}
              onClick={() => run(() => enter(activeCode))}
            >
              Enter room
            </button>
          </>
        ) : !wifi ? (
          <>
            <h3>What needs attention?</h3>
            <button className="sp-choice" aria-pressed={picked} onClick={() => pick(!picked)}>
              <Wifi /> Wi-Fi {picked && <Check />}
            </button>
            {picked && (
              <>
                <strong>No signal</strong>
                <p>No Wi-Fi signal at the desk.</p>
              </>
            )}
            <button className="sp-cta" disabled={!picked || !entry} onClick={() => run(send)}>
              Submit request
            </button>
          </>
        ) : (
          <>
            <Wifi size={38} />
            <h3>Wi-Fi · No signal</h3>
            <b className="sp-pill">
              {progress(ticket)} · {ticket?.assignedTeam.toUpperCase()}
            </b>
            <div className="sp-line">
              Received <b>{time(wifi.startedAt)}</b>
            </div>
            <div className="sp-line">
              Deadline <b>{time(wifi.slaDueAt)}</b>
            </div>
            <button className="sp-cta" onClick={() => go(4)}>
              Show dispatch
            </button>
          </>
        )}
        {role === "visitor" && (
          <Panel open={open} role={role} path="/guest">
            Guest panel
          </Panel>
        )}
      </div>
    </div>
  );
}

export function Dispatch({
  ticket: t,
  rooms,
  room,
  issues,
  people,
  tech,
  run,
  open,
  time,
  go,
  complaints,
  wifi,
}) {
  const [selected, select] = useState(false);
  const [team, setTeam] = useState("");
  const [read, setRead] = useState(false);
  const [staff, setStaff] = useState("");
  const [message, setMessage] = useState(
    "The signal still drops at my desk. Please check the access point again.",
  );
  if (!t)
    return (
      <div className="sp-stack">
        <h2>
          Start with the <em>guest.</em>
        </h2>
        <button className="sp-cta" onClick={() => go(3)}>
          Check in &amp; report Wi-Fi
        </button>
      </div>
    );
  const pending = (r) => issues.filter((v) => idOf(v.room) === r._id && v.status !== "resolved").length;
  const dispatch = () => request("admin", "/issues/" + t._id, { assignedTo: staff, version: t.__v }, "PATCH");
  const resolved = t.status === "resolved";
  const dispute = complaints.find((c) => idOf(c.issue) === t._id);
  const step =
    t.status === "assigned"
      ? t.assignmentAcceptedAt
        ? ["on_the_way", "On the way"]
        : ["accepted", "Accept"]
      : t.status === "on_the_way"
        ? ["in_progress", "Start work"]
        : ["resolved", "Resolve"];
  const advance = () =>
    request(
      tech,
      "/issues/" + t._id + "/status",
      {
        status: step[0],
        version: t.__v,
        expectedStatus: t.status,
        ...(step[0] === "resolved" && {
          guestResolution: "Reconnected the router and tested the Wi-Fi signal.",
        }),
      },
      "PATCH",
    );
  const complain = () =>
    request("visitor", "/issues/" + t._id + "/complaints", {
      message: message.trim(),
      submissionKey: sampleKey("reply-" + t._id),
    });
  return (
    <div className="sp-pair">
      <div className="sp-stack">
        <div className="sp-line">
          <span className="sp-kicker">Manager · Floor 2</span>
          <Panel open={open} role="admin" path={"/admin/map?roomId=" + room._id}>
            3D map
          </Panel>
        </div>
        <h2>
          {resolved ? "Repair closed." : "Who has"}
          <br />
          <em>{resolved ? "Room occupied." : "accepted the job?"}</em>
        </h2>
        <div className="sp-rooms">
          {rooms
            .filter((r) => r.floor === 2 && (r.buildingId || "main") === "main" && r.name.startsWith("Room "))
            .map((r) => (
              <button
                key={r._id}
                className={pending(r) ? "sp-red" : ""}
                aria-pressed={r === room && selected && !pending(r)}
                onClick={() => (r === room ? select(true) : open("admin", "/admin/map?roomId=" + r._id))}
              >
                <strong>{r.name.slice(5)}</strong>
                <small>
                  {r.status.replaceAll("_", " ")} · {pending(r)} open
                </small>
              </button>
            ))}
        </div>
        {!t.assignedTo && !selected && <p>Select the red room 204 to dispatch IT.</p>}
        {!t.assignedTo && selected && (
          <div className="sp-row">
            <label>
              Team
              <select value={team} onChange={(e) => setTeam(e.target.value)}>
                <option value="">Choose</option>
                <option value="it">IT</option>
              </select>
            </label>
            {team && (
              <>
                <label>
                  Technician · workload
                  <select value={staff} onChange={(e) => setStaff(e.target.value)}>
                    <option value="">Select a technician</option>
                    {people
                      .filter((p) => p.department === team)
                      .map((p) => (
                        <option key={p._id} value={p._id} disabled={p.availability !== "available"}>
                          {p.name} · {p.activeAssignments} open
                        </option>
                      ))}
                  </select>
                </label>
                <button className="sp-cta" disabled={!staff} onClick={() => run(dispatch)}>
                  Assign
                </button>
              </>
            )}
          </div>
        )}
        <div className="sp-line">
          <span>Reception · {progress(t)}</span>
          <b className="sp-pill">Guest · {progress({ ...wifi, assignmentAcceptedAt: wifi.acceptedAt })}</b>
        </div>
        {resolved && (
          <Panel open={open} role="owner" path={"/super-admin/map?roomId=" + room._id + "&history=1"}>
            Owner history &amp; feedback
          </Panel>
        )}
      </div>
      <div className="sp-phone sp-stack">
        <span className="sp-kicker">{resolved ? "Guest · 204" : "Staff · " + (t.assignedToName || "IT")}</span>
        {resolved ? (
          <>
            <h3>{dispute ? "Sent to the owner" : "Still no Wi-Fi?"}</h3>
            {dispute ? (
              <>
                <p>{dispute.message}</p>
                <b className="sp-pill">
                  {dispute.status} · {t.ticketCode}
                </b>
              </>
            ) : (
              <>
                <label>
                  Private message
                  <textarea
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>
                <button className="sp-cta" disabled={!message.trim()} onClick={() => run(complain)}>
                  Contact owner
                </button>
              </>
            )}
          </>
        ) : !t.assignedTo ? (
          <>
            <BellRing size={42} />
            <h3>Waiting for assignment</h3>
            <p>The manager gets a reminder after five minutes without an assignment.</p>
          </>
        ) : (
          <>
            <BellRing size={38} />
            <h3>Room 204</h3>
            <b>Wi-Fi · No signal</b>
            <div className="sp-line">
              Deadline <b>{time(t.slaDueAt)}</b>
            </div>
            {read || t.assignmentAcceptedAt ? (
              <>
                <p>{t.note}</p>
                <button disabled={!tech} className="sp-cta" onClick={() => run(advance)}>
                  {step[1]}
                </button>
              </>
            ) : (
              <button className="sp-cta" onClick={() => setRead(true)}>
                Open alert
              </button>
            )}
            {tech && (
              <Panel open={open} role={tech} path="/admin/staff">
                Task board
              </Panel>
            )}
          </>
        )}
      </div>
    </div>
  );
}
