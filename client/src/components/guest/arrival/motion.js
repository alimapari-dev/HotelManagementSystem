import { useLayoutEffect, useRef, useState } from "react";
import { advanceFlight, chapters, clamp, DOOR, ease, SKY_END, skyAt, TITLE_END } from "./path.js";

export function useJourney(privateReady, restored, prepared, freshArrival = false) {
  const posterLayer = useRef(null);
  const welcome = useRef(null);
  const skyLayer = useRef(null);
  const shade = useRef(null);
  const railProgress = useRef(null);
  const guideProgress = useRef(null);
  // Keep the threshold at the same scroll position through login and toolbar resizes.
  const [travel] = useState(() => Math.round(Math.max(650, Math.min(1100, window.innerHeight)) * 12));
  const state = useRef({ p: restored && !freshArrival ? 1 : 0, orbit: 0, tilt: 0 });
  const [ui, setUi] = useState({
    chapter: restored && !freshArrival ? chapters.length - 1 : 0,
    atDoor: false,
    inRoom: restored && !freshArrival,
    showSky: freshArrival || !restored,
  });
  const controls = useRef({});
  useLayoutEffect(() => {
    state.current.prepared = prepared;
    if (prepared) controls.current.resume?.();
  }, [prepared]);
  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    // Measure the browser's own cadence while loading. A stable 30 Hz screen
    // should not trigger the same resolution cuts as missed frames at 60 Hz.
    const samples = [];
    let id, last;
    function sample(now) {
      if (last && now - last >= 1 && now - last < 50) samples.push(now - last);
      last = now;
      if (samples.length >= 12) {
        state.current.interval = samples.sort((a, b) => a - b)[2];
      } else if (now - started < 1500) id = requestAnimationFrame(sample);
    }
    const started = performance.now();
    id = requestAnimationFrame(sample);
    return () => {
      cancelAnimationFrame(id);
      history.scrollRestoration = previous;
    };
  }, []);
  useLayoutEffect(() => {
    const sky = {};
    const scroll = document.scrollingElement;
    const motion = state.current;
    const end = privateReady ? 1 : DOOR;
    const distance = Math.round(end * travel);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = preference.matches;
    motion.reduced = reduced;
    motion.velocity = 0;
    let lastUi = -1, navigation = null, frame = 0, lastTime = null;
    let target = 0;

    function paint(p, inFrame = false) {
      motion.p = p;
      if (p < 0.936) motion.orbit = motion.tilt = motion.orbitGoal = motion.tiltGoal = 0;
      if (p < SKY_END || motion.wasSky !== false) {
        const { title, drift, rail } = skyAt(p, sky);
        if (skyLayer.current && (p <= TITLE_END || motion.title !== title)) {
          skyLayer.current.style.opacity = title;
          welcome.current.style.setProperty("--drift", drift);
        }
        motion.title = title;
        if (motion.rail !== rail) {
          railProgress.current.parentElement.style.setProperty("--mh-rail-opacity", rail);
          shade.current.style.opacity = rail;
        }
        motion.rail = rail;
        if (posterLayer.current) posterLayer.current.style.setProperty("--flight", Math.min(1, p / 0.154));
        motion.wasSky = p < SKY_END;
      }
      // Only two strips change on every frame. Setting an inherited custom
      // property on the panel invalidated styles throughout the guest UI.
      if (railProgress.current) railProgress.current.style.transform = "scaleY(" + p + ")";
      if (guideProgress.current) guideProgress.current.style.transform = "scaleX(" + p + ")";
      let chapter = chapters.length - 1;
      while (chapter > 0 && p < chapters[chapter][0] - 0.022) chapter--;
      const atDoor = !privateReady && p === DOOR;
      const inRoom = privateReady && p === 1;
      const showSky = p < SKY_END;
      const unlocked = privateReady && p >= DOOR - 0.002 && p < 0.856;
      const skyPassed = p >= TITLE_END;
      const key = chapter + 8 * atDoor + 16 * inRoom + 32 * showSky + 64 * unlocked + 128 * skyPassed;
      if (lastUi !== key) {
        lastUi = key;
        setUi({ chapter, atDoor, inRoom, showSky, unlocked, skyPassed });
      }
      if (!inFrame) motion.invalidate?.();
    }

    // Let Fiber own the only frame loop once the scene is ready. The poster
    // and the no-WebGL fallback still work without a mounted renderer.
    function schedule() {
      if (motion.prepared && motion.invalidate) {
        motion.frame = tick;
        motion.invalidate();
      } else frame = requestAnimationFrame(tick);
    }
    // A lost context can unmount Fiber while it owns the next tick. Transfer
    // that tick to the DOM loop so the fallback remains navigable.
    motion.detach = () => {
      if (motion.frame) {
        motion.frame = null;
        schedule();
      }
    };
    function tick(now) {
      const inRenderer = !!motion.frame;
      frame = 0;
      motion.frame = null;
      const elapsed = lastTime === null ? (motion.interval || 1000 / 60) : now - lastTime;
      lastTime = now;
      if (navigation) {
        const { start, from, duration, to } = navigation;
        const u = clamp((now - start) / duration);
        const y = from + (to - from) * ease(0, 1, u);
        scroll.scrollTop = y;
        target = progress(y);
        if (u === 1) navigation = null;
      }
      // Allow a short, responsive push into the cloud poster during startup.
      // Stay above the first opening until WebGL has submitted its first draw.
      let goal = target;
      if (!motion.prepared && motion.p < 0.032 && !reduced) goal = Math.min(goal, 0.023);
      // Never open onto missing furniture. Keep native scroll and the latest
      // target, sleep at the threshold, and resume when the suite is ready.
      if (motion.p <= DOOR && motion.plan && motion.readyPlan !== motion.plan) {
        goal = Math.min(goal, DOOR);
      }
      const next = advanceFlight(motion.p, goal, elapsed, motion);
      motion.scrolling = !!navigation || next !== goal;
      if (next !== motion.p) paint(next, inRenderer || !motion.prepared);
      if (motion.scrolling) schedule();
    }
    function progress(y) {
      // Scroll positions can be fractional on zoomed or high-density displays.
      if (y >= distance - 1) return end;
      return Math.max(0, y / travel);
    }
    function track() {
      // Read once in the passive scroll event. During programmatic moves
      // the unrounded position is already known, avoiding a layout read.
      if (!navigation) target = progress(scroll.scrollTop);
      if (frame || motion.frame) return;
      if (!navigation && target === motion.p) return;
      if (reduced) paint(target);
      else {
        // A scroll event can arrive after this refresh's rAF timestamp.
        // Start with one measured tick instead of losing the first frame.
        lastTime = null;
        motion.scrolling = true;
        schedule();
      }
    }
    function stop() {
      if (navigation) target = progress(scroll.scrollTop);
      navigation = null;
    }
    function go(requested, duration) {
      const goal = Math.max(0, Math.min(requested, end));
      const to = goal === SKY_END ? Math.ceil(goal * travel) : Math.round(goal * travel);
      if (reduced || duration === 0 || (!motion.prepared && goal >= DOOR)) {
        stop();
        cancelAnimationFrame(frame);
        motion.frame = null;
        frame = 0;
        motion.scrolling = false;
        motion.velocity = 0;
        scroll.scrollTop = to;
        paint(goal);
        return;
      }
      navigation = {
        from: scroll.scrollTop, to, start: performance.now(),
        duration: 1000 * (duration ?? Math.max(0.48, Math.abs(goal - motion.p) * 4.25)),
      };
      track();
    }
    function updatePreference() {
      reduced = motion.reduced = controls.current.reduced = preference.matches;
      if (reduced) go(navigation ? progress(navigation.to) : progress(scroll.scrollTop), 0);
    }
    preference.addEventListener("change", updatePreference);
    motion.resume = track;
    controls.current = { go, reduced, resume: track };
    go(freshArrival && !reduced ? 0 : privateReady ? (restored || reduced ? 1 : DOOR) : reduced ? DOOR : 0, 0);
    window.addEventListener("scroll", track, { passive: true });
    const interruptions = ["wheel", "touchstart", "keydown", "pointerdown"];
    for (const type of interruptions) window.addEventListener(type, stop, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", track);
      cancelAnimationFrame(frame);
      motion.frame = null;
      motion.scrolling = false;
      delete motion.detach;
      delete motion.resume;
      preference.removeEventListener("change", updatePreference);
      for (const type of interruptions) window.removeEventListener(type, stop, true);
    };
  }, [privateReady, restored, freshArrival, travel]);
  return { posterLayer, welcome, skyLayer, shade, railProgress, guideProgress,
    distance: Math.round(travel * (privateReady ? 1 : DOOR)), state, ui, controls };
}
