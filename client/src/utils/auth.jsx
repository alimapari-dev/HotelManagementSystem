import { createContext, useContext, useState } from "react";
import { readStoredAuth, writeStoredAuth } from "./session.js";

// Fetch the HTTP client on form focus. The submit handler also covers
// autofill, demo sign-in and any chunk loading error.
export function prepareLogin() {
  import("./api.js").catch(() => {});
}

const AuthContext = createContext(null);

export function getHomeRouteForRole(role) {
  switch (role) {
    case "super_admin":
      return "/super-admin/dashboard";
    case "admin":
      return "/admin/dashboard";
    case "frontdesk":
      return "/admin/guests";
    case "housekeeping":
    case "maintenance":
      return "/admin/staff";
    case "chef":
      return "/admin/dining";
    case "guest_stay":
    case "guest":
      return "/guest";
    default:
      return "/login";
  }
}

export function roleMatches(userRole, allowedRoles = []) {
  if (!userRole) return false;
  if (userRole === "super_admin" && allowedRoles.includes("admin")) {
    return true;
  }
  return allowedRoles.includes(userRole);
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readStoredAuth);

  async function signIn(path, payload) {
    const { api } = await import("./api.js");
    const { data } = await api.post(path, payload);
    const next = { token: data.token, user: data.user };
    writeStoredAuth(next);
    setAuth(next);
    return data.user;
  }

  function login(email, password) {
    return signIn("/api/auth/login", { email, password });
  }

  function guestLogin(credentials) {
    const payload = typeof credentials === "string" ? { accessCode: credentials } : credentials;
    return signIn("/api/auth/guest-login", payload);
  }

  async function refreshIdentity() {
    const { token } = readStoredAuth();
    if (!token) return;
    try {
      const { api } = await import("./api.js");
      const { data } = await api.get("/api/auth/me");
      if (readStoredAuth().token !== token) return;
      const next = { token, user: data.user };
      writeStoredAuth(next);
      setAuth(next);
    } catch (error) {
      if (error.response?.status === 401 && readStoredAuth().token === token) logout();
    }
  }

  function logout() {
    writeStoredAuth(null);
    setAuth({ token: null, user: null });
  }

  const role = auth.user?.role || null;
  const value = {
    user: auth.user,
    token: auth.token,
    role,
    isAuthenticated: Boolean(auth.token && auth.user),
    isSuperAdmin: role === "super_admin",
    isAdmin: role === "admin" || role === "super_admin",
    isStrictAdmin: role === "admin",
    canBuildStructure: role === "super_admin",
    isChef: role === "chef",
    canManageKitchen: role === "chef",
    canObserveKitchen: ["chef", "admin", "super_admin"].includes(role),
    isGuestStay: role === "guest_stay",
    canUpdateStatus: ["super_admin", "admin", "frontdesk", "housekeeping", "maintenance"].includes(role),
    homeRoute: getHomeRouteForRole(role),
    login,
    guestLogin,
    refreshIdentity,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
