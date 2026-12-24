// Date-mock proof for the Christmas 2026 / New Year's 2027 showroom closures
// (src/lib/business-data.ts) and the banner copy derived from them
// (getHolidayClosureBannerText). Run with:
//   node --experimental-strip-types scripts/check-holiday-closures.ts
// (or `npm run check:holiday-closures`).
//
// Exercises the exact exported functions the site calls at render/request
// time — nothing here is re-implemented — so a pass means the self-expiring
// behavior described in the PR (each date disappears the Pacific day after
// it passes, no redeploy needed) actually holds, not just that the data
// looks right on paper. Also proves the Sacramento-only Christmas Eve
// (12/24) closure never appears for Anaheim, which stays open that day.
import assert from "node:assert/strict";
import {
  isHolidayClosureNoticeActive,
  getHolidayClosureLines,
  getHolidayClosureBannerText,
  holidayClosureSpecialOpeningHoursSpecification,
} from "../src/lib/business-data.ts";

// Pacific noon on each mock date keeps us well clear of any UTC-offset edge
// case at midnight, since the assertions below only care about the
// Pacific *calendar day*.
function pacificNoon(isoDate: string): Date {
  return new Date(`${isoDate}T12:00:00-08:00`);
}

let failures = 0;
function check(label: string, actual: unknown, expected: unknown) {
  try {
    assert.deepStrictEqual(actual, expected);
    console.log(`  ok  — ${label}`);
  } catch (err) {
    failures++;
    console.error(`FAIL — ${label}`);
    console.error(err instanceof Error ? err.message : err);
  }
}

const CHRISTMAS_AND_NEW_YEARS_BANNER_LINE =
  "Our Sacramento showroom is closed Dec 24\u201326 and Anaheim is closed Dec 25\u201326. Both are closed Jan 1\u20132.";

