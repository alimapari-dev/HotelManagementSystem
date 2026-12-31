import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BedDouble, DoorOpen, KeyRound, LockKeyhole, Mail, UserRound, X } from "lucide-react";
import { ThemeToggle, useHotelTheme } from "../components/HotelTheme.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { getApiErrorMessage } from "../utils/session.js";
import { getHomeRouteForRole, prepareLogin, useAuth } from "../utils/auth.jsx";
import { demoTeams } from "../../../shared/demoStaff.js";
import HotelBrand from "../components/HotelBrand.jsx";
import HotelOrb from "./HotelOrb.jsx";
import "./login.css";

const emailKey = "hotel3d.rememberedEmail";

function savedEmail() {
  try { return localStorage.getItem(emailKey) || ""; }
  catch { return ""; }
}

function rememberEmail(value) {
  try {
    if (value) localStorage.setItem(emailKey, value);
    else localStorage.removeItem(emailKey);
  } catch { /* Storage may be disabled. */ }
}

function Field({ icon: Icon, label, type = "text", ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="access-field">
      <Icon aria-hidden="true" />
      <input type={visible ? "text" : type} placeholder={label} aria-label={label} required {...props} />
      {type === "password" && (
        <button type="button" aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button>
      )}
    </div>
  );
}

function Welcome({ guest }) {
  return (
    <>
      <div className="access-intro">
        <Link className="access-logo" to="/" title="InnSight sign in">
          <HotelBrand />
        </Link>
        <div className="access-copy">
          <h2>{guest ? "Hello, friend" : "Welcome back"}</h2>
          <strong>{guest ? "Your stay starts here" : "Your hotel in one place"}</strong>
          <p>{guest ? "Explore dining, request room service and get help from the front desk."
            : "Manage rooms, guest requests and daily operations from your dashboard."}</p>
        </div>
      </div>
      <div className="access-art" aria-hidden="true">
        <div className="access-orb access-large" />
        <div className="access-orb access-small" />
        <div className="access-orb access-hotel"><HotelOrb /></div>
      </div>
    </>
  );
}

