import { useLayoutEffect, useRef, useState } from "react";
import { chapters, clamp, DOOR, ease, scrollPose, SKY_END, skyAt, TITLE_END } from "./path.js";

export function useJourney(privateReady, restored, prepared, freshArrival = false) {
  const surface = useRef(null);
  const skyLayer = useRef(null);
  const railProgress = useRef(null);
  const guideProgress = useRef(null);
  // Keep the threshold at the same scroll position through login and toolbar resizes.
  const [travel] = useState(() => Math.round(Math.max(650, Math.min(1100, window.innerHeight)) * 12));
  const startInside = restored && !freshArrival;
  const state = useRef({ p: startInside ? 1 : 0, orbit: 0, tilt: 0 });
  const live = useRef({ privateReady, restored, freshArrival });
  live.current = { privateReady, restored, freshArrival };
  const [ui, setUi] = useState({
    chapter: startInside ? chapters.length - 1 : 0,
    atDoor: false,
    inRoom: privateReady && startInside,
    showSky: !startInside,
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
    const root = surface.current;
    const scroll = document.scrollingElement;
    const motion = state.current;
    const currentEnd = () => (live.current.privateReady || (live.current.restored && !live.current.freshArrival) ? 1 : DOOR);
    const currentDistance = () => Math.round(currentEnd() * travel);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    motion.reduced = reduced;
    let lastUi = -1, navigation = null, frame = 0, lastTime = null;
    let target = 0;

    function paint(p, draw = false) {
      motion.p = p;
      const isPrivateReady = live.current.privateReady;
      if (p < 0.936) motion.orbit = motion.tilt = motion.orbitGoal = motion.tiltGoal = 0;
      if (p < SKY_END || motion.wasSky !== false) {
        const { title, drift, rail } = skyAt(p);
        if (skyLayer.current && (p <= TITLE_END || motion.title !== title)) {
          skyLayer.current.style.opacity = title;
          skyLayer.current.style.setProperty("--drift", drift);
        }
        motion.title = title;
        if (motion.rail !== rail) root.style.setProperty("--rail", rail);
        motion.rail = rail;
        if (!motion.prepared) root.style.setProperty("--flight", Math.min(1, p / 0.154));
        motion.wasSky = p < SKY_END;
      }
      // Only two strips change on every frame. Setting an inherited custom
      // property on the panel invalidated styles throughout the guest UI.
      if (railProgress.current) railProgress.current.style.transform = "scaleY(" + p + ")";
      if (guideProgress.current) guideProgress.current.style.transform = "scaleX(" + p + ")";
      const chapter = chapters.findLastIndex(([t]) => p >= t - 0.022);
      const atDoor = !isPrivateReady && p === DOOR;
      const inRoom = isPrivateReady && p === 1;
      const showSky = p < SKY_END;
      const unlocked = isPrivateReady && p >= DOOR - 0.002 && p < 0.856;
      const skyPassed = p >= TITLE_END;
      const key = chapter + 8 * atDoor + 16 * inRoom + 32 * showSky + 64 * unlocked + 128 * skyPassed;
      if (lastUi !== key) {
        lastUi = key;
        setUi({ chapter, atDoor, inRoom, showSky, unlocked, skyPassed });
      }
      if (draw && !motion.prepared && p < 0.032) return;
      if (draw && motion.draw) motion.draw();
      else motion.invalidate?.();
    }

    // Wheel, touch and keyboard events only change the destination. Resolve
    // one pose and draw it on the same animation frame, also on high-Hz panels.
    function tick(now) {
      frame = 0;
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
      // Let the user scroll freely right away without waiting for background warmup.
      const next = scrollPose(motion.p, target, elapsed);
      if (next !== motion.p) paint(next, true);
      motion.scrolling = !!navigation || next !== target;
      if (motion.scrolling) frame = requestAnimationFrame(tick);
    }
    function progress(y) {
      // Scroll positions can be fractional on zoomed or high-density displays.
      if (y >= currentDistance() - 1) return currentEnd();
      return Math.max(0, y / travel);
    }
    function track() {
      // Read once in the passive scroll event. During programmatic moves
      // the unrounded position is already known, avoiding a layout read.
      if (!navigation) target = progress(scroll.scrollTop);
      if (frame) return;
      if (!navigation && target === motion.p) return;
      if (reduced) paint(target);
      else {
        // A scroll event can arrive after this refresh's rAF timestamp.
        // Start with one measured tick instead of losing the first frame.
        lastTime = null;
        motion.scrolling = true;
        frame = requestAnimationFrame(tick);
      }
    }
    function stop() {
      if (navigation) target = progress(scroll.scrollTop);
      navigation = null;
    }
    function go(requested, duration) {
      const goal = Math.max(0, Math.min(requested, currentEnd()));
      const to = goal === SKY_END ? Math.ceil(goal * travel) : Math.round(goal * travel);
      if (reduced || duration === 0 || (!motion.prepared && goal >= DOOR)) {
        stop();
        cancelAnimationFrame(frame);
        frame = 0;
        motion.scrolling = false;
        target = goal;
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
    controls.current = {
      go,
      reduced,
      resume: track,
      syncState: () => {
        const { privateReady: readyNow, restored: restoredNow, freshArrival: freshNow } = live.current;
        if (!readyNow && !restoredNow && !freshNow && motion.p > DOOR) {
          go(DOOR, 0);
          return;
        }
        paint(motion.p);
      },
    };
    go(
      freshArrival && !reduced
        ? 0
        : startInside
          ? 1
          : privateReady
            ? (restored || reduced ? 1 : DOOR)
            : reduced
              ? DOOR
              : 0,
      0,
    );
    window.addEventListener("scroll", track, { passive: true });
    const interruptions = ["wheel", "touchstart", "keydown", "pointerdown"];
    for (const type of interruptions) window.addEventListener(type, stop, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", track);
      cancelAnimationFrame(frame);
      motion.scrolling = false;
      for (const type of interruptions) window.removeEventListener(type, stop, true);
    };
  }, [travel]);
  useLayoutEffect(() => {
    controls.current.syncState?.();
  }, [privateReady, restored, freshArrival]);
  return { surface, skyLayer, railProgress, guideProgress,
    distance: Math.round(travel * (privateReady || startInside ? 1 : DOOR)), state, ui, controls };
}
