import { useSyncExternalStore } from "react";

const listeners = new Set();
let now = Date.now();
let timer;

function tick() {
  now = Date.now();
  for (const notify of listeners) notify();
}

function syncVisibility() {
  clearInterval(timer);
  if (!document.hidden) {
    tick();
    timer = setInterval(tick, 1000);
  }
}

function subscribe(notify) {
  listeners.add(notify);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", syncVisibility);
    syncVisibility();
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", syncVisibility);
    }
  };
}

const snapshot = () => now;
const inactive = () => () => {};
export function useVisibleClock(active = true) {
  return useSyncExternalStore(active ? subscribe : inactive, snapshot);
}