export default function Login() {
  const theme = useHotelTheme();
  const navigate = useNavigate();
  const { user, isAuthenticated, login, guestLogin, logout, homeRoute } = useAuth();
  const { showSuccess, showError } = useToast();
  const [guest, setGuest] = useState(true);
  const [useCode, setUseCode] = useState(false);
  const [email, setEmail] = useState(savedEmail);
  const [remember, setRemember] = useState(Boolean(email));
  const [submitting, setSubmitting] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [panel, setPanel] = useState(null);
  const [demoDepartment, setDemoDepartment] = useState("management");
  const demoTeam = demoTeams.find(team => team.department === demoDepartment);
  const dialog = useRef(null);
  const heading = useRef(null);

  function openPanel(name) {
    setPanel(name);
    dialog.current.showModal();
  }

  async function signIn(data, isGuest, demo = false) {
    if (submitting || leaving) return;
    setSubmitting(true);
    try {
      const account = isGuest ? await guestLogin(data) : await login(data.email, data.password);
      if (!isGuest && !demo) rememberEmail(remember ? data.email : "");
      showSuccess(isGuest ? `Welcome to ${account.roomName}, ${account.name}.`
        : `Signed in as ${account.name} (${account.role}).`);
      navigate(getHomeRouteForRole(account.role), {
        replace: true,
        state: isGuest ? { startArrival: true } : undefined,
      });
    } catch (err) {
      showError(getApiErrorMessage(err, "Sign-in failed. Please try again."));
    } finally {
      setSubmitting(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.accessCode) data.accessCode = data.accessCode.trim().toUpperCase();
    if (data.accessCode && !data.roomNumber?.trim()) delete data.roomNumber;
    signIn(data, guest);
  }

  function demo(account, isGuest = false) {
    dialog.current.close();
    signIn(account, isGuest, true);
  }

  function switchSides() {
    if (!leaving) return;
    setGuest(!guest);
    setUseCode(false);
    setLeaving(false);
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="access-page" data-theme={theme}>
      <div className="access-card">
        <div key={guest} className={`access-scene ${guest ? "is-guest" : ""} ${leaving ? "is-leaving" : ""}`}>
          <svg className="access-wave" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="access-blue" x2="0" y2="1" gradientUnits="objectBoundingBox">
                <stop stopColor="var(--hero)" />
                <stop offset="1" stopColor="var(--hero-deep)" />
              </linearGradient>
            </defs>
            <path fill="url(#access-blue)" onAnimationEnd={switchSides}
              d="M-10 -10 H459 C540 183 469 406 284 500 C197 546 91 559 -10 566 Z" />
          </svg>
          <Welcome guest={guest} />
          <button type="button" className="access-role-switch" disabled={submitting || leaving}
            onClick={() => setLeaving(true)}>
            {guest ? <DoorOpen aria-hidden="true" /> : <BedDouble aria-hidden="true" />}
            {guest ? "Staff sign in" : "Guest sign in"}
          </button>
          <div className="access-content" inert={leaving}>
            <form className="access-form" onFocusCapture={prepareLogin} onSubmit={submit} aria-labelledby="access-title">
              <header>
                <h1 id="access-title" ref={heading} tabIndex={-1}>
                  {!guest ? "Sign in" : useCode ? "Stay code" : "Guest sign in"}
                </h1>
                <p>{!guest ? "Enter your staff credentials to continue."
                  : useCode ? "Enter the stay code from the front desk." : "Use the details you received at check-in."}</p>
              </header>

              {!guest ? (
                <>
                  <Field icon={Mail} label="Email address" type="email" name="email" autoComplete="username"
                    value={email} onChange={e => setEmail(e.target.value)} />
                  <Field icon={LockKeyhole} label="Password" type="password" name="password" autoComplete="current-password" />
                  <div className="access-options">
                    <label><input type="checkbox" checked={remember} onChange={e => {
                      setRemember(e.target.checked);
                      if (!e.target.checked) rememberEmail("");
                    }} /> Remember email</label>
                    <button type="button" onClick={() => openPanel("help")}>Forgot password?</button>
                  </div>
                </>
              ) : useCode ? (
                <>
                <Field icon={BedDouble} label="Room number (optional)" name="roomNumber" required={false} maxLength={100} />
                <Field icon={KeyRound} label="Stay access code" name="accessCode" autoComplete="one-time-code"
                  autoCapitalize="characters" spellCheck={false} maxLength={10} />
                </>
              ) : (
                <>
                  <Field icon={UserRound} label="Login ID" name="loginId" autoComplete="username" maxLength={100} />
                  <Field icon={BedDouble} label="Room number" name="roomNumber" maxLength={100} />
                  <Field icon={LockKeyhole} label="Password" type="password" name="password" autoComplete="current-password" />
                </>
              )}

              <button type="submit" className="access-submit" disabled={submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </button>
              {guest ? (
                <>
                  <span className="access-divider">or</span>
                  <button type="button" className="access-alt" disabled={submitting}
                    onClick={() => setUseCode(!useCode)}>
                    {useCode ? <UserRound /> : <KeyRound />}
                    {useCode ? "Use guest login ID" : "Use a stay code"}
                  </button>
                </>
              ) : (
                <p className="access-switch">
                  Exploring the portal?{" "}
                  <button type="button" disabled={submitting} onClick={() => openPanel("demo")}>Try a demo</button>
                </p>
              )}
            </form>
          </div>
        </div>
        <div className="access-tools">
          {isAuthenticated && <>
            <Link to={homeRoute} title={user.name}>Open portal</Link>
            <button type="button" onClick={logout}>Sign out</button>
          </>}
          <ThemeToggle />
        </div>
      </div>

      <dialog ref={dialog} className="access-dialog" aria-labelledby="access-dialog-title">
        <button className="access-close" type="button" aria-label="Close" onClick={() => dialog.current.close()}><X /></button>
        {panel === "demo" ? <>
          <h2 id="access-dialog-title">Demo accounts</h2>
          <label className="access-team">
            Department
            <select value={demoDepartment} onChange={event => setDemoDepartment(event.target.value)}>
              {demoTeams.map(team => <option key={team.department} value={team.department}>{team.label}</option>)}
            </select>
          </label>
          {demoTeam.members.map(({ email, name }) => (
            <button className="access-alt access-member" key={email} onClick={() => demo({ email, password: "password123" })}>
              {name}<small>{email}</small>
            </button>
          ))}
          <button className="access-alt" onClick={() => demo({ email: "owner@hotel3d.local", password: "password123" })}>Owner (Super Admin)</button>
          <button className="access-alt" onClick={() => demo({ accessCode: "201VIP" }, true)}>Guest · Room 201 (201VIP)</button>
          <button className="access-alt" onClick={() => demo({ accessCode: "N301VIP" }, true)}>Guest · North Garden N301 (N301VIP)</button>
          <button className="access-alt" onClick={() => demo({ accessCode: "T501VIP" }, true)}>Guest · Skyline Penthouse T501 (T501VIP)</button>
        </> : <>
          <h2 id="access-dialog-title">Forgot password?</h2>
          <p>Ask your hotel manager or account administrator to reset your staff password.</p>
          <p>For a guest login or stay code, contact the front desk.</p>
        </>}
      </dialog>
    </div>
  );
}
