"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { isChristmasSeasonActive, isChristmasThemedPath } from "@/lib/holiday-season";

function subscribe() {
  return () => {};
}

// Same pattern as useHolidayNoticeActive: the server/static render is always
// the regular site, and the browser's real clock decides whether the
// decorations appear — so they disappear after the end date even on cached HTML.
function getSnapshot() {
  return isChristmasSeasonActive();
}

function getServerSnapshot() {
  return false;
}

/** True in the browser during the Christmas window on the homepage and /mantels pages. */
export function useChristmasTheme(): boolean {
  const pathname = usePathname();
  const inSeason = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return inSeason && isChristmasThemedPath(pathname);
}
