import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { prepareLogin, useAuth } from "../../../utils/auth.jsx";
import { getApiErrorMessage } from "../../../utils/session.js";
import HotelBrand from "../../HotelBrand.jsx";

export default function DoorLogin({ number }) {
  const { guestLogin, isAuthenticated, logout, homeRoute } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("credentials");

  async function enter(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const fields = Object.fromEntries(new FormData(e.currentTarget));
      if (fields.accessCode) fields.accessCode = fields.accessCode.trim().toUpperCase();
      if (fields.accessCode && !fields.roomNumber?.trim()) delete fields.roomNumber;
      await guestLogin(fields);
      // Stay at the door. The authenticated room extends the current scroll path.
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not verify your stay code."));
    } finally {
      setBusy(false);
    }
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
          <form onFocusCapture={prepareLogin} onSubmit={enter}>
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
            <small>Need help signing in? Ask the front desk.</small>
          </form>
        )}
      </section>
    </div>
  );
}
