import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, BedDouble, DoorOpen, KeyRound, LockKeyhole, Mail, Sparkles, UserRound, X } from "lucide-react";
import { ThemeToggle, useHotelTheme } from "../components/HotelTheme.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { getApiErrorMessage } from "../utils/session.js";
import { getHomeRouteForRole, prepareLogin, useAuth } from "../utils/auth.jsx";
import DemoPanelsDialog from "../components/DemoPanelsDialog.jsx";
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

function DemoCta({ busy, onClick }) {
  return (
    <button type="button" className="access-demo-cta" disabled={busy} onClick={onClick}>
      <Sparkles aria-hidden="true" />
      <span>Demo Accounts</span>
      <em>5 Panels <ArrowRight aria-hidden="true" /></em>
    </button>
  );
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

function prepareGuestPortal() {
  prepareLogin();
  import("../components/guest/GuestPanel.jsx").catch(() => {});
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
  const location = useLocation();
  const { user, isAuthenticated, login, guestLogin, logout, homeRoute } = useAuth();
  const { showSuccess, showError } = useToast();
  const [guest, setGuest] = useState(() => location.state?.staffSignIn !== true);
  const [useCode, setUseCode] = useState(false);
  const [email, setEmail] = useState(savedEmail);
  const [remember, setRemember] = useState(Boolean(email));
  const [submitting, setSubmitting] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const dialog = useRef(null);
  const helpDialog = useRef(null);
  const heading = useRef(null);

  function openDemoPanels() {
    dialog.current?.showModal();
  }

  async function signIn(data, isGuest, demo = false, targetRoute = null) {
    if (submitting || leaving) return;
    setSubmitting(true);
    try {
      if (isGuest) prepareGuestPortal();
      const account = isGuest ? await guestLogin(data) : await login(data.email, data.password);
      if (!isGuest && !demo) rememberEmail(remember ? data.email : "");
      showSuccess(isGuest ? `Welcome to ${account.roomName}, ${account.name}.`
        : `Signed in as ${account.name} (${account.role}).`);
      const destination = targetRoute || getHomeRouteForRole(account.role);
      const startArrival = isGuest && (destination === "/guest" || destination === "/guest/room");
      navigate(destination, {
        replace: true,
        state: startArrival ? { startArrival: true } : undefined,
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

  function toggleSide() {
    if (submitting || leaving) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGuest(prev => !prev);
      setUseCode(false);
      requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
      return;
    }
    setLeaving(true);
  }

  function closeHelpDialog() {
    const el = helpDialog.current;
    if (!el?.open) return;
    const supportsTopLayer = CSS?.supports?.("overlay", "auto") && CSS?.supports?.("transition-behavior", "allow-discrete");
    if (supportsTopLayer || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.close();
      return;
    }
    el.setAttribute("data-closing", "");
    const animations = el.getAnimations?.({ subtree: true }) || [];
    Promise.race([
      Promise.allSettled(animations.map(a => a.finished)),
      new Promise(resolve => setTimeout(resolve, 260)),
    ]).then(() => {
      el.removeAttribute("data-closing");
      if (el.open) el.close();
    });
  }

  function onHelpCancel(event) {
    event.preventDefault();
    closeHelpDialog();
  }

  function onHelpClick(event) {
    const el = helpDialog.current;
    if (!el || event.target !== el) return;
    const rect = el.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) closeHelpDialog();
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
            onClick={toggleSide}>
            {guest ? <DoorOpen aria-hidden="true" /> : <BedDouble aria-hidden="true" />}
            {guest ? "Staff sign in" : "Guest sign in"}
          </button>
          <div className="access-content" inert={leaving}>
            <form className="access-form" onFocusCapture={() => (guest ? prepareGuestPortal() : prepareLogin())} onSubmit={submit} aria-labelledby="access-title">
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
                    <button type="button" onClick={() => helpDialog.current?.showModal()}>Forgot password?</button>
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
              {guest && (
                <div className="access-mode-row">
                  <span>{useCode ? "Have a login ID?" : "Have a check-in code?"}</span>
                  <button type="button" className="access-mode-btn" disabled={submitting}
                    onClick={() => setUseCode(!useCode)}>
                    {useCode ? "Use guest login ID" : "Use a stay code"}
                  </button>
                </div>
              )}
              <div className="access-demo-strip">
                <p className="access-demo-hint">No credentials? Explore any of the 5 panels directly</p>
                <DemoCta busy={submitting} onClick={openDemoPanels} />
                <button type="button" className="access-demo-more" disabled={submitting} onClick={openDemoPanels}>
                  Guest · Staff · Chef · Admin · Super Admin
                </button>
              </div>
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

      <DemoPanelsDialog
        dialogRef={dialog}
        context={guest ? "guest" : "staff"}
        busy={submitting}
        onSelect={(account, isGuest, targetRoute) => signIn(account, isGuest, true, targetRoute)}
      />

      <dialog ref={helpDialog} className="access-dialog" closedby="any" onCancel={onHelpCancel} onClick={onHelpClick} aria-labelledby="access-dialog-title">
        <button className="access-close" type="button" aria-label="Close" onClick={closeHelpDialog}><X /></button>
        <h2 id="access-dialog-title">Forgot password?</h2>
        <p>Ask your hotel manager or account administrator to reset your staff password.</p>
        <p>For a guest login or stay code, contact the front desk.</p>
      </dialog>
    </div>
  );
}
