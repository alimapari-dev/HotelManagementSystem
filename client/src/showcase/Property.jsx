import { lazy, Suspense, useEffect, useState } from "react";
import { ChefHat, Dumbbell, MapPin, Rotate3D, Router, Utensils } from "lucide-react";
import { request, sampleKey } from "./rehearsal.js";
import { Panel } from "./Service.jsx";
import { mealTiming } from "../utils/mealTiming.js";
import "../components/guest/explore.css";

const SuitePreview = lazy(() => import("../components/SuitePreview.jsx"));
const Panorama = lazy(() => import("../components/guest/Panorama.jsx"));

const outline = [
  [0, 0],
  [7, 0],
  [7, 3],
  [5, 3],
  [5, 5],
  [0, 5],
];
export function Suite({ room, open, run, issues }) {
  const [count, trace] = useState(0);
  const originalWidth = Math.max(...room.points.map((p) => p.x)) - Math.min(...room.points.map((p) => p.x));
  const [length, setLength] = useState(originalWidth >= 5 && originalWidth <= 12 ? originalWidth : 7);
  const [height, setHeight] = useState(room.wallHeight);
  const [router, place] = useState(false);
  const [saved, setSaved] = useState(false);
  const scale = length / 7;
  const valid = length >= 5 && length <= 12 && height >= 2 && height <= 6;
  const model = {
    name: room.name,
    floor: room.floor,
    wallHeight: Number(height),
    points: outline.map(([x, y]) => ({ x: x * scale, y: y * scale })),
    walls: outline.map(([x, y], i) => {
      const j = (i + 1) % outline.length;
      return {
        fromIndex: i,
        toIndex: j,
        length: Math.hypot(x - outline[j][0], y - outline[j][1]) * scale,
        type: i === 0 ? "window" : i === 4 ? "door" : "plain",
      };
    }),
    amenities: room.amenities
      .filter((a) => router || a.type !== "WiFi router")
      .map((a) => ({
        type: a.type,
        x: (a.x * length) / (originalWidth || 7),
        y: (a.y * length) / (originalWidth || 7),
        status: a.status,
        rotation: a.rotation,
      })),
  };
  const ready = count === 6 && valid;
  const coords = (n) =>
    outline
      .slice(0, n)
      .map(([x, y]) => [x * 50 + 25, y * 50 + 25].join(","))
      .join(" ");
  async function save() {
    await request("owner", "/rooms/" + room._id, model, "PUT");
    setSaved(true);
  }
  return (
    <div className="sp-stack">
      <div className="sp-line">
        <div>
          <div className="sp-kicker">Super Admin · Owner only</div>
          <h2>
            From plan to <em>Room 204.</em>
          </h2>
        </div>
        <div className="sp-row">
          <Panel open={open} role="owner" path="/super-admin/ai-floorplan?building=annex&sample=1">
            Analyze plans
          </Panel>
          <Panel open={open} role="owner" path={"/super-admin/hotel-builder?roomId=" + room._id}>
            Full editor
          </Panel>
        </div>
      </div>
      <div className="sp-pair sp-plan">
        <div className="sp-stack">
          <div className="sp-row">
            <label>
              Known wall · m
              <input
                type="number"
                min="5"
                max="12"
                step=".1"
                value={length}
                onChange={(e) => {
                  setLength(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
            <label>
              Height · m
              <input
                type="number"
                min="2"
                max="6"
                step=".1"
                value={height}
                onChange={(e) => {
                  setHeight(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
          </div>
          <div className="sp-trace">
            <svg viewBox="0 0 400 300" aria-label="Suite plan">
              <polygon
                points={coords(6)}
                fill="#183845"
                stroke="#7799a3"
                strokeDasharray="6 4"
                strokeWidth="2"
              />
              <polyline
                points={coords(count) + (count === 6 ? " 25,25" : "")}
                fill="none"
                stroke="#81efc9"
                strokeWidth="4"
              />
              <text x="200" y="120" fill="#d9faf7" textAnchor="middle">
                {count === 6
                  ? "204 · " + (31 * scale * scale).toFixed(1) + " m²"
                  : "Tap corner " + (count + 1) + " of 6"}
              </text>
            </svg>
            {outline.map(([x, y], i) => (
              <button
                key={i}
                aria-label={"Corner " + (i + 1)}
                disabled={i !== count}
                style={{ left: (25 + x * 50) / 4 + "%", top: (25 + y * 50) / 3 + "%" }}
                onClick={() => trace(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            {router && <Router className="sp-router" />}
          </div>
          {!valid && <small>Choose a 5–12 m wall and 2–6 m height for this suite.</small>}
          <div className="sp-row">
            <button
              onClick={() => {
                trace(count === 6 ? 0 : 6);
                place(false);
                setSaved(false);
              }}
            >
              {count === 6 ? "Retrace" : "Use template"}
            </button>
            <button
              className="sp-cta"
              disabled={!ready || saved}
              onClick={() => (router ? run(save) : place(true))}
            >
              {router ? (
                saved ? (
                  "Saved to 204"
                ) : (
                  "Save to 204"
                )
              ) : (
                <>
                  <Router />
                  Place router
                </>
              )}
            </button>
          </div>
        </div>
        <div className="sp-card sp-preview" style={{ display: "flex" }}>
          {ready ? (
            <Suspense fallback="Building preview…">
              <SuitePreview
                room={model}
                active={issues.some((t) => t.room?._id === room._id && t.status !== "resolved")}
              />
            </Suspense>
          ) : (
            <div>
              <Rotate3D size={62} />
              <h3>3D preview</h3>
              <p>Close the outline to build the room.</p>
            </div>
          )}
          <span>{ready ? "Drag to rotate · Gold rings mark the router" : "The first wall sets the scale"}</span>
        </div>
      </div>
      <small>
        Today · Trace, adjust and save the layout. &nbsp; Roadmap · AI suggests outlines for the owner to
        review.
      </small>
    </div>
  );
}

export function Dining({ role, menu, kitchen, run, open, time }) {
  const [slot, setSlot] = useState("");
  const [minutes, setMinutes] = useState("10");
  const [custom, setCustom] = useState("");
  const [selection, pick] = useState("dish");
  const breakfast = menu.menus.find((m) => m.service === "breakfast");
  if (!breakfast)
    return (
      <p>
        Publish breakfast in the Chef panel to begin. <Panel open={open} role="chef" path="/admin/dining" />
      </p>
    );
  const [first, alternative, extra] = breakfast.dishes;
  const times = breakfast.availableSlots.filter((t) => t > menu.hotelNow.time);
  const preferred = times.includes(slot) ? slot : times.find((t) => t >= "09:00") || times[0];
  const orders = menu.preorders.filter((t) => t.service === "breakfast");
  const order = orders.find((t) => !t.parentOrder && t.dishName !== first.name);
  const chefOrder = kitchen.preorders.find((t) => t._id === order?._id);
  const extras = order && orders.filter((t) => t.parentOrder === order._id);
  const timing = mealTiming(order);
  const submit = (who, dish, key, parentOrder) =>
    request(who, "/dining/preorders", {
      date: breakfast.date,
      service: "breakfast",
      requestedTime: preferred,
      servings: 1,
      parentOrder,
      submissionKey: sampleKey(key),
      ...(dish ? { dishId: dish._id } : { requestType: "custom", customRequestText: custom }),
    });
  const patch = (item, action, preparationMinutes) =>
    request(
      "chef",
      "/dining/preorders/" + item._id,
      { action, preparationMinutes, expectedStatus: item.status, version: item.__v },
      "PATCH",
    );
  async function orderBreakfast() {
    // The first order is from another active stay and uses the same queue as the live alternative.
    await submit("sample", first, "first");
    await submit(role, selection === "dish" ? alternative : null, "alternative");
  }
  async function estimate() {
    // Start the two live estimates together, even after a pause for questions.
    const earlier = kitchen.preorders.find((t) => t.service === "breakfast" && t.dishName === first.name);
    if (earlier?.status === "pending") await patch(earlier, "confirm", first.preparationMinutes);
    await patch(chefOrder, order.status === "pending" ? "confirm" : "estimate", +minutes);
  }
  async function start() {
    let earlier = kitchen.preorders.find((t) => t.service === "breakfast" && t.dishName === first.name);
    if (earlier?.status === "confirmed") earlier = await patch(earlier, "advance");
    if (earlier?.status === "preparing") await patch(earlier, "advance");
    await patch(chefOrder, "advance");
  }
  async function add() {
    const fruit = await submit(role, extra, "extra", order._id);
    if (fruit.status === "pending") await patch(fruit, "confirm", extra.preparationMinutes);
  }
  const valid = Number.isInteger(+minutes) && +minutes >= 1 && +minutes <= 480;
  return (
    <div className="sp-stack">
      <div className="sp-kicker">Dining · {menu.hotelNow.time} hotel time</div>
      <h2>
        When should I <em>come down?</em>
      </h2>
      <div className="sp-pair sp-even">
        <div className="sp-card sp-stack">
          <div className="sp-line">
            <h3>
              <Utensils /> Breakfast
            </h3>
            <Panel open={open} role={role} path="/guest/dining">
              Guest menu
            </Panel>
          </div>
          {!order ? (
            <>
              <p>
                Buffet · {first.name} &amp; {extra.name.toLowerCase()}
              </p>
              <button aria-pressed={selection === "dish"} onClick={() => pick("dish")}>
                {alternative.name} · alternative
              </button>
              <button aria-pressed={selection === "custom"} onClick={() => pick("custom")}>
                Custom request
              </button>
              {selection === "custom" && (
                <input
                  aria-label="Custom dish"
                  maxLength={180}
                  value={custom}
                  placeholder="What would you like?"
                  onChange={(e) => setCustom(e.target.value)}
                />
              )}
              <div className="sp-row">
                <label>
                  Preferred time
                  <select value={preferred} onChange={(e) => setSlot(e.target.value)}>
                    {times.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <button
                  className="sp-cta"
                  disabled={!preferred || (selection === "custom" && !custom.trim())}
                  onClick={() => run(orderBreakfast)}
                >
                  Pre-order
                </button>
              </div>
              {!preferred && <small>Breakfast closed. Restart the rehearsal to reset the sample clock.</small>}
            </>
          ) : (
            <>
              <strong>
                {order.customRequestText || order.dishName} · {order.requestedTime}
              </strong>
              {order.readyAt ? (
                <h2>
                  <em>Ready</em>
                  <br />
                  {time(order.readyAt)}
                </h2>
              ) : timing ? (
                <>
                  <div className="sp-sum">
                    {timing.wait} + {timing.cook} = <em>{timing.total} min</em>
                  </div>
                  <p>Wait + preparation · from confirmation</p>
                  <b>Estimated ready · {time(order.estimatedReadyAt)}</b>
                </>
              ) : (
                <p>Waiting for chef confirmation</p>
              )}
              {extras.length ? (
                <b className="sp-pill">Fruit · separate batch · {extras[0].status}</b>
              ) : (
                <button disabled={!timing || !preferred || order.status === "served"} onClick={() => run(add)}>
                  Add fruit to queue
                </button>
              )}
            </>
          )}
        </div>
        <div className="sp-card sp-stack">
          <div className="sp-line">
            <h3>
              <ChefHat /> Chef
            </h3>
            <Panel open={open} role="chef" path="/admin/dining">
              Kitchen
            </Panel>
          </div>
          {!chefOrder ? (
            <>
              <h3>One order ahead</h3>
              <p>
                Place an earlier {first.name.toLowerCase()} order for {first.preparationMinutes} minutes, then
                queue the guest’s choice.
              </p>
            </>
          ) : (
            <>
              {kitchen.preorders
                .filter((t) => t.service === "breakfast")
                .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
                .map((t) => (
                  <div className="sp-line" key={t._id}>
                    {t.customRequestText || t.dishName}
                    <small>
                      {t.status} ·{" "}
                      {t.status === "pending"
                        ? t.dishName === first.name
                          ? first.preparationMinutes
                          : minutes
                        : t.preparationMinutes}{" "}
                      min
                    </small>
                  </div>
                ))}
              {["pending", "confirmed", "preparing"].includes(order.status) && (
                <div className="sp-row">
                  <label>
                    Prep minutes
                    <input
                      type="number"
                      min="1"
                      max="480"
                      value={minutes}
                      onChange={(e) => setMinutes(e.target.value)}
                    />
                  </label>
                  <button disabled={!valid} className="sp-cta" onClick={() => run(estimate)}>
                    {order.status === "pending" ? "Confirm" : "Revise estimate"}
                  </button>
                </div>
              )}
              {order.status === "confirmed" && (
                <button onClick={() => run(start)}>Finish first dish &amp; start this one</button>
              )}
              {order.status === "preparing" && (
                <button className="sp-cta" onClick={() => run(() => patch(chefOrder, "advance"))}>
                  Mark ready
                </button>
              )}
            </>
          )}
        </div>
      </div>
      <small>Outside buffet hours, guests can order from the restaurant menu while the kitchen is open.</small>
    </div>
  );
}

function Sphere({ role, id }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    let live = true,
      src;
    request(role, "/guest/map/media/" + id)
      .then((blob) => {
        if (live) {
          src = URL.createObjectURL(blob);
          setUrl(src);
        }
      })
      .catch(() => {
        if (live) setUrl("failed");
      });
    return () => {
      live = false;
      if (src) URL.revokeObjectURL(src);
    };
  }, [id, role]);
  if (url === "failed") return <p>Panorama unavailable. Select the location again to retry.</p>;
  return (
    <Suspense fallback="Loading 360° view…">
      {url ? <Panorama url={url} zoomable /> : "Loading panorama…"}
    </Suspense>
  );
}

export function Explore({ map, role, home, open, run }) {
  const [level, setLevel] = useState(2);
  const [selected, select] = useState("");
  const floor = map.find((f) => f.floor === level);
  const place = floor?.places.find((p) => p._id === selected);
  const issue = home.issues.find((t) => t.location?.facilityId === selected);
  const report = () =>
    request(role, "/guest/requests", {
      title: "Broken treadmill",
      description: "The treadmill will not start.",
      submissionKey: sampleKey("gym"),
      facilityFloor: level,
      facilityId: selected,
    });
  return (
    <div className="sp-stack">
      <div className="sp-line">
        <span className="sp-kicker">Guest · Approved spaces</span>
        <Panel open={open} role={role} path="/guest/explore">
          Full map
        </Panel>
      </div>
      <h2>
        Where’s the <em>gym?</em>
      </h2>
      <div className="sp-pair sp-explore">
        <div className="sp-stack">
          <div className="sp-row">
            {map.map((f) => (
              <button
                key={f.floor}
                aria-pressed={level === f.floor}
                onClick={() => {
                  setLevel(f.floor);
                  select("");
                }}
              >
                Floor {f.floor}
              </button>
            ))}
          </div>
          {floor && (
            <div className="sp-floor">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                {floor.geometry.map((poly, i) => (
                  <polygon
                    key={i}
                    points={poly.map((p) => [p.x * 100, p.y * 100].join(",")).join(" ")}
                    fill="#244655"
                    stroke="#719394"
                    strokeWidth=".3"
                  />
                ))}
              </svg>
              {floor.places.map((p) => (
                <button
                  key={p._id}
                  style={{ left: p.x * 100 + "%", top: p.y * 100 + "%" }}
                  aria-pressed={selected === p._id}
                  onClick={() => select(p._id)}
                >
                  <MapPin size={16} />
                  {p.name}
                </button>
              ))}
            </div>
          )}
          <p>{place?.location || floor?.label}</p>
          {place?.name === "Gym" &&
            (issue ? (
              <b className="sp-pill">
                Reported · {issue.location.name} · Floor {issue.location.floor}
              </b>
            ) : (
              <button className="sp-cta" onClick={() => run(report)}>
                Report broken treadmill
              </button>
            ))}
        </div>
        <div className="sp-card sp-stack">
          {place?.panorama ? (
            <>
              <Sphere key={place.panorama} id={place.panorama} role={role} />
              <small>
                {place.name} · {place.hours} · AI-generated example
              </small>
            </>
          ) : (
            <>
              <Dumbbell size={58} />
              <h3>{place?.name || "Step inside"}</h3>
              <p>{place ? "No panorama published here." : "Tap the gym to explore the 360° view."}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