// ---- Dec 23, 2026 — before either closure: both holidays still ahead -----
console.log("\nDec 23, 2026 (before Christmas Eve, PT):");
{
  const now = pacificNoon("2026-12-23");
  check("isHolidayClosureNoticeActive", isHolidayClosureNoticeActive(now), true);
  check("sacramento hours lines — includes Christmas Eve", getHolidayClosureLines("sacramento", now), [
    "Thu 12/24: Closed (Christmas Eve)",
    "Fri 12/25: Closed (Christmas)",
    "Sat 12/26: Closed",
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("anaheim hours lines — no Christmas Eve, stays open 12/24", getHolidayClosureLines("anaheim", now), [
    "Fri 12/25: Closed (Christmas)",
    "Sat 12/26: Closed",
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("dublin is unaffected (excluded entirely)", getHolidayClosureLines("dublin", now), null);
  check("banner text", getHolidayClosureBannerText(now), {
    phase: "christmas-and-new-years",
    line: CHRISTMAS_AND_NEW_YEARS_BANNER_LINE,
  });
  check("sacramento JSON-LD special hours — includes 12/24", holidayClosureSpecialOpeningHoursSpecification("sacramento", now), [
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-24", validThrough: "2026-12-24", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-25", validThrough: "2026-12-25", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-26", validThrough: "2026-12-26", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-01", validThrough: "2027-01-01", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-02", validThrough: "2027-01-02", opens: "00:00", closes: "00:00" },
  ]);
  check("anaheim JSON-LD special hours — no 12/24 entry", holidayClosureSpecialOpeningHoursSpecification("anaheim", now), [
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-25", validThrough: "2026-12-25", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-26", validThrough: "2026-12-26", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-01", validThrough: "2027-01-01", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-02", validThrough: "2027-01-02", opens: "00:00", closes: "00:00" },
  ]);
  check("dublin JSON-LD special hours (excluded)", holidayClosureSpecialOpeningHoursSpecification("dublin", now), []);
}

// ---- Dec 24, 2026 — Christmas Eve itself: Sacramento closed, Anaheim open -
console.log("\nDec 24, 2026 (Christmas Eve, PT):");
{
  const now = pacificNoon("2026-12-24");
  check("isHolidayClosureNoticeActive", isHolidayClosureNoticeActive(now), true);
  check("sacramento hours lines — still shows today's Christmas Eve closure", getHolidayClosureLines("sacramento", now), [
    "Thu 12/24: Closed (Christmas Eve)",
    "Fri 12/25: Closed (Christmas)",
    "Sat 12/26: Closed",
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("anaheim hours lines — unaffected, no 12/24 entry", getHolidayClosureLines("anaheim", now), [
    "Fri 12/25: Closed (Christmas)",
    "Sat 12/26: Closed",
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("banner text unchanged", getHolidayClosureBannerText(now), {
    phase: "christmas-and-new-years",
    line: CHRISTMAS_AND_NEW_YEARS_BANNER_LINE,
  });
}

// ---- Dec 25, 2026 — day after Christmas Eve: Sacramento's 12/24 entry drops
console.log("\nDec 25, 2026 (day after Christmas Eve ends, PT):");
{
  const now = pacificNoon("2026-12-25");
  check("isHolidayClosureNoticeActive", isHolidayClosureNoticeActive(now), true);
  check("sacramento hours lines — Christmas Eve gone, now matches Anaheim", getHolidayClosureLines("sacramento", now), [
    "Fri 12/25: Closed (Christmas)",
    "Sat 12/26: Closed",
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("anaheim hours lines — unchanged", getHolidayClosureLines("anaheim", now), [
    "Fri 12/25: Closed (Christmas)",
    "Sat 12/26: Closed",
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("sacramento JSON-LD special hours — 12/24 entry gone", holidayClosureSpecialOpeningHoursSpecification("sacramento", now), [
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-25", validThrough: "2026-12-25", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2026-12-26", validThrough: "2026-12-26", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-01", validThrough: "2027-01-01", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-02", validThrough: "2027-01-02", opens: "00:00", closes: "00:00" },
  ]);
}

// ---- Dec 27, 2026 — Christmas fully passed: only New Year's remains ------
console.log("\nDec 27, 2026 (day after Christmas closure ends, PT):");
{
  const now = pacificNoon("2026-12-27");
  check("isHolidayClosureNoticeActive", isHolidayClosureNoticeActive(now), true);
  check("sacramento hours lines — Christmas dates gone, New Year's remains", getHolidayClosureLines("sacramento", now), [
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("anaheim hours lines — Christmas dates gone, New Year's remains", getHolidayClosureLines("anaheim", now), [
    "Fri 1/1: Closed (New Year's Day)",
    "Sat 1/2: Closed",
  ]);
  check("banner text switches to New Year's-only phase, with resume note", getHolidayClosureBannerText(now), {
    phase: "new-years-only",
    line: "Our Sacramento and Anaheim showrooms are closed Friday, Jan 1 and Saturday, Jan 2.",
    resumeNote: "Regular hours resume Monday, Jan 4.",
  });
  check("sacramento JSON-LD special hours — only New Year's entries left", holidayClosureSpecialOpeningHoursSpecification("sacramento", now), [
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-01", validThrough: "2027-01-01", opens: "00:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", validFrom: "2027-01-02", validThrough: "2027-01-02", opens: "00:00", closes: "00:00" },
  ]);
}

// ---- Jan 3, 2027 — both holidays fully passed: everything off ------------
console.log("\nJan 3, 2027 (day after New Year's closure ends, PT):");
{
  const now = pacificNoon("2027-01-03");
  check("isHolidayClosureNoticeActive", isHolidayClosureNoticeActive(now), false);
  check("sacramento hours lines gone", getHolidayClosureLines("sacramento", now), null);
  check("anaheim hours lines gone", getHolidayClosureLines("anaheim", now), null);
  check("banner text gone", getHolidayClosureBannerText(now), null);
  check("sacramento JSON-LD special hours gone", holidayClosureSpecialOpeningHoursSpecification("sacramento", now), []);
}

console.log("");
if (failures > 0) {
  console.error(`${failures} check(s) failed.`);
  process.exit(1);
}
console.log("All holiday-closure checks passed.");
