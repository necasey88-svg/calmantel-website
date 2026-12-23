"use client";

import { useSyncExternalStore } from "react";
import {
  getHolidayClosureBannerText,
  isHolidayClosureNoticeActive,
  type HolidayClosureBannerText,
} from "@/lib/business-data";

// Same pattern as useHolidayNoticeActive — nothing to subscribe to besides
// wall-clock time, which doesn't emit events, so this is a no-op.
function subscribe() {
  return () => {};
}

function getServerSnapshot() {
  return false;
}

function getActiveSnapshot() {
  return isHolidayClosureNoticeActive();
}

/** True once the browser's clock confirms a Christmas/New Year's closure date hasn't passed yet. */
export function useHolidayClosureNoticeActive(): boolean {
  return useSyncExternalStore(subscribe, getActiveSnapshot, getServerSnapshot);
}

function getBannerServerSnapshot(): HolidayClosureBannerText | null {
  return null;
}

// useSyncExternalStore requires getSnapshot to return a value that's
// reference-stable (via Object.is) across calls when nothing has actually
// changed — getHolidayClosureBannerText() builds a brand-new object every
// time it's called, so without this cache React would see a "new" snapshot
// on every render and spin forever (React error #185, "Maximum update
// depth exceeded"). The underlying value only ever changes when the
// calendar date changes, so a simple last-value cache is enough.
let cachedBannerSnapshot: HolidayClosureBannerText | null = null;
let cachedBannerSnapshotKey: string | null = null;

function getBannerSnapshot(): HolidayClosureBannerText | null {
  const next = getHolidayClosureBannerText();
  const nextKey = next ? `${next.phase}|${next.line}|${next.resumeNote ?? ""}` : null;
  if (nextKey !== cachedBannerSnapshotKey) {
    cachedBannerSnapshotKey = nextKey;
    cachedBannerSnapshot = next;
  }
  return cachedBannerSnapshot;
}

/**
 * The current Christmas/New Year's banner copy (or null), re-derived from
 * the browser's real clock. Always renders `null` during server rendering —
 * see `useHolidayNoticeActive` for why that's what lets this disappear (and
 * switch between its two phases) with no redeploy, even on statically
 * generated/cached pages.
 */
export function useHolidayClosureBannerText(): HolidayClosureBannerText | null {
  return useSyncExternalStore(subscribe, getBannerSnapshot, getBannerServerSnapshot);
}
