"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useChristmasTheme } from "@/hooks/useChristmasSeason";

// Deterministic "random" snowflake layout so every visit looks the same.
const FLAKES = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    size: 3 + r(2) * 5,
    duration: 11 + r(3) * 12,
    delay: -r(4) * 20,
    drift: (r(5) - 0.5) * 80,
    opacity: 0.45 + r(6) * 0.45,
  };
});

/**
 * Seasonal Christmas dressing for the homepage and every /mantels page:
 * an evergreen greeting ribbon above the header, a pine garland hanging
 * just below it, and light snowfall. Renders nothing outside the season
 * window or on other pages (see src/lib/holiday-season.ts).
 */
export default function ChristmasTheme({ slot }: { slot: "ribbon" | "garland" }) {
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
      <div className="christmas-ribbon relative text-[#F6EBD3]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px] leading-snug">
          <span aria-hidden="true" className="text-[#E7C77F]">&#10053;</span>
          <span
            className="text-sm sm:text-base italic"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Merry Christmas from our family to yours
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
    <>
      <div className="relative z-40 h-0" aria-hidden="true">
        <div className="christmas-garland" />
      </div>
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
    </>
  );
}

/** Twinkling string of warm lights draped across the top of the homepage hero. */
export function HeroStringLights() {
  const active = useChristmasTheme();
  if (!active) return null;
  const bulbs = 24;
  const colors = ["#F4C46A", "#C8342F", "#F7E7B8", "#3E8E5A"];
  return (
    <div className="pointer-events-none christmas-lights absolute inset-x-0 top-8 z-10 h-24 md:top-10 md:h-28" aria-hidden="true">
      <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 18 Q150 78 300 22 T600 22 T900 22 T1200 18"
          fill="none"
          stroke="#1c1712"
          strokeWidth="2"
          opacity="0.8"
        />
      </svg>
      <div className="absolute inset-0">
        {Array.from({ length: bulbs }, (_, i) => {
          const t = (i + 0.5) / bulbs;
          // Follow the same 4-swag curve as the wire above (approximation).
          const local = (t * 4) % 1;
          const top = 18 + Math.sin(Math.PI * local) * 32;
          return (
            <span
              key={i}
              className="christmas-bulb"
              style={
                {
                  left: `${t * 100}%`,
                  top: `${(top / 110) * 100}%`,
                  "--bulb": colors[i % colors.length],
                  animationDelay: `${(i % 5) * 0.45}s`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>
    </div>
  );
}
