import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { getHomeRouteForRole, useAuth } from "../../../utils/auth.jsx";
import { getApiErrorMessage } from "../../../utils/api.js";
import { useToast } from "../../ToastProvider.jsx";
import DemoPanelsDialog from "../../DemoPanelsDialog.jsx";
import HotelBrand from "../../HotelBrand.jsx";

export default function DoorLogin({ number, onUnlocked }) {
  const { guestLogin, login, isAuthenticated, logout, homeRoute } = useAuth();
  const { showSuccess } = useToast();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("credentials");
  const demoDialog = useRef(null);

  async function enterFields(fields) {
    setBusy(true);
    setError("");
    try {
      await guestLogin(fields);
      onUnlocked?.();
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not verify your stay code."));
    } finally {
      setBusy(false);
    }
  }

  async function enterDemo(account, isGuest, targetRoute) {
    setBusy(true);
    setError("");
    try {
      if (isGuest) {
        const accountUser = await guestLogin(account);
        showSuccess(`Welcome to ${accountUser.roomName}, ${accountUser.name}.`);
        onUnlocked?.();
        if (targetRoute && targetRoute !== "/guest") {
          navigate(targetRoute, { replace: true });
        }
      } else {
        const user = await login(account.email, account.password);
        showSuccess(`Signed in as ${user.name} (${user.role}).`);
        navigate(targetRoute || getHomeRouteForRole(user.role), { replace: true });
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not sign in to this demo panel."));
    } finally {
      setBusy(false);
    }
  }

  function openDemoPanels() {
    demoDialog.current?.showModal();
  }

  async function enter(e) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    if (fields.accessCode) fields.accessCode = fields.accessCode.trim().toUpperCase();
    if (fields.accessCode && !fields.roomNumber?.trim()) delete fields.roomNumber;
    await enterFields(fields);
  }

  return (
    <div className="ga mh-checkin">
      <section className="ga-card">
        <HotelBrand />
        {isAuthenticated ? (
          <>
            <h1>You are signed in as staff</h1>
            <p>Sign out to enter a guest stay code.</p>
            <div className="ga-row">
              <button className="ga-btn" onClick={logout}>
                Sign out
              </button>
              <Link className="ga-ghost" to={homeRoute}>
                Back to work
              </Link>
            </div>
          </>
        ) : (
          <form onSubmit={enter}>
            <h1>Open your door</h1>
            <div className="ga-seg" role="group" aria-label="Sign-in method">
              <button
                type="button"
                aria-pressed={mode === "credentials"}
                onClick={() => {
                  setMode("credentials");
                  setError("");
                }}
              >
                Login ID
              </button>
              <button
                type="button"
                aria-pressed={mode === "code"}
                onClick={() => {
                  setMode("code");
                  setError("");
                }}
              >
                Stay code
              </button>
            </div>
            {mode === "credentials" ? (
              <>
                <label htmlFor="ga-id">Login ID</label>
                <input id="ga-id" name="loginId" required autoComplete="username" maxLength={100} />
                <label htmlFor="ga-pass">Password</label>
                <input
                  id="ga-pass"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                />
                <label htmlFor="ga-room">Room number</label>
                <input id="ga-room" name="roomNumber" defaultValue={number} required maxLength={100} />
              </>
            ) : (
              <>
                <label htmlFor="ga-code-room">Room number (optional)</label>
                <input id="ga-code-room" name="roomNumber" defaultValue={number} maxLength={100} />
                <label htmlFor="ga-code">Stay code</label>
                <input
                  id="ga-code"
                  className="ga-code"
                  name="accessCode"
                  required
                  autoFocus
                  autoComplete="one-time-code"
                  autoCapitalize="characters"
                  spellCheck={false}
                  minLength={6}
                  maxLength={6}
                />
              </>
            )}
            {error && (
              <p className="ga-error" role="alert">
                {error}
              </p>
            )}
            <button disabled={busy} className="ga-btn ga-wide">
              {busy ? "Checking..." : "Unlock room"} <ArrowRight />
            </button>
            <div className="ga-demo-strip">
              <p className="ga-demo-hint">No credentials? Explore any of the 5 panels directly</p>
              <button
                type="button"
                disabled={busy}
                className="ga-demo-cta"
                onClick={openDemoPanels}
              >
                <Sparkles aria-hidden="true" />
                <span>Demo Accounts</span>
                <em>5 Panels <ArrowRight aria-hidden="true" /></em>
              </button>
              <div className="ga-demo-switch">
                <button type="button" disabled={busy} onClick={openDemoPanels}>
                  Guest · Staff · Chef · Admin · Super Admin
                </button>
              </div>
            </div>
            <small>Need help signing in? Ask the front desk.</small>
          </form>
        )}
      </section>
      <DemoPanelsDialog
        dialogRef={demoDialog}
        context="guest"
        busy={busy}
        onSelect={enterDemo}
      />
    </div>
  );
}
