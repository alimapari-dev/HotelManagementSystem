import OwnerComplaint from "../models/OwnerComplaint.js";
import BuffetMenu from "../models/BuffetMenu.js";
import GuestNotificationRead from "../models/GuestNotificationRead.js";
import Issue from "../models/Issue.js";
import MealPreorder from "../models/MealPreorder.js";
import Stay from "../models/Stay.js";
import { issueStatusLabels } from "./issueController.js";
import { getHotelDiningContext } from "../utils/hotelTime.js";

const orderLabels = {
  confirmed: "Confirmed", suggested: "New time proposed", preparing: "Preparing",
  ready: "Ready", served: "Served", declined: "Declined",
};

async function notificationsForStay(stay) {
  const { hotelNow } = await getHotelDiningContext();
  const [menus, issues, orders, reads, complaints] = await Promise.all([
    BuffetMenu.find({ date: { $lte: hotelNow.date }, $or: [
      { date: hotelNow.date, published: true }, { "publications.timestamp": { $gte: stay.checkIn } },
    ] }).select("date service published publishedAt publications updatedAt").lean(),
    Issue.find({ stay: stay._id, "history.guestEventId": { $exists: true } })
      .select("issue ticketCode assignedToName history.status history.timestamp history.guestEventId history.action history.assignee").lean(),
    MealPreorder.find({ stay: stay._id, "guestEvents.0": { $exists: true } }).select("dishName guestEvents").lean(),
    GuestNotificationRead.find({ stay: stay._id }).select("notificationId readAt").lean(),
    OwnerComplaint.find({ stay: stay._id }).select("acknowledgedAt answeredAt").lean(),
  ]);
  const readTimes = new Map(reads.map(({ notificationId, readAt }) => [notificationId, readAt]));
  const notices = [];
  for (const item of complaints) {
    if (item.acknowledgedAt) notices.push({
      id: "seen:" + item._id, type: "issue", createdAt: item.acknowledgedAt,
      title: "The owner acknowledged your complaint", detail: "Follow the conversation in My requests.",
    });
    if (item.answeredAt) notices.push({
      id: "reply:" + item._id, type: "issue", createdAt: item.answeredAt,
      title: "Private reply from the owner", detail: "Read the reply in My requests.",
    });
  }
  for (const menu of menus) {
    const latest = menu.publications?.at(-1);
    const events = (menu.publications || []).filter((event) => event.timestamp >= stay.checkIn);
    if (menu.published && menu.date === hotelNow.date && latest && !events.includes(latest)) events.push(latest);
    if (menu.published && menu.date === hotelNow.date && !latest) {
      events.push({ _id: menu._id, timestamp: menu.publishedAt || menu.updatedAt, kind: "published" });
    }
    for (const event of events) {
      const service = menu.service === "outside" ? "Outside-service ordering" :
        menu.service[0].toUpperCase() + menu.service.slice(1) + " menu";
      notices.push({
        id: "menu:" + event._id, type: "menu", createdAt: event.timestamp,
        title: service + (event.kind === "updated" ? " updated" : " published"), detail: menu.date,
      });
    }
  }
  for (const issue of issues) {
    for (const event of issue.history) {
      if (!event.guestEventId) continue;
      const staffName = event.assignee || issue.assignedToName || "";
      let title = issueStatusLabels[event.status];
      let detail = [issue.ticketCode, issue.issue].filter(Boolean).join(" · ");
      if (event.action === "reopened") {
        title = "Request reopened";
      } else if (event.action === "assignment_accepted" || (event.action === "accepted" && staffName)) {
        const who = staffName || "A staff member";
        title = `${who} accepted — on the way to solve your problem`;
        detail = `${who} is on the way to solve your problem · ${detail}`;
      } else if (event.action === "accepted") {
        title = "Accepted";
      } else if (event.status === "on_the_way") {
        const who = staffName || "A staff member";
        title = `${who} is on the way to solve your problem`;
      } else if (event.status === "assigned" && staffName) {
        title = `${staffName} assigned to solve your issue`;
      }
      notices.push({
        id: "issue:" + event.guestEventId, type: "issue", createdAt: event.timestamp,
        title, detail,
      });
    }
  }
  for (const order of orders) {
    for (const event of order.guestEvents) {
      notices.push({
        id: "order:" + event._id, type: "order", createdAt: event.timestamp,
        title: orderLabels[event.status], detail: [order.dishName, event.time, event.reason].filter(Boolean).join(" · "),
      });
    }
  }
  return notices.sort((left, right) => right.createdAt - left.createdAt).map((notice) => ({
    ...notice, readAt: readTimes.get(notice.id) || null,
  }));
}

export async function listNotifications(req, res) {
  try {
    const stay = await Stay.findOne({ _id: req.user.stayId, active: true }).select("checkIn").lean();
    if (!stay) return res.status(401).json({ error: "Your stay has ended." });
    const notifications = await notificationsForStay(stay);
    return res.json({ notifications, unreadCount: notifications.filter((item) => !item.readAt).length });
  } catch {
    return res.status(500).json({ error: "Could not load notifications." });
  }
}

export async function markNotificationRead(req, res) {
  try {
    const stay = await Stay.findOne({ _id: req.user.stayId, active: true }).select("checkIn").lean();
    if (!stay) return res.status(401).json({ error: "Your stay has ended." });
    const notices = await notificationsForStay(stay);
    const notification = notices.find((item) => item.id === req.params.id);
    if (!notification) return res.status(404).json({ error: "Notification not found." });
    const filter = { stay: stay._id, notificationId: notification.id };
    try {
      await GuestNotificationRead.updateOne(filter, { $setOnInsert: { readAt: new Date() } }, { upsert: true });
    } catch (error) {
      if (error.code !== 11000) throw error;
    }
    return res.sendStatus(204);
  } catch {
    return res.status(500).json({ error: "Could not mark the notification as read." });
  }
}
