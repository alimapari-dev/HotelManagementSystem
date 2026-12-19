import { useEffect, useState } from "react";
import { BellRing, BriefcaseBusiness, ChefHat, Crown, Mic, Smartphone, Snowflake, Wrench } from "lucide-react";
import { ServiceRecord } from "../components/OwnerRoomHistory.jsx";
import { idOf, request, sampleKey } from "./rehearsal.js";
import { suggestedRequest } from "../../../shared/guestRequestClassifier.js";
import Dictation from "../components/guest/Dictation.jsx";
import { Panel } from "./Service.jsx";

export function Timeline({ sample, closing, names }) {
  const [shown, reveal] = useState(closing);
  const total = sample.elapsedMs / 60000,
    delay = sample.firstAssignmentMs / 60000;
  const work = sample.workMs / 60000,
    target = sample.slaTargetMinutes,
    lost = total - work;
  const pct = (n) => (n / total) * 100 + "%";
  return (
    <div className="sp-stack sp-timeline">
      <div className="sp-kicker">
        {closing ? names[0] || "Pilot invitation" : "Room 201 · Wi-Fi · Sample incident"}
      </div>
      <h2>
        {closing ? (
          <>
            One floor. <em>Thirty days.</em>
          </>
        ) : (
          <>
            A {total}-minute wait.
            <br />A <em>{work}-minute repair.</em>
          </>
        )}
      </h2>
      {shown ? (
        <>
          <div className="sp-chart">
            <div style={{ width: pct(delay) }}>{delay} min</div>
            <div style={{ width: pct(lost - delay) }}></div>
            <div style={{ width: pct(work) }}>{work} min</div>
            <span style={{ left: pct(target) }}>Target · {target} min</span>
            {closing && <span style={{ left: pct(5) }}>Alert · 5 min</span>}
          </div>
          <div className="sp-line sp-legend">
            <strong>Waiting for assignment</strong>
            <strong>{lost - delay} min to accept</strong>
            <strong>Repair</strong>
          </div>
          <div className="sp-line">
            <h3>{closing ? "Find the delay by minute five." : lost + " minutes before work began."}</h3>
            <b className="sp-pill sp-warn">{total - target} min late</b>
          </div>
          {closing && <p>We’re seeking one hotel for a pilot. Thank you. Questions?</p>}
        </>
      ) : (
        <button className="sp-cta" onClick={() => reveal(true)}>
          Reveal the timeline
        </button>
      )}
    </div>
  );
}

export function Roles({ role, open, go }) {
  const list = [
    [Smartphone, "User", "Report a fault and follow the repair.", role, "/guest/room", 3],
    [Wrench, "Staff", "Accept a job and log the repair.", "it", "/admin/staff", 4],
    [ChefHat, "Chef", "Publish menus and set ready times.", "chef", "/admin/dining", 6],
    [BriefcaseBusiness, "Admin", "Check in guests and assign staff.", "admin", "/admin/map", 3],
    [Crown, "Super Admin", "Set deadlines and edit the hotel.", "owner", "/super-admin/map", 5],
  ];
  const [active, set] = useState(0);
  const [, , description, key, path, step] = list[active];
  return (
    <div className="sp-stack">
      <div className="sp-kicker">Access by role</div>
      <h2>
        One request. <em>Five panels.</em>
      </h2>
      <div className="sp-roles">
        {list.map(([Icon, name], i) => (
          <button key={name} aria-pressed={i === active} onClick={() => set(i)}>
            <Icon />
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      <div className="sp-line">
        <h3>{description}</h3>
        <div className="sp-row">
          <Panel open={open} role={key} path={path} />
          <button className="sp-cta" onClick={() => go(step)}>
            Show workflow
          </button>
        </div>
      </div>
    </div>
  );
}

export function Owner({ sample, issues, complaints, open, rooms, time, menu }) {
  const [year, month] = menu.hotelNow.date.split("-").map(Number);
  const previous = new Date(Date.UTC(year, month - 2, 1)).toISOString().slice(0, 7);
  const [selected, select] = useState("");
  const [focus, setFocus] = useState("");
  const room = rooms.find((r) => r._id === selected);
  const list = issues
    .filter((t) => idOf(t.room) === selected)
    .sort((a, b) => Number(b._id === sample._id) - Number(a._id === sample._id));
  const ticket = list.find((t) => t._id === focus) || list[0];
  return (
    <div className="sp-stack">
      <div className="sp-line">
        <span className="sp-kicker">Owner · Floor 2</span>
        {room && <button onClick={() => select("")}>Comparison</button>}
      </div>
      {!room ? (
        <>
          <h2>
            Explain a <em>disputed repair.</em>
          </h2>
          <div className="sp-even sp-pair">
            <div className="sp-card sp-stack">
              <h3>Comparison tasks</h3>
              {[
                ["Hotelogix", "Reservations & billing"],
                ["hotelkit", "Complaint timing"],
                ["Roomward", "Maintenance map"],
              ].map(([product, task]) => (
                <div key={product} className="sp-line">
                  <b>{product}</b>
                  <p>{task}</p>
                </div>
              ))}
              <small>Examples in the pitch. Compare time and calls on the same case during the pilot.</small>
            </div>
            <div className="sp-stack sp-card">
              <h3>On the owner’s map</h3>
              <p>Select room 201 to review the wait, staff and private dispute together.</p>
              <div className="sp-rooms">
                {rooms
                  .filter(
                    (r) => r.floor === 2 && (r.buildingId || "main") === "main" && r.name.startsWith("Room "),
                  )
                  .map((r) => (
                    <button
                      key={r._id}
                      onClick={() => {
                        select(r._id);
                        setFocus("");
                      }}
                      aria-pressed={r._id === idOf(sample.room)}
                    >
                      {r.name}
                    </button>
                  ))}
              </div>
              <Panel
                open={open}
                role="owner"
                path={"/super-admin/tickets?location=East+Wing&team=plumber&missed=true&month=" + previous}
              >
                East Wing · missed plumbing last month
              </Panel>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="sp-line">
            <h3>{room.name}</h3>
            {ticket && (
              <select aria-label="Service record" value={ticket._id} onChange={(e) => setFocus(e.target.value)}>
                {list.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.ticketCode} · {t.issue}
                  </option>
                ))}
              </select>
            )}
            <Panel
              open={open}
              role="owner"
              path={"/super-admin/map?roomId=" + selected + "&history=1&focus=" + (ticket?._id || "")}
            >
              Open 3D history
            </Panel>
          </div>
          {ticket ? (
            <ServiceRecord time={time} ticket={ticket} complaints={complaints} />
          ) : (
            <p>No service reports for this room.</p>
          )}
        </>
      )}
    </div>
  );
}

