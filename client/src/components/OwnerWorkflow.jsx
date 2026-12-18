import { Link } from "react-router-dom";
import { slaText } from "../utils/operationsTime.js";
import { ticketLabels } from "./guest/serviceAdapter.js";
import OwnerInsights from "./OwnerInsights.jsx";

export default function OwnerWorkflow({ data, now }) {
  const tickets = data.ticketQueue.slice(0, 5);
  const staff = [...data.staffWorkload].sort((a, b) => b.active - a.active).slice(0, 5);
  const activeOrders = data.kitchen.statuses.reduce((count, item) =>
    count + (["pending", "suggested", "confirmed", "preparing", "ready"].includes(item.label) ? item.count : 0), 0);

  return <div className="owner-workflow" id="manager-workflow">
    <OwnerInsights data={data} />
    <section className="panel-card owner-ticket-preview">
      <div className="card-header-row"><h2>Manager workflow</h2>
        <Link to="/super-admin/tickets?active=true">All tickets</Link>
      </div>
      {tickets.length ? <div className="table-wrap"><table className="data-table">
        <thead><tr><th>Request</th><th>Assigned to</th><th>Status</th><th>Deadline</th></tr></thead>
        <tbody>{tickets.map(ticket => <tr key={ticket.id}>
          <td><Link to={"/super-admin/tickets?ticket=" + ticket.id}>{ticket.title}</Link>
            <small className="block-muted">{ticket.location.name}</small></td>
          <td>{ticket.assignee || "Unassigned"}</td>
          <td>{ticketLabels[ticket.status] || ticket.status.replaceAll("_", " ")}</td>
          <td className={now >= Date.parse(ticket.slaDueAt) ? "ops-overdue" : undefined}>{slaText(ticket, now)}</td>
        </tr>)}</tbody>
      </table></div> : <p className="owner-empty">No open tickets.</p>}
    </section>

    <div className="owner-detail-grid">
      <section className="panel-card">
        <div className="card-header-row"><h2>Staff workload</h2><Link to="/super-admin/staff">View team</Link></div>
        {staff.length ? <ul className="owner-simple-list">{staff.map(person => <li key={person.id}>
          <span>{person.name}</span><span>{person.active} active{person.overdue > 0 && <small className="ops-overdue">{person.overdue} overdue</small>}</span>
        </li>)}</ul> : <p className="owner-empty">No staff accounts.</p>}
      </section>
      <section className="panel-card">
        <div className="card-header-row"><h2>Kitchen today</h2><Link to="/super-admin/dining">View progress</Link></div>
        <ul className="owner-simple-list">
          <li><span>Active orders</span><strong>{activeOrders}</strong></li>
          <li><span>Awaiting confirmation</span><strong>{data.pendingFoodOrders}</strong></li>
          <li><span>Delayed orders</span><strong>{data.kitchen.delayed}</strong></li>
        </ul>
      </section>
    </div>

    <section className="panel-card">
      <div className="card-header-row"><h2>Recent activity</h2><Link to="/super-admin/audit-logs">Activity log</Link></div>
      {data.activities.length ? <ul className="owner-activity-list">{data.activities.slice(0, 5).map(item => {
        const route = item.ticketId ? "/super-admin/tickets?ticket=" + item.ticketId
          : item.orderId ? "/super-admin/dining?order=" + item.orderId : item.roomId ? "/super-admin/rooms" : null;
        return <li key={item.id}>
          {route ? <Link to={route}>{item.message}</Link> : <span>{item.message}</span>}
          <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</time>
        </li>;
      })}</ul> : <p className="owner-empty">No recent activity.</p>}
    </section>
  </div>;
}
