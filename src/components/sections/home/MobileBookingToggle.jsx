"use client";

import { useState } from "react";

const FIELDS = [
  "Pick Your Location",
  "Drop off Location",
  "Pick Up Date",
  "Drop off Date",
];

export default function MobileBookingToggle() {
  const [open, setOpen] = useState(false);

  return (
    // relative so the panel can be absolutely positioned below the button
    <div className="relative w-full">

      {/* ── "Search For Rentals" pill button ─────────────────────────────── */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-booking-panel"
        className="flex items-center justify-center gap-3 w-full h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 text-brand-white text-[13px] tracking-[0.18em] uppercase font-medium shadow-[0_4px_20px_rgba(14,44,78,0.10)] hover:bg-white transition-colors duration-200 motion-reduce:transition-none"
      >
        <span>{open ? "Close" : "Search For Rentals"}</span>

        {/* Chevron — rotates 180° when open */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-transform duration-300 motion-reduce:transition-none ${
            open ? "rotate-180" : "rotate-0"
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* ── Dropdown booking panel ───────────────────────────────────────────
          Absolute-positioned so it floats over content below the button.
          Uses opacity + translateY for a clean downward-reveal drop.         ── */}
      <div
        id="mobile-booking-panel"
        className={`
          absolute left-0 right-0 top-[calc(100%+10px)] z-30
          transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]
          motion-reduce:transition-none
          ${open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
          }
        `}
      >
        <div className="rounded-2xl border border-white/70 bg-white/[0.96] px-5 pt-5 pb-4 shadow-[0_12px_48px_rgba(14,44,78,0.14),0_1px_4px_rgba(14,44,78,0.06)] backdrop-blur-md">

          {/* 2 × 2 field grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            {FIELDS.map((label) => (
              <div key={label} className="min-w-0">
                <span className="block text-[10px] text-brand-blue/50 tracking-[0.16em] uppercase mb-2.5 font-semibold">
                  {label}
                </span>
                {/* Decorative field line — presentational */}
                <div className="h-5 border-b border-brand-blue/15" />
              </div>
            ))}
          </div>

          {/* Separator + Search button */}
          {/* TODO: connect to booking/search logic */}
          <div className="mt-5 border-t border-brand-blue/[0.08] pt-4">
            <button
              type="button"
              className="w-full rounded-xl bg-brand-blue py-3.5 text-brand-white text-[12px] tracking-[0.18em] uppercase hover:bg-brand-blue-700 transition-colors duration-200 motion-reduce:transition-none"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
