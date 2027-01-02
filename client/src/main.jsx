import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { HotelThemeProvider } from "./components/HotelTheme.jsx";
import { ToastProvider } from "./components/ToastProvider.jsx";
import { AuthProvider } from "./utils/auth.jsx";
import "@fontsource-variable/manrope";
import "./base.css";
const Showcase = import.meta.env.VITE_HOTEL_REHEARSAL ? lazy(() => import("./showcase/Showcase.jsx")) : null;
const PortalLayout = lazy(() => import("./components/PortalLayout.jsx"));

const AdminStaff = lazy(() => import("./pages/AdminStaff.jsx"));
const AdminTickets = lazy(() => import("./pages/AdminTickets.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const FloorPlanImport = lazy(() => import("./pages/FloorPlanImport.jsx"));
const FrontDesk = lazy(() => import("./pages/FrontDesk.jsx"));
const HotelBuilder = lazy(() => import("./pages/HotelBuilder.jsx"));
const IssueCatalogAdmin = lazy(() => import("./pages/IssueCatalogAdmin.jsx"));
const Kitchen = lazy(() => import("./pages/Kitchen.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Room3D = lazy(() => import("./pages/Room3D.jsx"));
const Rooms = lazy(() => import("./pages/Rooms.jsx"));
const SuperAdmin = lazy(() => import("./pages/SuperAdmin.jsx"));
const SuperAdminAdmins = lazy(() => import("./pages/SuperAdminAdmins.jsx"));
const SuperAdminAnalytics = lazy(() => import("./pages/SuperAdminAnalytics.jsx"));
const SuperAdminAuditLogs = lazy(() => import("./pages/SuperAdminAuditLogs.jsx"));
const SuperAdminDashboard = lazy(() => import("./pages/SuperAdminDashboard.jsx"));
const SuperAdminFloors = lazy(() => import("./pages/SuperAdminFloors.jsx"));
const SuperAdminPermissions = lazy(() => import("./pages/SuperAdminPermissions.jsx"));
const SuperAdminRooms = lazy(() => import("./pages/SuperAdminRooms.jsx"));
const SuperAdminSettings = lazy(() => import("./pages/SuperAdminSettings.jsx"));

const loadGuestPanel = () => import("./components/guest/GuestPanel.jsx");
const GuestPanel = lazy(loadGuestPanel);
if (typeof window !== "undefined") {
  const prefetchGuest = () => loadGuestPanel().catch(() => {});
  if ("requestIdleCallback" in window) window.requestIdleCallback(prefetchGuest, { timeout: 1500 });
  else setTimeout(prefetchGuest, 400);
}
const SuperAdminGuestMap = lazy(() => import("./pages/SuperAdminGuestMap.jsx"));

function LegacyRoomLink({ editor }) {
  const { id } = useParams();
  const page = editor ? "/super-admin/hotel-builder" : "/admin/map";
  return <Navigate to={page + "?roomId=" + encodeURIComponent(id)} replace />;
}

function InPortal({ panel, title, subtitle, children }) {
  return (
    <PortalLayout panel={panel} title={title} subtitle={subtitle}>
      {children}
    </PortalLayout>
  );
}

createRoot(document.getElementById("root")).render(
  <HotelThemeProvider><ToastProvider>
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="room-3d-state" role="status">Loading…</div>}>
          <Routes>
            {Showcase && <Route path="/showcase" element={<Showcase />} />}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />

            {/* USER PANEL — HOTEL GUEST */}
            <Route
              path="/guest/*"
              element={
                <Suspense
                  fallback={
                    <div className="mh-route-loading" role="status">
                      <span>Opening your arrival…</span>
                    </div>
                  }
                >
                  <GuestPanel />
                </Suspense>
              }
            />

            {/* ADMIN PANEL — HOTEL MANAGER & OPERATIONAL SUBROLES */}
            {["/admin", "/super-admin"].map(base => {
              const access = roles => base === "/super-admin" ? ["super_admin"] : roles;
              const operators = ["admin", "frontdesk", "housekeeping", "maintenance"];
              const reception = ["admin", "frontdesk"];
              return <Route key={base} path={base}>
                <Route index element={<Navigate to={base + "/dashboard"} replace />} />
                <Route path="dashboard" element={<ProtectedRoute allowedRoles={access(reception)}><Dashboard /></ProtectedRoute>} />
                <Route path="map" element={<ProtectedRoute allowedRoles={access(operators)}><InPortal panel="admin"><Room3D adminView /></InPortal></ProtectedRoute>} />
                <Route path="tickets" element={<ProtectedRoute allowedRoles={access(operators)}><AdminTickets /></ProtectedRoute>} />
                <Route path="staff" element={<ProtectedRoute allowedRoles={access(operators)}><AdminStaff /></ProtectedRoute>} />
                <Route path="guests" element={<ProtectedRoute allowedRoles={access(reception)}><InPortal panel="admin" title="Guests"><FrontDesk /></InPortal></ProtectedRoute>} />
                <Route path="rooms" element={<ProtectedRoute allowedRoles={access(operators)}><Rooms /></ProtectedRoute>} />
                <Route path="dining" element={<ProtectedRoute allowedRoles={access(["admin", "chef"])}><InPortal panel="admin" title="Dining"><Kitchen /></InPortal></ProtectedRoute>} />
                <Route path="catalog" element={<ProtectedRoute allowedRoles={access(["admin"])}><InPortal panel="admin" title="Issue catalog"><IssueCatalogAdmin /></InPortal></ProtectedRoute>} />
              </Route>;
            })}

            <Route path="/super-admin/tools" element={
              <ProtectedRoute allowedRoles={["super_admin"]}><SuperAdminDashboard /></ProtectedRoute>
            } />
            <Route path="/super-admin/digital-twin" element={
              <ProtectedRoute allowedRoles={["super_admin"]}><InPortal panel="super_admin" title="Hotel digital twin"><Room3D /></InPortal></ProtectedRoute>
            } />
            <Route
              path="/super-admin/hotel-builder"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <HotelBuilder />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/ai-floorplan"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <InPortal panel="super_admin" title="AI Floor Plan Generator" subtitle="Upload architectural plans, detect rooms, verify, and publish">
                    <FloorPlanImport />
                  </InPortal>
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/floors"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminFloors />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/room-configuration"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminRooms />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/ticket-log"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <InPortal panel="super_admin" title="Ticket Command Center" subtitle="Persistent SLA timers, history, and owner overrides">
                    <SuperAdmin />
                  </InPortal>
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/analytics"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/admins"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminAdmins />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/permissions"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminPermissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/audit-logs"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminAuditLogs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/super-admin/settings"
              element={
                <ProtectedRoute allowedRoles={["super_admin"]}>
                  <SuperAdminSettings />
                </ProtectedRoute>
              }
            />

            <Route path="/admin/guest-map" element={
              <ProtectedRoute allowedRoles={["admin"]} requireTourPublisher>
                <Suspense fallback={<p role="status">Loading map editor…</p>}><SuperAdminGuestMap /></Suspense>
              </ProtectedRoute>
            } />
            <Route path="/super-admin/guest-map" element={
              <ProtectedRoute allowedRoles={["super_admin"]}>
                <Suspense fallback={<p role="status">Loading map editor…</p>}><SuperAdminGuestMap /></Suspense>
              </ProtectedRoute>
            } />

            {/* SECURE LEGACY ROUTE REDIRECTS */}
            <Route path="/dashboard" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/rooms" element={<Navigate to="/admin/rooms" replace />} />
            <Route path="/room-3d" element={<Navigate to="/admin/map" replace />} />
            <Route path="/room-3d/:id" element={<LegacyRoomLink />} />
            <Route path="/room-editor" element={<Navigate to="/super-admin/hotel-builder?tab=room" replace />} />
            <Route path="/room-editor/:id" element={<LegacyRoomLink editor />} />
            <Route path="/map-editor" element={<Navigate to="/super-admin/hotel-builder" replace />} />
            <Route path="/import" element={<Navigate to="/super-admin/ai-floorplan" replace />} />
            <Route path="/catalog" element={<Navigate to="/admin/catalog" replace />} />
            <Route path="/tasks" element={<Navigate to="/admin/staff" replace />} />
            <Route path="/frontdesk" element={<Navigate to="/admin/guests" replace />} />
            <Route path="/kitchen" element={<Navigate to="/admin/dining" replace />} />
            <Route path="/dining" element={<Navigate to="/guest/dining" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  </ToastProvider></HotelThemeProvider>,
);
