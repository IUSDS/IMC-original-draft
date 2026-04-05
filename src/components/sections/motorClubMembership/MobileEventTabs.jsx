"use client";

import { useState } from "react";
import Image from "next/image";
import { EVENT_TABS } from "./EventsTabs";

function ChevronIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-4 w-4 ${direction === "left" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function MobileEventTabs() {
  const [active, setActive] = useState(0);

  const current = EVENT_TABS[active];

  const goPrev = () => {
    setActive((prev) => (prev - 1 + EVENT_TABS.length) % EVENT_TABS.length);
  };

  const goNext = () => {
    setActive((prev) => (prev + 1) % EVENT_TABS.length);
  };

  return (
    <div className="relative left-1/2 w-screen max-w-full -translate-x-1/2 overflow-x-hidden">
      <div className="w-full border-t-3 border-brand-blue bg-brand-white">
        <div className="relative flex min-h-[62px] items-center justify-center px-6 py-4">
          <div className="font-bellefair text-center text-xl tracking-[0.22em] uppercase text-brand-blue">
            {current.label}
          </div>

        </div>
      </div>

      <div className="relative h-[320px] w-full sm:h-[380px]">
        <Image
          src={current.image}
          alt={current.label}
          fill
          priority={active === 0}
          className="object-cover object-center"
          sizes="100vw"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.08) 34%, rgba(0,0,0,0.18) 58%, rgba(0,0,0,0.48) 78%, rgba(0,0,0,0.76) 100%)",
          }}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={goPrev}
          aria-label="Show previous event"
          className="absolute left-4 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 text-brand-white backdrop-blur-sm transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
        >
          <ChevronIcon direction="left" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Show next event"
          className="absolute right-4 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 text-brand-white backdrop-blur-sm transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
        >
          <ChevronIcon />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-6">
          <p className="text-center text-[10px] sm:text-[11px] tracking-[0.22em] uppercase leading-relaxed text-brand-white">
            {current.caption}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 px-4">
        {EVENT_TABS.map((tab, idx) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show ${tab.label}`}
            className={`rounded-full transition-all duration-200 ${
              active === idx
                ? "h-2.5 w-8 bg-brand-blue"
                : "h-2.5 w-2.5 bg-brand-blue/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
}