const number = (v) => Number(v.toFixed(2)).toLocaleString("en-IN");
export function Pilot({ issues, stays }) {
  const [saved] = useState(() => JSON.parse(sessionStorage.getItem(sampleKey("pilot")) || "{}"));
  const [values, set] = useState(saved.values || { calls: 10, minutes: 3, admin: 0, rooms: 50, price: 3000 });
  const [metrics, show] = useState(false);
  const [baseline, change] = useState(
    saved.baseline || {
      "Minutes to assignBaseline": "12",
      "Minutes to assignTest": "5",
      "Repeat callsBaseline": "34",
      "Repeat callsTest": "18",
      "Open at checkoutBaseline": "7",
      "Open at checkoutTest": "2",
      "Extra admin hoursBaseline": "0",
      "Extra admin hoursTest": "2",
    },
  );
  useEffect(() => {
    sessionStorage.setItem(sampleKey("pilot"), JSON.stringify({ values, baseline }));
  }, [values, baseline]);
  const { calls, minutes, admin, rooms, price } = values;
  const hours = (calls * minutes) / 2,
    net = hours - admin;
  const known = issues.filter((t) => t.firstAssignmentMs != null);
  const closed = stays.filter((s) => s.checkOut);
  const unresolved = issues.filter((t) =>
    closed.some(
      (s) =>
        idOf(t.stay) === s._id &&
        Date.parse(t.startedAt) <= Date.parse(s.checkOut) &&
        (!t.resolvedAt || Date.parse(t.resolvedAt) > Date.parse(s.checkOut)),
    ),
  );
  return (
    <div className="sp-stack">
      <div className="sp-line">
        <span className="sp-kicker">Pilot proposal · One floor · 30 days</span>
        <button onClick={() => show(!metrics)}>{metrics ? "Pricing example" : "Pilot measures"}</button>
      </div>
      <h2>
        Would it <em>save staff time?</em>
      </h2>
      {metrics ? (
        <div className="sp-stack sp-card">
          <strong>Illustrative week · Baseline → comparable shifts using the app</strong>
          <div className="sp-pair sp-even">
            {["Minutes to assign", "Repeat calls", "Open at checkout", "Extra admin hours"].map((name, i) => (
              <div key={name} className="sp-row">
                <span>{name}</span>
                {["Baseline", "Test"].map((label) => (
                  <input
                    key={label}
                    aria-label={name + " " + label}
                    placeholder={label}
                    type="number"
                    min="0"
                    value={baseline[name + label] ?? ""}
                    onChange={(e) => change({ ...baseline, [name + label]: e.target.value })}
                  />
                ))}
                {baseline[name + "Baseline"] && baseline[name + "Test"] && (
                  <b>Δ {number(baseline[name + "Test"] - baseline[name + "Baseline"])}</b>
                )}
              </div>
            ))}
          </div>
          <small>
            Sample hotel ·{" "}
            {known.length
              ? number(known.reduce((n, t) => n + t.firstAssignmentMs, 0) / known.length / 60000) +
                " min average to assign"
              : "No assignments"}
            {" · "}
            {closed.length ? unresolved.length + " open at checkout" : "No checkouts yet"}
          </small>
          <p>Track setup hours and monthly support per property. Expand after testing the savings.</p>
        </div>
      ) : (
        <div className="sp-pair sp-even">
          <div className="sp-card sp-stack">
            <h3>Proposed full-property price</h3>
            <div className="sp-sum">
              ₹{number(+price)} <small>/ month</small>
            </div>
            <p>
              {rooms > 0
                ? "₹" + number(price / rooms / 30) + " per available room per day"
                : "Enter the room count"}
            </p>
            <div className="sp-row">
              {Object.entries({
                rooms: "Rooms",
                price: "Fee · ₹",
                calls: "Calls saved/day",
                minutes: "Min per call",
                admin: "Admin h/month",
              }).map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    type="number"
                    min="0"
                    max="1000000"
                    value={values[key]}
                    onChange={(e) =>
                      set({
                        ...values,
                        [key]: e.target.value === "" ? "" : Math.min(1000000, Math.max(0, +e.target.value)),
                      })
                    }
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="sp-stack sp-card sp-photo">
            <div className="sp-sum">
              <em>{number(net)} h</em> net
            </div>
            <strong>
              {number(hours)} h recovered − {admin || 0} h extra admin
            </strong>
            <h3>{net > 0 ? "₹" + number(price / net) + " per hour saved" : "No net time saved"}</h3>
            <small>Illustrative assumptions. Verify with real shifts.</small>
          </div>
        </div>
      )}
    </div>
  );
}

export function Roadmap({ role, home, issues, run, go }) {
  const [voice, choose] = useState(false);
  const [words, edit] = useState("The air conditioner is leaking.");
  const [count, set] = useState(3000);
  const receiptKey = sampleKey("dispatch-" + home.stay._id);
  const match = issues.find((t) => t._id === sessionStorage.getItem(receiptKey));
  const title = voice ? words.trim().slice(0, 120) : "AC leak";
  const description = voice ? words.trim() : "Air conditioner leaking";
  const choice = suggestedRequest(home.catalog, title, description);
  async function send() {
    const settings = await request("owner", "/super-admin/settings");
    if (!settings.assistedDispatch)
      await request("owner", "/super-admin/settings", { assistedDispatch: true }, "PUT");
    try {
      const result = await request(role, "/guest/requests", {
        title,
        description,
        submissionKey: receiptKey,
        ...(!voice && {
          amenity: "AC",
          catalogEntryId: home.catalog.find((t) => t.category === "AC" && t.issue === "water leaking")?._id,
        }),
      });
      sessionStorage.setItem(receiptKey, result._id);
    } finally {
      if (!settings.assistedDispatch)
        await request("owner", "/super-admin/settings", { assistedDispatch: false }, "PUT");
    }
  }
  return (
    <div className="sp-stack">
      <div className="sp-kicker">Roadmap · Voice &amp; AI classification</div>
      <h2>
        Two ways to <em>report a leak.</em>
      </h2>
      <div className="sp-pair sp-even">
        <div className="sp-card sp-stack">
          {!match ? (
            <>
              <div className="sp-row">
                <button aria-pressed={!voice} onClick={() => choose(false)}>
                  <Snowflake />
                  Tap AC
                </button>
                <button aria-pressed={voice} onClick={() => choose(true)}>
                  <Mic />
                  Voice preview
                </button>
              </div>
              {voice ? (
                <>
                  <label>
                    Editable transcript
                    <input maxLength={150} value={words} onChange={(e) => edit(e.target.value)} />
                  </label>
                  <div className="sp-row">
                    <button onClick={() => edit("The air conditioner is leaking.")}>AC leak</button>
                    <button onClick={() => edit("My cooling unit is dripping water.")}>Rephrase</button>
                    <button onClick={() => edit("Wi-Fi and the TV are both broken.")}>Two problems</button>
                    <Dictation onText={(text) => edit(text.slice(0, 150))} />
                  </div>
                  <strong role="status">
                    {choice
                      ? "Local match · " + choice.category + " · " + choice.issue
                      : "Manager review · no automatic assignment"}
                  </strong>
                </>
              ) : (
                <h3>AC · Water leaking</h3>
              )}
              <button className="sp-cta" disabled={voice && !words.trim()} onClick={() => run(send)}>
                Confirm &amp; test dispatch
              </button>
            </>
          ) : (
            <>
              <BellRing />
              <h3>{match.assignedToName || "Manager review"}</h3>
              <p>
                {match.assignedTeam} · {match.status}
              </p>
              <button className="sp-cta" onClick={() => go(11)}>
                Return to the timeline
              </button>
            </>
          )}
          <small>
            Local text matching · Only available staff on the right team. Managers handle unclear reports and
            unaccepted offers.
          </small>
        </div>
        <div className="sp-card sp-stack">
          <h3>Transcription example</h3>
          <label>
            Requests per month
            <input
              type="number"
              value={count}
              min="0"
              onChange={(e) => set(Math.min(10000000, Math.max(0, +e.target.value)))}
            />
          </label>
          <strong>20 seconds each · {number(count / 3)} minutes</strong>
          <div className="sp-sum">
            <em>${((count / 3) * 0.0045).toFixed(2)}</em>
          </div>
          <small>Assumes $0.0045/min. AI analysis and hosting cost extra.</small>
        </div>
      </div>
    </div>
  );
}
