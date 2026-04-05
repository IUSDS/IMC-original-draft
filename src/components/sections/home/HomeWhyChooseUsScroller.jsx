"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";

// ── Card ──────────────────────────────────────────────────────────────────────

function WhyCard({ title, desc, imageUrl, imageWidth = 64, imageHeight = 64 }) {
  return (
    <article
      className="w-[320px] shrink-0 snap-start bg-white rounded p-7 flex flex-col h-[370px]"
      style={{ boxShadow: "12px 0px 28px 0px rgba(15, 23, 42, 0.10)" }}
    >
      {/* Image slot — fixed height, vertically centered */}
      <div className="h-[76px] flex items-center justify-center">
        <Image
          src={imageUrl}
          alt=""
          width={imageWidth}
          height={imageHeight}
          className="object-contain"
        />
      </div>

      {/* Title slot — min-height reserves room for 2-line titles */}
      <div className="mt-10 m:mt-5 min-h-[3.25rem] flex items-start">
        <h3 className="font-bellefair text-center mx-auto text-xl md:text-xl font-medium uppercase text-brand-blue leading-snug">
          {title}
        </h3>
      </div>

      {/* Description slot — begins at same vertical point on every card */}
      <p className="text-center mt-2 text-md md:text-[17px] leading-relaxed text-brand-blue">
        {desc}
      </p>
    </article>
  );
}

// ── Scroll constants ──────────────────────────────────────────────────────────

const CARD_STEP = 272 + 20; // card width + gap-5

// ── Scroller (client controller) ──────────────────────────────────────────────

export default function HomeWhyChooseUsScroller({ cards }) {
  const railRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  function syncState() {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 2);
    setCanNext(max > 2 && el.scrollLeft < max - 2);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    syncState();
    el.addEventListener("scroll", syncState, { passive: true });
    window.addEventListener("resize", syncState);
    return () => {
      el.removeEventListener("scroll", syncState);
      window.removeEventListener("resize", syncState);
    };
  }, []);

  function scrollCard(dir) {
    railRef.current?.scrollBy({ left: dir * CARD_STEP, behavior: "smooth" });
  }

  return (
    <div>
      {/* ── Heading row ───────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 md:px-10 lg:px-20 pb-5">
        <h2
          id="why-choose-heading"
          className="font-bellefair text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.06em] text-brand-blue"
        >
          Why Choose Us
        </h2>

        {/* Prev / Next — desktop only */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollCard(-1)}
            disabled={!canPrev}
            aria-label="Previous"
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-opacity duration-200 motion-reduce:transition-none ${
              canPrev
                ? "border-brand-blue text-brand-blue hover:opacity-60"
                : "border-brand-gray-100 text-brand-gray-100 cursor-default"
            }`}
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
              <path d="M13 5L8 10l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => scrollCard(1)}
            disabled={!canNext}
            aria-label="Next"
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-opacity duration-200 motion-reduce:transition-none ${
              canNext
                ? "border-brand-blue text-brand-blue hover:opacity-60"
                : "border-brand-gray-100 text-brand-gray-100 cursor-default"
            }`}
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
              <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Full-width divider ────────────────────────────────────────────── */}
      <div className="w-full border-t border-brand-blue" aria-hidden="true" />

      {/* ── Card rail ────────────────────────────────────────────────────── */}
      <div
        ref={railRef}
        className="flex gap-4 md:gap-14 overflow-x-auto scrollbar-none snap-x snap-mandatory lg:snap-none pl-[calc(50vw-160px)] pr-6 md:px-10 lg:px-20 pt-10 pb-2"
      >
        {cards.map((card) => (
          <WhyCard key={card.id} {...card} />
        ))}
        <div className="shrink-0 w-1" aria-hidden="true" />
      </div>

      {/* ── Mobile progress bar ───────────────────────────────────────────── */}
      <div className="lg:hidden px-6 md:px-10 mt-5 pb-2" aria-hidden="true">
        <div className="h-[2px] bg-brand-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-blue rounded-full"
            style={{
              width: `${progress * 100}%`,
              transition: "width 120ms ease-out",
            }}
          />
        </div>
      </div>
    </div>
  );
}