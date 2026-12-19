import { mealQuote } from "../utils/mealTiming.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpenCheck, Clock3, Utensils } from "lucide-react";
import { demoMenus } from "../../../shared/demoMenus.js";
import WorkspaceMetrics from "../components/WorkspaceMetrics.jsx";
import { formatDuration } from "../utils/operationsTime.js";
import "./operations.css";
import { AuthBar, NavLinks, ReconnectingBanner } from "../components/AuthBar.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useAuth } from "../utils/auth.jsx";
import { useRoomSocket } from "../utils/useRoomSocket.js";

const SERVICES = Object.keys(demoMenus);
const serviceLabel = (service) => service === "outside" ? "Outside service" : service.charAt(0).toUpperCase() + service.slice(1);

function menuFormFor(service, menu) {
  const hours = menu || (service === "outside" ? {} : demoMenus[service]);
  return {
    serviceStartTime: hours.serviceStartTime || "",
    serviceEndTime: hours.serviceEndTime || "",
    preorderCutoffTime: hours.preorderCutoffTime || "",
    slotsText: (hours.availableSlots || []).join(", "),
    dishes: (menu?.dishes || []).map(dish => ({ ...dish })),
    orderingStartTime: menu?.orderingStartTime || "",
    orderingWindowsText: (menu?.orderingWindows || []).map(({ start, end }) => start + "-" + end).join(", "),
    allowCustom: menu?.allowCustom !== false,
    version: menu?._id ? menu.__v ?? 0 : null,
  };
}

