"use client";

import { useSyncExternalStore } from "react";

/*
 * The site is pre-rendered at build time, so anything that depends on "now"
 * (open/closed status, upcoming events, today's date) must be worked out in
 * the browser. useNow() returns null during pre-rendering and hydration, then
 * the real time, refreshed every 30 seconds — without hydration mismatches.
 */

const TICK_MS = 30_000;
const listeners = new Set<() => void>();
let now: number | null = null;
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) {
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, TICK_MS);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

function getSnapshot() {
  if (now === null || (!timer && Date.now() - now > TICK_MS)) now = Date.now();
  return now;
}

function getServerSnapshot() {
  return null;
}

export function useNow(): Date | null {
  const t = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return t === null ? null : new Date(t);
}
