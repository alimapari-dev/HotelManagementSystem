import { mealQuote } from "../../utils/mealTiming.js";
import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { useToast } from "../ToastProvider.jsx";

const diets = { all: "All dishes", veg: "Vegetarian", non_veg: "Non-vegetarian" };
import { defaultDiningService, orderingAvailability, submissionFor } from "./serviceAdapter.js";

const serviceLabels = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", outside: "Outside service" };

export function Dining(props) {
  const { food, errors } = props;
  const parentId = useLocation().state?.parentOrder;
  const parent = food?.orders.find(o => o._id === parentId);
  const [service, setService] = useState("");
  const current = parent?.service || service || (food && defaultDiningService(food.menus, food.now.time));
  const menu = food?.menus.find((m) => m.service === current);
  return (
    <>
      <section className="lr-banner lr-table">
        <div className="lr-eyebrow">Dining · {food?.now.date}</div>
        <h1>
          Today’s <i>buffet</i>
        </h1>
        <Link className="lr-link" to="/guest/orders">
          My meal orders <ArrowUpRight />
        </Link>
      </section>
      {!food ? (
        <p>{errors.food || "Loading today’s menu…"}</p>
      ) : (
        <>
          <div className="lr-chips lr-tabs">
            {Object.keys(serviceLabels).map((s) => (
              <button key={s} disabled={Boolean(parent) && s !== current} onClick={() => setService(s)} aria-pressed={current === s}>
                {serviceLabels[s]}
              </button>
            ))}
          </div>
          {menu ? (
            <Menu key={menu._id + (parentId || "")} {...props} menu={menu} parent={parent} />
          ) : (
            <p>The kitchen hasn’t published a {serviceLabels[current].toLowerCase()} menu for today.</p>
          )}
        </>
      )}
    </>
  );
}