function formatTime12h(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return hhmm || "";
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

const kitchenTime = (value, offset) => value ? new Date(Date.parse(value) + offset * 60000).toISOString().slice(11,16) : "";

function OrderTimeline({ order, hotelOffset }) {
  const hotelTimestamp = (value) => new Date(Date.parse(value) + hotelOffset * 60000)
    .toLocaleString(undefined, { timeZone: "UTC" });
  const persisted = order.timeline || [];
  const fallback = ["suggested", "confirmed", "preparing", "ready", "served", "declined"]
    .filter((status) => order[status + "At"] && !persisted.some((event) => event.status === status))
    .map((status) => ({ status, timestamp: order[status + "At"],
      time: status === "suggested" ? order.suggestedTime : status === "confirmed" ? order.confirmedTime : undefined }));
  const events = [...persisted, ...fallback].sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
  return <details className="ops-order-timeline">
    <summary>Order history · hotel time</summary>
    <ul>
      {order.requestedAt && <li>Requested · {hotelTimestamp(order.requestedAt)}</li>}
      {events.map((event, index) => (
        <li key={event.timestamp + index}>
          {event.response ? "Guest " + event.response + " the proposal" : event.status}
          {event.time && " · " + formatTime12h(event.time)}
          <small className="block-muted">{hotelTimestamp(event.timestamp)}</small>
          {event.reason && <small className="block-muted">{event.reason}</small>}
        </li>
      ))}
    </ul>
  </details>;
}

export default function Kitchen() {
  const { canManageKitchen, canObserveKitchen, isChef, isSuperAdmin } = useAuth();
  const [query, setQuery] = useSearchParams();
  const requestedOrder = query.get("order");
  const kitchenView = query.get("view") || (requestedOrder ? "orders" : "menu");
  const showOrders = kitchenView === "orders";
  const { showSuccess, showError } = useToast();

  const [selectedDate, setSelectedDate] = useState(() => query.get("date") || "");
  const [now, setNow] = useState(Date.now());
  const [resolvedDate, setResolvedDate] = useState("");
  const [hotelDate, setHotelDate] = useState("");
  const [hotelOffset, setHotelOffset] = useState(330);
  const editState = useRef({ key: "", dirty: false });
  const loadGeneration = useRef(0);
  const [allergyReviewed, setAllergyReviewed] = useState({});
  const [activeService, setActiveService] = useState("dinner");
  const [oversight, setOversight] = useState(null);
  const [oversightError, setOversightError] = useState("");
  const [menus, setMenus] = useState([]);
  const [estimates, setEstimates] = useState({});
  const [preorders, setPreorders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingMenu, setSavingMenu] = useState(false);
  const [busyOrderId, setBusyOrderId] = useState(null);

  const [suggestDrafts, setSuggestDrafts] = useState({});
  const [declineDrafts, setDeclineDrafts] = useState({});
  const [openSuggestId, setOpenSuggestId] = useState(null);
  const [openDeclineId, setOpenDeclineId] = useState(null);

  const [menuForm, setMenuForm] = useState(() => menuFormFor("dinner"));

  const [newDish, setNewDish] = useState({
    name: "",
    dietary: "veg",
    description: "",
    allergens: "",
  });

  const loadKitchen = useCallback(
    async ({ silent = false } = {}) => {
      const generation = ++loadGeneration.current;
      try {
        if (!silent) setLoading(true);
        const queryDate = selectedDate;
        const params = queryDate ? { date: queryDate } : {};
        const [menusRes, ordersRes, oversightRes] = await Promise.all([
          api.get("/api/dining/menus", { params }),
          canObserveKitchen
            ? api.get("/api/dining/preorders", { params })
            : Promise.resolve({ data: { preorders: [] } }),
          isSuperAdmin ? api.get("/api/dining/oversight", { params }).catch(error => ({ error })) : null,
        ]);

        if (generation !== loadGeneration.current) return;
        if (isSuperAdmin) {
          setOversight(oversightRes?.data || null);
          setOversightError(oversightRes?.error ? getApiErrorMessage(oversightRes.error, "Could not load kitchen oversight.") : "");
        }
        setResolvedDate(menusRes.data.date);
        setHotelDate(menusRes.data.hotelNow.date);
        setHotelOffset(menusRes.data.hotelNow.timezoneOffsetMinutes);
        setMenus(Array.isArray(menusRes.data?.menus) ? menusRes.data.menus : []);
        setPreorders(
          Array.isArray(ordersRes.data?.preorders) ? ordersRes.data.preorders : [],
        );
      } catch (err) {
        if (silent) {
          showError(getApiErrorMessage(err, "Could not sync kitchen queue."));
        } else {
          showError(getApiErrorMessage(err, "Could not load kitchen data."));
        }
      } finally {
        if (generation === loadGeneration.current) setLoading(false);
      }
    },
    [selectedDate, canObserveKitchen, isSuperAdmin, showError],
  );

  useEffect(() => {
    loadKitchen();
    const timer = setInterval(() => {
      if (!document.hidden) {
        setNow(Date.now());
        if (!editState.current.dirty) loadKitchen({ silent: true });
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [loadKitchen]);

  useEffect(() => {
    if (!requestedOrder || !resolvedDate || !canObserveKitchen || query.get("date")) return;
    const controller = new AbortController();
    api.get("/api/dining/preorders/" + encodeURIComponent(requestedOrder), { signal: controller.signal }).then(({ data }) => {
      if (!controller.signal.aborted && data.date !== resolvedDate) setSelectedDate(data.date);
    }).catch((error) => {
      if (!controller.signal.aborted) showError(getApiErrorMessage(error, "The requested order could not be loaded."));
    });
    return () => controller.abort();
  }, [requestedOrder, resolvedDate, canObserveKitchen, query, showError]);

  useEffect(() => {
    if (!requestedOrder || !preorders.some((item) => item._id === requestedOrder)) return;
    document.getElementById("order-" + requestedOrder)?.scrollIntoView({ block: "nearest" });
  }, [requestedOrder, preorders, showOrders]);

  const currentMenu = useMemo(
    () => menus.find((m) => m.service === activeService) || null,
    [menus, activeService],
  );

  useEffect(() => {
    const key = resolvedDate + ":" + activeService;
    if (editState.current.key === key && editState.current.dirty) return;
    editState.current = { key, dirty: false };
    setMenuForm(menuFormFor(activeService, currentMenu));
  }, [currentMenu, activeService, resolvedDate]);

  function changeMenu(update) {
    editState.current.dirty = true;
    setMenuForm(update);
  }

  const { isReconnecting } = useRoomSocket({
    onDiningMenuUpdated: (updatedMenu) => {
      if (updatedMenu?.date === resolvedDate) {
        setMenus((prev) => {
          const exists = prev.some((m) => m.service === updatedMenu.service);
          return exists
            ? prev.map((m) =>
                m.service === updatedMenu.service ? updatedMenu : m,
              )
            : [...prev, updatedMenu];
        });
      }
    },
    onPreorderCreated: (order) => {
      if (!resolvedDate || order.date === resolvedDate) {
        setPreorders((prev) => {
          if (prev.some((o) => o._id === order._id)) return prev;
          return [...prev, order];
        });
        showSuccess(`New preorder: ${order.roomName} — ${order.dishName}`);
      }
    },
    onPreorderUpdated: (order) => {
      setNow(Date.now());
      if (order.date !== resolvedDate) return;
      setPreorders((previous) => previous.some((item) => item._id === order._id)
        ? previous.map((item) => (item._id === order._id && (item.__v ?? 0) <= (order.__v ?? 0) ? order : item))
        : [...previous, order]);
    },
    onReconnect: async () => {
      await loadKitchen({ silent: true });
      showSuccess("Reconnected. Kitchen queue synced.");
    },
  });

  function handleAddDish() {
    const trimmed = newDish.name.trim();
    if (!trimmed) {
      showError("Enter a dish name.");
      return;
    }
    changeMenu((prev) => ({
      ...prev,
      dishes: [
        ...prev.dishes,
        {
          name: trimmed, preparationMinutes: Number(newDish.preparationMinutes ?? 10),
          dietary: newDish.dietary,
          description: newDish.description.trim(),
          allergens: newDish.allergens.trim(),
          available: true,
        },
      ],
    }));
    setNewDish({ name: "", dietary: "veg", description: "", allergens: "" });
  }

  function handleRemoveDish(index) {
    changeMenu((prev) => ({
      ...prev,
      dishes: prev.dishes.filter((_, i) => i !== index),
    }));
  }

  async function saveMenu(publishFlag) {
    if (!canManageKitchen) {
      showError("Sign in as chef to manage menus.");
      return;
    }

    const availableSlots = menuForm.slotsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      setSavingMenu(true);
      const { data } = await api.put("/api/dining/menus", {
        date: resolvedDate,
        service: activeService,
        serviceStartTime: menuForm.serviceStartTime,
        serviceEndTime: menuForm.serviceEndTime,
        preorderCutoffTime: menuForm.preorderCutoffTime,
        orderingStartTime: menuForm.orderingStartTime,
        allowCustom: menuForm.allowCustom,
        version: menuForm.version ?? null,
        ...(activeService === "outside" && { orderingWindows: menuForm.orderingWindowsText.split(",")
          .map((value) => value.trim()).filter(Boolean).map((value) => {
            const [start, end, extra] = value.split("-").map((time) => time.trim());
            return { start, end: extra === undefined ? end : "" };
          }) }),
        availableSlots,
        dishes: menuForm.dishes,
        published: publishFlag,
      });

      editState.current.dirty = false;
      setMenus((prev) => {
        const exists = prev.some((m) => m.service === data.service);
        return exists
          ? prev.map((m) => (m.service === data.service ? data : m))
          : [...prev, data];
      });
      showSuccess(
        `${activeService.toUpperCase()} menu ${publishFlag ? "published" : "saved as draft"}.`,
      );
    } catch (err) {
      showError(getApiErrorMessage(err, "Failed to save menu."));
    } finally {
      setSavingMenu(false);
    }
  }

  async function unpublishMenu() {
    try {
      setSavingMenu(true);
      const { data } = await api.patch("/api/dining/menus/" + currentMenu._id + "/publish", {
        published: false, version: currentMenu.__v,
      });
      setMenus((previous) => previous.map((menu) => menu._id === data._id ? data : menu));
      showSuccess("Menu unpublished.");
    } catch (err) {
      showError(getApiErrorMessage(err, "Failed to unpublish the menu."));
    } finally {
      setSavingMenu(false);
    }
  }

  async function handleOrderAction(orderId, payload) {
    try {
      setBusyOrderId(orderId);
      const order = preorders.find((item) => item._id === orderId);
      const { data } = await api.patch(`/api/dining/preorders/${orderId}`, {
        ...(["estimate", "confirm", "suggest"].includes(payload.action) ? estimates[orderId] : {}),
        ...payload, expectedStatus: order.status, version: order.__v,
        allergyConfirmed: Boolean(allergyReviewed[orderId]),
      });
      setPreorders((prev) =>
        prev.map((o) => (o._id === orderId ? data : o)),
      );
      setEstimates(prev => ({ ...prev, [orderId]: undefined }));
      setOpenSuggestId(null);
      setOpenDeclineId(null);
      showSuccess(`Order updated (${data.status}).`);
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update order."));
    } finally {
      setBusyOrderId(null);
    }
  }

  const ordersByService = useMemo(() => {
    const grouped = Object.fromEntries(SERVICES.map((service) => [service, []]));
    for (const order of preorders) {
      if (grouped[order.service]) {
        grouped[order.service].push(order);
      }
    }
    for (const svc of SERVICES) {
      grouped[svc].sort((a, b) =>
        Date.parse(a.createdAt || a.requestedAt) - Date.parse(b.createdAt || b.requestedAt) || a._id.localeCompare(b._id),
      );
    }
    return grouped;
  }, [preorders]);

  const menuReady = !loading && resolvedDate && (!selectedDate || selectedDate === resolvedDate);
  const dateField = <label className="editor-floor-field">
    <span>Date</span>
    <input type="date" className="editor-text-input" style={{ width: 140 }}
      disabled={savingMenu} value={selectedDate || hotelDate} onChange={e => setSelectedDate(e.target.value)} />
  </label>;

  return (
    <div className="page-shell">
      <ReconnectingBanner isReconnecting={isReconnecting} />

      <div className="page-container">
        <header className="page-header">
          <div>
            <h1>Kitchen — Buffet Menus & Preorders</h1>
            <p className="page-subtitle">
              {canManageKitchen ? "Publish daily buffet menus and manage guest arrival preorders." : "Monitor chef menu updates, guest preorders, and kitchen progress."}
            </p>
          </div>
          <div className="header-actions">
            <NavLinks dark />
            <AuthBar />
          </div>
        </header>

        {!canObserveKitchen && (
          <div className="editor-error-banner" role="alert">
            Chef or Admin sign-in is required for Kitchen operations.{" "}
            <Link to="/login">Sign in</Link>
          </div>
        )}

        {isSuperAdmin && <section className="panel-card form-grid">
          <div className="card-header-row"><h2>Chef work overview</h2>{dateField}</div>
          {oversightError && <p role="alert">{oversightError} <button type="button" className="btn-ghost-sm" onClick={() => loadKitchen()}>Retry</button></p>}
          {loading && !oversight && <p role="status">Loading menu records...</p>}
          {oversight && <>
            <h3>Daily menu updates</h3>
            <p className="room-card-meta">All four services for the seven days ending on the selected date.</p>
            <div className="table-wrap"><table className="data-table">
              <thead><tr><th>Date</th>{SERVICES.map(service => <th key={service}>{serviceLabel(service)}</th>)}</tr></thead>
              <tbody>{oversight.days.map(day => <tr key={day.date}><td>{day.date}</td>
                {SERVICES.map(service => {
                  const menu = day.menus.find(item => item.service === service);
                  return <td key={service}>{menu ? (menu.published ? "Published" : "Draft") : "No menu recorded"}
                    {menu?.updatedAt && <small className="block-muted">Updated {new Date(menu.updatedAt).toLocaleString()}</small>}
                    {menu?.updatedBy && <small className="block-muted">{menu.updatedBy}</small>}
                  </td>;
                })}
              </tr>)}</tbody>
            </table></div>
            <h3>Dining-related reports</h3>
            <p className="room-card-meta">Latest 100 tickets mentioning chefs, kitchen, food, menus or meal services.</p>
            {!oversight.reports.length ? <p className="empty-state">No matching dining reports found.</p> :
              <div className="table-wrap"><table className="data-table">
                <thead><tr><th>Report</th><th>Issue</th><th>Status</th><th>Reported</th></tr></thead>
                <tbody>{oversight.reports.map(report => <tr key={report._id}>
                  <td><Link to={"/super-admin/tickets?ticket=" + report._id}>{report.ticketCode || report._id.slice(-6)}</Link></td>
                  <td>{report.issue}<small className="block-muted">{report.category}</small></td>
                  <td>{report.status.replaceAll("_", " ")}</td><td>{new Date(report.createdAt).toLocaleString()}</td>
                </tr>)}</tbody>
              </table></div>}
          </>}
        </section>}

        {isChef && <>
          <WorkspaceMetrics label="Service summary" items={[
            { key: "published", label: "Published menus", value: loading ? "—" : menus.filter(menu => menu.published).length, Icon: BookOpenCheck },
            { key: "pending", label: "Awaiting confirmation", value: loading ? "—" : preorders.filter(order => order.status === "pending").length, Icon: Clock3 },
            { key: "preorders", label: "Preorders", value: loading ? "—" : preorders.length, Icon: Utensils },
          ]} />
          <div className="kitchen-toolbar">
            <div className="work-switch" role="group" aria-label="Kitchen view">
              {["menu", "orders"].map(view => <button key={view} type="button" aria-pressed={showOrders === (view === "orders")}
                onClick={() => setQuery(previous => { const next = new URLSearchParams(previous); next.set("view", view); return next; })}>
                {view === "menu" ? "Service menu" : "Preorder queue"}
              </button>)}
            </div>
            <div className="row-actions">{dateField}
              {selectedDate && <button type="button" className="btn-ghost-sm" disabled={savingMenu} onClick={() => setSelectedDate("")}>Today</button>}
            </div>
          </div>
        </>}
        {(!isChef || !showOrders) && <section className="panel-card form-grid">
          <div className="login-header">
            <h2>Service menu</h2>
            {!isChef && !isSuperAdmin && dateField}
          </div>

          <div className="filter-bar">
            {!isChef && selectedDate && <button type="button" className="editor-btn" onClick={() => setSelectedDate("")}>Today</button>}
            {SERVICES.map((svc) => {
              const found = menus.find((m) => m.service === svc);
              return (
                <button
                  key={svc}
                  type="button"
                  aria-pressed={activeService === svc}
                  className={`editor-btn ${activeService === svc ? "editor-btn-primary" : ""}`}
                  disabled={savingMenu}
                  onClick={() => setActiveService(svc)}
                >
                  {serviceLabel(svc)} {found?.published ? (found.hasDraft ? "· Published, draft pending" : "· Published") : found ? "· Draft" : ""}
                </button>
              );
            })}
          </div>

          {canManageKitchen ? <>
          {menuReady && !currentMenu && !editState.current.dirty && (
            <div className="row-actions">
              <button type="button" className="editor-btn"
                onClick={() => changeMenu(menuFormFor(activeService, demoMenus[activeService]))}>
                Load sample menu
              </button>
              <small className="room-card-meta">Preview four dishes and service hours before publishing.</small>
            </div>
          )}
          <details className="menu-hours">
            <summary>Service hours and ordering</summary>
            <div className="form-fields-row">
              <label className="form-field">
                <span>Service starts</span>
                <input
                  type="time"
                  value={menuForm.serviceStartTime}
                  onChange={(e) =>
                    changeMenu({ ...menuForm, serviceStartTime: e.target.value })
                  }
                />
              </label>
              <label className="form-field">
                <span>Service ends</span>
                <input
                  type="time"
                  value={menuForm.serviceEndTime}
                  onChange={(e) =>
                    changeMenu({ ...menuForm, serviceEndTime: e.target.value })
                  }
                />
              </label>
              <label className="form-field">
                <span>Ordering opens {activeService === "outside" ? "(or enter windows below)" : "(optional)"}</span>
                <input type="time" value={menuForm.orderingStartTime}
                  onChange={(event) => changeMenu({ ...menuForm, orderingStartTime: event.target.value })} />
              </label>
              <label className="form-field">
                <span>Preorder cutoff</span>
                <input
                  type="time"
                  value={menuForm.preorderCutoffTime}
                  onChange={(e) =>
                    changeMenu({ ...menuForm, preorderCutoffTime: e.target.value })
                  }
                />
              </label>
              <label className="form-field">
                <span>Arrival times (24h, comma-separated)</span>
                <input
                  type="text"
                  value={menuForm.slotsText}
                  onChange={(e) =>
                    changeMenu({ ...menuForm, slotsText: e.target.value })
                  }
                />
              </label>
            </div>

            {activeService === "outside" && <label className="form-field">
              <span>Ordering windows (24h ranges separated by commas)</span>
              <input value={menuForm.orderingWindowsText || ""} placeholder="08:00-10:00, 15:00-17:00"
                onChange={(event) => changeMenu({ ...menuForm, orderingWindowsText: event.target.value })} />
            </label>}
            <label className="perm-check">
              <input type="checkbox" checked={menuForm.allowCustom} onChange={(event) =>
                changeMenu({ ...menuForm, allowCustom: event.target.checked })} /> Allow custom requests
            </label>
          </details>
          <div className="kitchen-dishes-box">
            <h3>Dishes ({menuForm.dishes.length})</h3>
            <div className="form-fields-row">
              <label className="form-field">
                <span>Dish name</span>
                <input
                  type="text"
                  placeholder="e.g. Grilled Salmon"
                  value={newDish.name}
                  onChange={(e) =>
                    setNewDish({ ...newDish, name: e.target.value })
                  }
                />
              </label>
              <label className="form-field">
                <span>Dietary label</span>
                <select
                  value={newDish.dietary}
                  onChange={(e) =>
                    setNewDish({ ...newDish, dietary: e.target.value })
                  }
                >
                  <option value="veg">Vegetarian</option>
                  <option value="non_veg">Non-Vegetarian</option>
                </select>
              </label>
              <label className="form-field">
                <span>Prep minutes per batch</span>
                <input type="number" min="1" max="480" value={newDish.preparationMinutes ?? 10}
                  onChange={e => setNewDish({ ...newDish, preparationMinutes: e.target.value })} />
              </label>
              <label className="form-field">
                <span>Description (optional)</span>
                <input
                  type="text"
                  placeholder="Short description"
                  value={newDish.description}
                  onChange={(e) =>
                    setNewDish({ ...newDish, description: e.target.value })
                  }
                />
              </label>
              <label className="form-field">
                <span>Allergens (optional)</span>
                <input
                  type="text"
                  placeholder="e.g. Dairy, Nuts"
                  value={newDish.allergens}
                  onChange={(e) =>
                    setNewDish({ ...newDish, allergens: e.target.value })
                  }
                />
              </label>
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="editor-btn"
                disabled={!canManageKitchen}
                onClick={handleAddDish}
              >
                + Add dish
              </button>
            </div>

            {menuForm.dishes.length > 0 && (
              <ul className="kitchen-dish-list">
                {menuForm.dishes.map((d, idx) => (
                  <li key={`${d.name}-${idx}`} className="kitchen-dish-row">
                    <div>
                      <strong>{d.name}</strong>{" "}
                      <span
                        className={`diet-badge ${d.dietary === "veg" ? "is-veg" : "is-nonveg"}`}
                      >
                        {d.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                      </span>
                      {d.description && (
                        <div className="room-card-meta">{d.description}</div>
                      )}
                      {d.allergens && (
                        <div className="room-card-meta">
                          Allergens: {d.allergens}
                        </div>
                      )}
                    </div>
                    <div className="form-fields-row">
                      <label className="perm-check"><input type="checkbox" checked={d.available !== false} onChange={(event) =>
                        changeMenu({ ...menuForm, dishes: menuForm.dishes.map((dish, i) => i === idx ? { ...dish, available: event.target.checked } : dish) })} /> Available to order</label>
                      <label className="form-field">Prep minutes<input type="number" min="1" max="480" value={d.preparationMinutes ?? 10}
                        onChange={e => changeMenu({ ...menuForm, dishes: menuForm.dishes.map((dish, i) =>
                          i === idx ? { ...dish, preparationMinutes: e.target.value } : dish) })}/></label>
                      <label className="form-field">Image URL<input type="url" value={d.imageUrl || ""} placeholder="https://"
                        onChange={(event) => changeMenu({ ...menuForm, dishes: menuForm.dishes.map((dish, i) => i === idx ? { ...dish, imageUrl: event.target.value } : dish) })} /></label>
                    </div>
                    <button
                      type="button"
                      className="editor-btn editor-btn-danger"
                      disabled={!canManageKitchen}
                      onClick={() => handleRemoveDish(idx)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="editor-btn"
              disabled={savingMenu || !menuReady}
              onClick={() => saveMenu(false)}
            >
              Save draft
            </button>
            <button
              type="button"
              className="editor-btn editor-btn-save"
              disabled={savingMenu || !menuReady}
              onClick={() => saveMenu(true)}
            >
              {savingMenu
                ? "Saving…"
                : currentMenu?.published
                  ? "Update Published Menu"
                  : "Publish menu"}
            </button>
            {currentMenu?.published && <button type="button" className="editor-btn editor-btn-danger"
              disabled={savingMenu || !menuReady || editState.current.dirty} onClick={unpublishMenu}>Unpublish menu</button>}
            {editState.current.dirty && <button type="button" className="editor-btn" onClick={() => {
              editState.current.dirty = false;
              setMenuForm(menuFormFor(activeService, currentMenu));
              loadKitchen();
            }}>Discard edits and reload</button>}
          </div>
          </> : <div className="kitchen-dishes-box">
            <h3>{currentMenu ? (currentMenu.published ? "Published menu" : "Draft menu") : "Menu not yet added by chef"}</h3>
            {currentMenu && <>
              <p className="room-card-meta">Service: {formatTime12h(currentMenu.serviceStartTime)} to {formatTime12h(currentMenu.serviceEndTime)} | Preorder cutoff: {formatTime12h(currentMenu.preorderCutoffTime)}</p>
              {currentMenu.updatedBy && <p className="room-card-meta">Updated by: {currentMenu.updatedBy}</p>}
              {currentMenu.updatedAt && <p className="room-card-meta">Last updated: {new Date(currentMenu.updatedAt).toLocaleString()}</p>}
              <ul className="kitchen-dish-list">{(currentMenu.dishes || []).map((dish, index) => <li key={dish._id || index} className="kitchen-dish-row">
                <div><strong>{dish.name}</strong> | {dish.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                  · {dish.preparationMinutes ?? 10} min prep
                  {dish.description && <p className="room-card-meta">{dish.description}</p>}
                  {dish.allergens && <p className="room-card-meta">Allergens: {dish.allergens}</p>}
                </div><span>{dish.available === false ? "Unavailable" : "Available"}</span>
              </li>)}</ul>
            </>}
          </div>}
        </section>}

        {(!isChef || showOrders) && <section className="panel-card form-grid">
          <h2>Preorder queue</h2>
          {loading ? (
            <p className="page-subtitle">Loading preorders…</p>
          ) : (
            !preorders.length ? <p className="page-subtitle">No preorders for this date.</p> :
            SERVICES.filter(svc => ordersByService[svc].length).map((svc) => {
              const list = ordersByService[svc];
              const svcMenu = menus.find((m) => m.service === svc);
              const slots = svcMenu?.publishedSlots || [];

              return (
                <div key={svc} className="kitchen-queue-group">
                  <h3>
                    {serviceLabel(svc)} ({list.length})
                  </h3>
                    <div className="table-wrap ops-kitchen-table" tabIndex={0} aria-label={serviceLabel(svc) + " order table"}>
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Room</th>
                            <th>Dish / Custom Request</th>
                            <th>Servings</th>
                            <th>Dietary Notes</th>
                            <th>Requested Time</th>
                            <th>Status and delay</th>
                            <th>Timeline</th>
                            {canManageKitchen && <th>Actions</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {list.map((order) => {
                            const delayMs = order.status === "declined" || !order.dueAt ? 0 :
                              order.status === "served" ? order.delayMs : Math.max(0, now - Date.parse(order.dueAt));
                            const nextLabel =
                              order.status === "confirmed"
                                ? "Preparing"
                                : order.status === "preparing"
                                  ? "Ready"
                                  : order.status === "ready"
                                    ? "Served"
                                    : null;

                            return (
                              <tr id={"order-" + order._id} key={order._id} className={requestedOrder === order._id ? "ops-order-focus" : undefined}>
                                <td>
                                  <strong>{order.roomName}</strong>
                                  <div className="room-card-meta">{order.reference}</div>
                                  <div className="room-card-meta">
                                    {order.guestName}
                                  </div>
                                </td>
                                <td>
                                  {order.parentOrder && <small className="block-muted">Added to ORD-{order.parentOrder.slice(-12).toUpperCase()}</small>}
                                  <strong>{order.dishName}</strong>{" "}
                                  {order.requestType === "custom" && (
                                    <span className="sev-pill sev-medium">
                                      Custom
                                    </span>
                                  )}
                                </td>
                                <td>{order.servings}</td>
                                <td>{order.dietaryNotes || "—"}
                                  {order.dishAllergens && <small className="block-muted">Dish allergens · {order.dishAllergens}</small>}
                                  {order.allergyInfo && <div>Allergies · {order.allergyInfo}
                                    {order.allergyConfirmed ? <small className="block-muted">Acknowledged</small> :
                                      canManageKitchen && ["pending", "suggested"].includes(order.status) && <label className="perm-check">
                                        <input type="checkbox" checked={Boolean(allergyReviewed[order._id])} onChange={(event) =>
                                          setAllergyReviewed((items) => ({ ...items, [order._id]: event.target.checked }))} /> Reviewed</label>}
                                  </div>}
                                </td>
                                <td>
                                  {formatTime12h(order.requestedTime)}
                                  {order.confirmedTime && (
                                    <div className="room-card-meta">
                                      Confirmed: {formatTime12h(order.confirmedTime)}
                                    </div>
                                  )}
                                  {order.status === "suggested" &&
                                    order.suggestedTime && (
                                      <div className="room-card-meta">
                                        Suggested: {formatTime12h(order.suggestedTime)}
                                      </div>
                                    )}
                                </td>
                                <td>
                                  <span className={`dining-status-pill st-${order.status}`}>
                                    {order.status}
                                  </span>
                                  {delayMs > 0 && <small className="block-muted ops-overdue">
                                    {formatDuration(delayMs)} after {order.timeBasis} time
                                  </small>}
                                  {order.declineReason && (
                                    <div className="room-card-meta">
                                      {order.declineReason}
                                    </div>
                                  )}
                                </td>
                                <td>
                                  {order.estimatedReadyAt && ["confirmed","preparing"].includes(order.status) &&
                                    <p><strong>{mealQuote(order)}</strong><br/>Kitchen · {kitchenTime(order.estimatedStartAt, hotelOffset)} → {kitchenTime(order.estimatedReadyAt, hotelOffset)}</p>}
                                  {canManageKitchen && ["pending","suggested","confirmed","preparing"].includes(order.status) &&
                                    <details>
                                      <summary>{order.preparationMinutes ?? 10} min prep</summary>
                                      <label className="form-field">Batch minutes
                                        <input type="number" min="1" max="480" value={estimates[order._id]?.preparationMinutes ?? order.preparationMinutes ?? 10}
                                          onChange={e => setEstimates({ ...estimates, [order._id]: { ...estimates[order._id], preparationMinutes: e.target.value } })}/>
                                      </label>
                                      {order.status !== "preparing" && <label className="form-field">Earliest start (hotel time)
                                        <input type="time" value={estimates[order._id]?.earliestStart ?? kitchenTime(order.earliestStartAt, hotelOffset)}
                                          onChange={e => setEstimates({ ...estimates, [order._id]: { ...estimates[order._id], earliestStart: e.target.value } })}/>
                                      </label>}
                                      {["confirmed","preparing"].includes(order.status) ?
                                        <button className="btn-ghost-sm" disabled={busyOrderId === order._id}
                                          onClick={() => handleOrderAction(order._id, { action: "estimate" })}>Update estimate</button> :
                                        <small>Applied when you confirm or propose a time.</small>}
                                    </details>}
                                  <OrderTimeline order={order} hotelOffset={hotelOffset} /></td>
                                {canManageKitchen && <td>
                                  <div className="table-actions">
                                    {(order.status === "pending" ||
                                      order.status === "suggested") && (
                                      <>
                                        {order.status === "pending" && (
                                        <button
                                          type="button"
                                          className="editor-btn editor-btn-save"
                                          disabled={!canManageKitchen || busyOrderId === order._id}
                                          onClick={() =>
                                            handleOrderAction(order._id, {
                                              action: "confirm",
                                            })
                                          }
                                        >
                                          Confirm
                                        </button>
                                        )}
                                        <button
                                          type="button"
                                          className="editor-btn"
                                          disabled={!canManageKitchen || busyOrderId === order._id}
                                          onClick={() => {
                                            setOpenDeclineId(null);
                                            setOpenSuggestId(
                                              openSuggestId === order._id
                                                ? null
                                                : order._id,
                                            );
                                            setSuggestDrafts((prev) => ({
                                              ...prev,
                                              [order._id]:
                                                prev[order._id] ||
                                                slots.find(
                                                  (s) => s !== order.requestedTime,
                                                ) ||
                                                order.requestedTime,
                                            }));
                                          }}
                                        >
                                          Suggest Time
                                        </button>
                                      </>
                                    )}

                                    {nextLabel && (
                                      <button
                                        type="button"
                                        className="editor-btn editor-btn-primary"
                                        disabled={!canManageKitchen || busyOrderId === order._id}
                                        onClick={() =>
                                          handleOrderAction(order._id, {
                                            action: "advance",
                                          })
                                        }
                                      >
                                        Mark {nextLabel}
                                      </button>
                                    )}

                                    {order.status !== "served" &&
                                      order.status !== "declined" && (
                                        <button
                                          type="button"
                                          className="editor-btn editor-btn-danger"
                                          disabled={!canManageKitchen || busyOrderId === order._id}
                                          onClick={() => {
                                            setOpenSuggestId(null);
                                            setOpenDeclineId(
                                              openDeclineId === order._id
                                                ? null
                                                : order._id,
                                            );
                                          }}
                                        >
                                          Decline
                                        </button>
                                      )}
                                  </div>

                                  {openSuggestId === order._id && (
                                    <div className="kitchen-inline-action">
                                      <select
                                        value={suggestDrafts[order._id] || ""}
                                        onChange={(e) =>
                                          setSuggestDrafts((prev) => ({
                                            ...prev,
                                            [order._id]: e.target.value,
                                          }))
                                        }
                                      >
                                        {slots.map((s) => (
                                          <option key={s} value={s}>
                                            {formatTime12h(s)}
                                          </option>
                                        ))}
                                      </select>
                                      <button
                                        type="button"
                                        className="editor-btn editor-btn-primary"
                                        onClick={() =>
                                          handleOrderAction(order._id, {
                                            action: "suggest",
                                            suggestedTime: suggestDrafts[order._id],
                                          })
                                        }
                                      >
                                        Send
                                      </button>
                                    </div>
                                  )}

                                  {openDeclineId === order._id && (
                                    <div className="kitchen-inline-action">
                                      <input
                                        type="text"
                                        placeholder="Reason for declining"
                                        value={declineDrafts[order._id] || ""}
                                        onChange={(e) =>
                                          setDeclineDrafts((prev) => ({
                                            ...prev,
                                            [order._id]: e.target.value,
                                          }))
                                        }
                                      />
                                      <button
                                        type="button"
                                        className="editor-btn editor-btn-danger"
                                        onClick={() =>
                                          handleOrderAction(order._id, {
                                            action: "decline",
                                            reason: declineDrafts[order._id] || "",
                                          })
                                        }
                                      >
                                        Confirm Decline
                                      </button>
                                    </div>
                                  )}
                                </td>}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                </div>
              );
            })
          )}
        </section>}
      </div>
    </div>
  );
}
