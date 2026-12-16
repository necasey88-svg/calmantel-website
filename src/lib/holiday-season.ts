// Christmas 2026 seasonal theme window for the homepage and /mantels pages.
// Self-expiring like the Thanksgiving holiday-hours notice: the decorations
// switch off on the visitor's clock after the end date, no redeploy needed.
// To reuse next year, just move these two dates.
export const CHRISTMAS_SEASON_START = new Date("2026-12-01T00:00:00-08:00");
export const CHRISTMAS_SEASON_END = new Date("2027-01-02T00:00:00-08:00");

export function isChristmasSeasonActive(now: Date = new Date()): boolean {
  return now >= CHRISTMAS_SEASON_START && now < CHRISTMAS_SEASON_END;
}

/** Pages that get the Christmas treatment: the homepage and every mantel page. */
export function isChristmasThemedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname === "/" || pathname === "/mantels" || pathname.startsWith("/mantels/");
}