function Menu({ food, menu, post, offline, parent }) {
  const [diet, filter] = useState("all");
  const [selected, pick] = useState("");
  const [review, setReview] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const attempt = useRef(null);
  const { showSuccess } = useToast();
  const navigate = useNavigate();
  const { slots, windows, beforeOpen, closed } = orderingAvailability(menu, food.now.time);
  const dishes = menu.dishes.filter((d) => diet === "all" || d.dietary === diet);
  const custom = menu.allowCustom && selected === "custom";
  const dish = dishes.find((d) => d._id === selected && d.available !== false);
  async function submit(e) {
    e.preventDefault();
    if (busy || closed || offline || (!custom && !dish)) return;
    setError("");
    const inputs = Object.fromEntries(new FormData(e.currentTarget));
    const details = { ...inputs, name: custom ? inputs.customRequestText : dish.name, selected, allergens: dish?.allergens };
    if (!review || JSON.stringify(details) !== JSON.stringify(review)) {
      setReview(details);
      return;
    }
    setBusy(true);
    try {
      const result = await post(
        "/api/dining/preorders",
        submissionFor(attempt, {
          ...inputs,
          servings: Number(inputs.servings),
          date: menu.date,
          service: menu.service,
          parentOrder: parent?._id,
          requestType: custom ? "custom" : "dish",
          dishId: dish?._id || "",
        }),
        "food",
      );
      if (result) {
        showSuccess("Meal request sent to the kitchen.");
        navigate("/guest/orders");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="lr-split">
      <div>
        <h2>
          {menu.serviceStartTime} to {menu.serviceEndTime}
        </h2>
        <div className="lr-chips">
          {Object.entries(diets).map(([key, value]) => (
            <button
              key={key}
              aria-pressed={diet === key}
              onClick={() => {
                filter(key);
                setReview(null);
                pick("");
              }}
            >
              {value}
            </button>
          ))}
        </div>
        {!dishes.length && <p>No dishes match this filter.</p>}
        {dishes.map((d) => (
          <button
            className="lr-dish"
            disabled={d.available === false || closed}
            key={d._id}
            aria-pressed={selected === d._id}
            onClick={() => { setReview(null); pick(d._id); }}
          >
            {d.imageUrl && (
              <img
                alt=""
                src={d.imageUrl}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => (e.target.hidden = true)}
              />
            )}
            <span>
              <small>{[diets[d.dietary], ...(d.dietaryTags || [])].join(" · ")}</small>
              <strong>
                {d.name}
                {d.available === false && " · Unavailable"}
              </strong>
              <small>{d.preparationMinutes ?? 10} min preparation</small>
              {d.description}
              {d.allergens && <small>Allergens · {d.allergens}</small>}
            </span>
            {dish?._id === d._id && <Check />}
          </button>
        ))}
      </div>
      <form className="lr-record" onSubmit={submit} onChange={() => setReview(null)}>
        <h2>{parent ? "Add to " + parent.dishName : "Preorder a meal"}</h2>
        {parent && <p>This batch joins the end of the queue. Your first order keeps its place.</p>}
        <p>
          {windows.length ? "Order during " + windows.map(({ start, end }) => start + "–" + end).join(", ") :
            (menu.orderingStartTime ? "Order from " + menu.orderingStartTime + " to " : "Order by ") + menu.preorderCutoffTime}
          {" · Hotel time " + food.now.time}
        </p>
        {closed ? (
          <p>{beforeOpen ? "Ordering opens at " + menu.orderingStartTime + "." : "Orders for this service are closed."}</p>
        ) : (
          <>
            <div className="lr-chips">
              <button type="button" aria-pressed={!custom} onClick={() => { setReview(null); pick(""); }}>
                Buffet dish
              </button>
              {menu.allowCustom && <button type="button" aria-pressed={custom} onClick={() => { setReview(null); pick("custom"); }}>
                Custom request
              </button>}
            </div>
            {custom ? (
              <label>
                Dish and instructions. The kitchen will confirm availability and time.
                <textarea required maxLength={1000} name="customRequestText" />
              </label>
            ) : (
              <p>{dish?.name || "Select a dish from the menu."}</p>
            )}
            <div className="lr-row">
              <label>
                Servings
                <input type="number" min="1" max="20" required defaultValue="1" name="servings" />
              </label>
              <label>
                Arrival time
                <select name="requestedTime" required>
                  {slots.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Dietary preferences
              <textarea name="dietaryNotes" maxLength={1000} />
            </label>
            <label>
              Food allergies
              <textarea name="allergyInfo" maxLength={1000} />
            </label>
            {error && <p role="alert">{error}</p>}
            {review && <section aria-live="polite">
              <h3>Review your meal</h3>
              <p>{review.servings} × {review.name} · {review.requestedTime}</p>
              {review.allergens && <p>Listed allergens · {review.allergens}</p>}
              {review.dietaryNotes && <p>{review.dietaryNotes}</p>}
              {review.allergyInfo && <p>Allergies · {review.allergyInfo}</p>}
            </section>}
            <button className="lr-primary" disabled={busy || offline || (!custom && !dish)}>
              {busy ? "Sending…" : review ? "Confirm preorder" : "Review preorder"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}

function BatchTimes({ order, food }) {
  const root = order.parentOrder || order._id;
  const original = food.orders.find(item => item._id === root);
  const batches = food.orders.filter(item => (item.parentOrder || item._id) === root && item.status !== "declined");
  const local = value => new Date(new Date(value).getTime() + food.now.timezoneOffsetMinutes * 60000).toISOString().slice(11,16);
  const complete = batches.every(item => item.readyAt || item.estimatedReadyAt);
  const last = complete && batches.length ? Math.max(...batches.map(item => Date.parse(item.readyAt || item.estimatedReadyAt))) : null;
  return <>
    {order.parentOrder && <p>Added to {original?.dishName} · {root.slice(-6)}</p>}
    {order.readyAt ? <p>Ready at {local(order.readyAt)} · hotel time</p> :
      order.estimatedReadyAt && order.status !== "declined" && <p>Kitchen start {local(order.estimatedStartAt)} · Estimated ready {local(order.estimatedReadyAt)} · hotel time</p>}
    {order.status === "confirmed" && <strong>{mealQuote(order)}</strong>}
    {batches.length > 1 && <p>All {batches.length} batches · {last ? (batches.every(b => b.readyAt) ? "ready at " : "expected by ") + local(last) : "awaiting confirmation"}</p>}
    {original && original.date === food.now.date && !["served","declined"].includes(original.status) &&
      <Link className="lr-link" to="/guest/dining" state={{ parentOrder: root }}>Add to this order</Link>}
  </>;
}

export function Orders({ food, errors, post, offline }) {
  const [busy, setBusy] = useState(false);
  const { showSuccess, showError } = useToast();
  async function respond(order, accept) {
    setBusy(true);
    try {
      if (await post("/api/dining/preorders/" + order._id + "/respond", {
        accept, suggestedTime: order.suggestedTime, suggestedAt: order.suggestedAt,
      }, "food"))
        showSuccess(accept ? "Time accepted." : "Suggestion declined.");
    } catch (err) {
      showError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="lr-between">
        <h1>Meal orders</h1>
        <Link className="lr-primary" to="/guest/dining">
          Browse menu <ArrowUpRight />
        </Link>
      </div>
      {!food ? (
        <p>{errors.food || "Checking with the kitchen…"}</p>
      ) : (
        !food.orders.length && <p>No meal orders yet.</p>
      )}
      {food?.orders.map((o) => (
        <article className="lr-record" key={o._id}>
          <small>
            {serviceLabels[o.service]} · {o.date} · {o.servings} ×
          </small>
          <div className="lr-between">
            <h2>{o.dishName}</h2>
            <span className="lr-badge">{o.status}</span>
          </div>
          <p>
            Requested {o.requestedTime}
            {o.confirmedTime && " · Confirmed " + o.confirmedTime}
          </p>
          {o.status === "pending" && <p>Waiting for the kitchen to confirm availability and time.</p>}
          {o.status === "suggested" && <p>Proposed time · {o.suggestedTime}</p>}
          {o.dietaryNotes && <p>{o.dietaryNotes}</p>}
          {o.allergyInfo && (
            <p>
              Allergies · {o.allergyInfo} {o.allergyConfirmed ? "(confirmed)" : "(awaiting confirmation)"}
            </p>
          )}
          {o.declineReason && <p>{o.declineReason}</p>}
          <BatchTimes order={o} food={food} />
          <Link className="lr-link" to="/guest/dining">Order another item separately</Link>
          {o.status === "suggested" && (
            <div className="lr-row">
              <button className="lr-primary" disabled={busy || offline} onClick={() => respond(o, true)}>
                Accept {o.suggestedTime}
              </button>
              <button className="lr-link" disabled={busy || offline} onClick={() => respond(o, false)}>
                Decline
              </button>
            </div>
          )}
        </article>
      ))}
    </>
  );
}
