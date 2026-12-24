"use client";

import { useState, useSyncExternalStore } from "react";
import { useHolidayClosureBannerText } from "@/hooks/useHolidayClosures";

// Bump this if the copy/dates ever change, so a visitor who dismissed a past
// holiday notice still sees a genuinely new one. The phase is appended
// below (not baked in here) so dismissing the combined Christmas/New Year's
// message doesn't also silence the later New-Year's-only message.
// Bumped to -v2 for the added Sacramento Christmas Eve (12/24) closure,
// which changed the "christmas-and-new-years" phase's copy.
const DISMISS_KEY_PREFIX = "cmf-holiday-notice-dismissed-2026-2027-closures-v2";

function subscribeDismissed(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getDismissedServerSnapshot() {
  return false;
}

/**
 * Slim, dismissible sitewide banner for the Christmas 2026 / New Year's 2027
 * showroom closures (Sacramento and Anaheim only — Dublin is unaffected).
 * No phone numbers or prices, matching the Thanksgiving banner's style.
 *
 * `useHolidayClosureBannerText` resolves to `null` during server rendering
 * and only returns real copy once mounted in the browser (see that hook),
 * so this banner stays hidden until a client-side check of the real date —
 * the same mechanism that lets it switch between its "Christmas + New
 * Year's" and "New Year's only" phases, then disappear entirely after
 * 1/2/2027, with no redeploy, even on a statically generated/cached page.
 */
export default function HolidayClosuresBanner() {
  const banner = useHolidayClosureBannerText();
  const dismissKey = banner ? `${DISMISS_KEY_PREFIX}-${banner.phase}` : null;

  const dismissedInStorage = useSyncExternalStore(
    subscribeDismissed,
    () => {
      if (!dismissKey) return false;
      try {
        return window.localStorage.getItem(dismissKey) === "1";
      } catch {
        // Storage can throw in some locked-down browser contexts — fail
        // open and just show the banner.
        return false;
      }
    },
    getDismissedServerSnapshot,
  );
  const [dismissedThisSession, setDismissedThisSession] = useState(false);

  if (!banner || dismissedInStorage || dismissedThisSession) return null;

  const dismiss = () => {
    setDismissedThisSession(true);
    try {
      if (dismissKey) window.localStorage.setItem(dismissKey, "1");
    } catch {
      // Ignore — worst case the banner reappears on the next page load.
    }
  };

  return (
    <div className="relative bg-[color:var(--sand)] border-b border-[color:var(--sand-deep)] text-[color:var(--ink)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 pr-10 sm:pr-12 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs sm:text-[13px] leading-snug">
        <span className="font-semibold uppercase tracking-wide text-[color:var(--accent)]">
          Holiday Hours:
        </span>
        <span>{banner.line}</span>
        {banner.resumeNote && (
          <span className="text-[color:var(--ink)]/60">{banner.resumeNote}</span>
        )}
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss holiday hours notice"
        className="absolute right-2 top-1/2 -translate-y-1/2 sm:right-4 p-1.5 text-[color:var(--ink)]/50 hover:text-[color:var(--ink)] transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
