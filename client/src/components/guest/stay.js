import { useCallback, useEffect, useRef, useState } from "react";
import { useRoomSocket } from "../../utils/useRoomSocket.js";
import { api, getApiErrorMessage, readStoredAuth } from "../../utils/api.js";
import { useAuth } from "../../utils/auth.jsx";
import { useToast } from "../ToastProvider.jsx";
import { matchesStay, ownTickets } from "./scope.js";

const paths = {
  home: "/api/guest/my-room", food: "/api/dining/today", inbox: "/api/guest/notifications",
};

// Only authenticated stays need the socket client. Keep this subscription
// mounted as guest services open and close over the public camera.
export default function StayFeed({ publish, session }) {
  const data = useStay();
  const { home, food, inbox, offline, errors, isReconnecting, mapRevision } = data;
  useEffect(() => {
    publish({ ...data, session });
  }, [session, publish, home, food, inbox, offline, errors, isReconnecting, mapRevision]);
  return null;
}

export function useStay() {
  const { user, logout, token } = useAuth();
  const { showError, showSuccess } = useToast();
  const lastIssueToast = useRef("");
  const [home, setHome] = useState(null);
  const [food, setFood] = useState(null);
  const [inbox, setInbox] = useState(null);
  const [mapRevision, setMapRevision] = useState(0);
  const [errors, setErrors] = useState({});
  const [offline, setOffline] = useState(!navigator.onLine);
  const pending = useRef({});
  const session = useRef({ logout, alive: true });
  session.current.logout = logout;
  const current = useCallback(() => session.current.alive && readStoredAuth().token === token, [token]);
  const expire = useCallback(() => {
    if (!current()) return;
    session.current.alive = false;
    session.current.logout();
    showError("Your stay session has ended. Please sign in again.");
  }, [current, showError]);

  const refresh = useCallback(async (section) => {
    if (!current()) return;
    pending.current[section]?.abort();
    const controller = new AbortController();
    pending.current[section] = controller;
    try {
      const { data } = await api.get(paths[section], { signal: controller.signal });
      if (!current() || controller.signal.aborted) return;
      if (section !== "inbox" && !matchesStay(data, user)) return expire();
      if (section === "home") {
        setHome({
          guestName: data.stay.guestName, checkIn: data.stay.checkIn,
          complaints: data.complaints || [], clockOffset: Date.parse(data.serverTime) - Date.now() || 0,
          tickets: ownTickets(data, user), room: data.room, catalog: data.catalog,
          hotelName: data.hotelName || "Your hotel",
        });
      } else if (section === "food") {
        setFood({
          menus: data.menus, orders: data.preorders.filter((order) => order.stay === user.stayId), now: data.hotelNow,
        });
      } else {
        setInbox(data);
      }
      setErrors((prev) => prev[section] ? { ...prev, [section]: "" } : prev);
    } catch (err) {
      if (!current() || controller.signal.aborted) return;
      if (err.response?.status === 401 || (section === "home" && err.response?.status === 403)) return expire();
      setErrors((prev) => ({ ...prev, [section]: getApiErrorMessage(err, "Could not refresh this section.") }));
    } finally {
      if (pending.current[section] === controller) delete pending.current[section];
    }
  }, [current, user, expire]);

  const sync = useCallback(() => {
    clearTimeout(session.current.bootstrap);
    refresh("home");
    refresh("food");
    refresh("inbox");
    setMapRevision((version) => version + 1);
  }, [refresh]);

  useEffect(() => {
    session.current.alive = true;
    function online() {
      setOffline(false);
      sync();
    }
    function lost() {
      setOffline(true);
    }
    function visible() {
      if (!document.hidden) sync();
    }
    // Normally take the first snapshot just after joining the stay channel.
    // If the socket stalls, allow REST alone to unlock the room. A late
    // session:ready must still resync to cover events before subscription.
    session.current.bootstrap = setTimeout(sync, 150);
    const id = setInterval(visible, 30000);
    window.addEventListener("online", online);
    window.addEventListener("offline", lost);
    document.addEventListener("visibilitychange", visible);
    return () => {
      session.current.alive = false;
      clearTimeout(session.current.bootstrap);
      Object.values(pending.current).forEach((controller) => controller.abort());
      clearInterval(id);
      window.removeEventListener("online", online);
      window.removeEventListener("offline", lost);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [sync]);

  function changed(section, payload) {
    if (payload.stay !== user.stayId || !current()) return;
    refresh(section);
    refresh("inbox");
  }

  const { isReconnecting } = useRoomSocket({
    onReconnect: sync,
    onSessionReady: sync,
    onSessionEnded: expire,
    onGuestMenuChanged: () => {
      refresh("food");
      refresh("inbox");
    },
    onGuestMapChanged: () => setMapRevision((version) => version + 1),
    onComplaintChanged: () => { refresh("home"); refresh("inbox"); },
    onIssueCreated: (ticket) => changed("home", ticket),
    onIssueUpdated: (ticket) => {
      if (ticket?.stay === user.stayId && current()) {
        const staffName = ticket.assignedToName || "A staff member";
        const key = [ticket._id, ticket.status, ticket.acceptedAt || "", ticket.assignedToName || ""].join(":");
        if (key !== lastIssueToast.current) {
          lastIssueToast.current = key;
          if (ticket.status === "on_the_way" || (ticket.status === "assigned" && ticket.acceptedAt)) {
            showSuccess(`${staffName} accepted your request and is on the way to solve your problem.`);
          } else if (ticket.status === "in_progress") {
            showSuccess(`${staffName} has started working on your issue.`);
          } else if (ticket.status === "resolved") {
            showSuccess(`Your issue (${ticket.issue}) has been resolved.`);
          } else if (ticket.status === "assigned" && ticket.assignedToName) {
            showSuccess(`${staffName} has been assigned to solve your issue.`);
          }
        }
      }
      changed("home", ticket);
    },
    onPreorderCreated: (order) => changed("food", order),
    onPreorderUpdated: (order) => changed("food", order),
  });

  async function mutate(method, path, body, section) {
    if (!current()) return;
    try {
      const result = await api[method](path, body);
      if (!current()) return;
      await refresh(section);
      if (section !== "inbox") refresh("inbox");
      return result;
    } catch (err) {
      if (err.response?.status === 401) expire();
      else if (err.response?.status === 403) {
        await refresh("home");
        if (current()) throw new Error(getApiErrorMessage(err, "This service is unavailable for your stay."));
      }
      else throw new Error(getApiErrorMessage(err, "Unable to send. Check your connection and try again."));
    }
  }

  return {
    home, food, inbox, sync, errors, offline, isReconnecting, mapRevision,
    post: (path, body, section) => mutate("post", path, body, section),
    markRead: (id) => mutate("patch", "/api/guest/notifications/" + encodeURIComponent(id) + "/read", {}, "inbox"),
  };
}
