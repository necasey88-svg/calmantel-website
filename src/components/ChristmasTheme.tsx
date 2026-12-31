"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useChristmasTheme } from "@/hooks/useChristmasSeason";

// Deterministic "random" snowflake layout so every visit looks the same.
//
// Each flake also drifts sideways by up to SNOW_MAX_DRIFT_PX while falling
// (see --drift / christmas-snowfall below) and is up to SNOW_MAX_SIZE_PX
// wide. A flake resting at left: 100% (possible with the old plain
// percentage) plus that drift/size could land past the right edge of the
// viewport — harmless on its own (the fixed, overflow:hidden wrapper clips
// it), but it's still a real layout defect worth removing outright rather
// than leaning on the wrapper alone. `left` is computed with calc() so the
// resting position is always inset from both edges by a fixed pixel
// margin — not just a percentage, which would shrink to nothing on narrow
// phones — guaranteeing the flake (including its full sideways drift and
// width) never reaches the viewport edge on any screen size.
const SNOW_MAX_SIZE_PX = 8;
const SNOW_MAX_DRIFT_PX = 40;
const SNOW_EDGE_MARGIN_PX = SNOW_MAX_SIZE_PX + SNOW_MAX_DRIFT_PX;

const FLAKES = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `calc(${SNOW_EDGE_MARGIN_PX}px + ${r(1).toFixed(4)} * (100% - ${SNOW_EDGE_MARGIN_PX * 2}px))`,
    size: 3 + r(2) * 5,
    duration: 11 + r(3) * 12,
    delay: -r(4) * 20,
    drift: (r(5) - 0.5) * (SNOW_MAX_DRIFT_PX * 2),
    opacity: 0.45 + r(6) * 0.45,
  };
});

/**
 * Seasonal holiday dressing for the homepage and every /mantels page:
 * a "Happy Holidays" ribbon above the header and light snowfall. (No
 * illustrated garland: the homepage hero photo carries the real greenery.) Renders nothing outside the season
 * window or on other pages (see src/lib/holiday-season.ts).
 */
export default function ChristmasTheme({ slot }: { slot: "ribbon" | "snow" }) {
  const active = useChristmasTheme();

  // Lets globals.css apply small festive touches scoped to themed pages.
  useEffect(() => {
    if (slot !== "ribbon") return;
    const root = document.documentElement;
    if (active) root.dataset.season = "christmas";
    else delete root.dataset.season;
    return () => {
      delete root.dataset.season;
    };
  }, [active, slot]);

  if (!active) return null;

  if (slot === "ribbon") {
    return (
      <div className="christmas-ribbon relative text-[#F3EBDD]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px] leading-snug">
          <span aria-hidden="true" className="text-[#E7C77F]">&#10053;</span>
          <span
            className="text-sm sm:text-base italic"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Happy Holidays from our family to yours
          </span>
          <span className="hidden sm:inline text-[#F6EBD3]/60">·</span>
          <span className="hidden sm:inline uppercase tracking-[0.2em] text-[11px] text-[#F6EBD3]/75">
            Gathering around the hearth since 1987
          </span>
          <Link
            href="/showrooms"
            className="uppercase tracking-[0.2em] text-[11px] text-[#E7C77F] hover:text-white underline decoration-[#E7C77F]/40 underline-offset-4 transition-colors"
          >
            Visit a Showroom &#8594;
          </Link>
          <span aria-hidden="true" className="text-[#E7C77F]">&#10053;</span>
        </div>
      </div>
    );
  }

  return (
    <div className="christmas-snow" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            style={
              {
                left: f.left,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                "--drift": `${f.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}
