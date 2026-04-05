"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export const EVENT_TABS = [
  {
    label: "Elite Rallies",
    image: "/images/motor-club-membership/exp-gallery-1.webp",
    caption: "Curated driving tours through India's most scenic and heritage routes.",
  },
  {
    label: "Luxury Showcases",
    image: "/images/motor-club-membership/exp-gallery-2.webp",
    caption: "Private watch unveilings, and brand collaborations.",
  },
  {
    label: "Social Mixers",
    image: "/images/motor-club-membership/exp-gallery-3.webp",
    caption: "Influencer-hosted evenings and race-day viewing events.",
  },
  {
    label: "Speaker Sessions",
    image: "/images/motor-club-membership/exp-gallery-4.webp",
    caption: "Private launches and industry-leading automotive talks.",
  },
];

const TAB_CUT = 30;

export default function EventsTabs() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const switchTab = (idx) => {
    if (idx === active || fading) return;

    setFading(true);
    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setActive(idx);
      setFading(false);
    }, 220);
  };

  return (
    <div className="w-full">
      <div className="relative grid w-full grid-cols-4 overflow-hidden border-t-3 border-brand-blue border-b bg-brand-white">
        {EVENT_TABS.map((tab, idx) => {
          const isActive = active === idx;

          const underlineStyle =
            idx === 0
              ? { left: 0, right: TAB_CUT }
              : idx === EVENT_TABS.length - 1
              ? { left: TAB_CUT, right: 0 }
              : { left: TAB_CUT, right: TAB_CUT };

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => switchTab(idx)}
              aria-selected={isActive}
              role="tab"
              className={`font-bellefair relative flex min-h-[62px] items-center justify-center px-5 py-4 text-center text-xl sm:text-2xl lg:text-2xl uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                isActive
                  ? "text-brand-blue"
                  : "text-brand-blue/70 hover:text-brand-blue"
              }`}
            >
              <span className="relative z-20">{tab.label}</span>

              {idx !== EVENT_TABS.length - 1 && (
                <>
                  <span
                    className="pointer-events-none absolute -right-5 top-0 z-10 h-full w-10 bg-brand-white"
                    style={{
                      clipPath: "polygon(34% 0%, 100% 0%, 66% 100%, 0% 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute -right-[1px] top-1/2 z-20 h-[165%] w-px -translate-y-1/2 rotate-[31deg] bg-brand-blue/18"
                    aria-hidden="true"
                  />
                </>
              )}

              {isActive && (
                <span
                  className="absolute bottom-0 z-30 h-[2px] bg-brand-blue"
                  style={underlineStyle}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className={`relative h-[360px] sm:h-[460px] md:h-[560px] lg:h-[620px] overflow-hidden transition-opacity duration-300 ${
          fading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Image
          src={EVENT_TABS[active].image}
          alt={EVENT_TABS[active].label}
          fill
          priority={active === 0}
          className="object-cover object-center"
          sizes="100vw"
        />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.18) 40%, rgba(0, 0, 0, 0.54) 70%, rgb(0, 0, 0) 100%)",
              height: '100%',
            }}
            aria-hidden="true"
          />

        <p className="font-bellefair absolute inset-x-0 bottom-16 z-10 px-8 text-center text-brand-white text-xl md:text-2xl lg:text-3xl uppercase leading-relaxed">
          {EVENT_TABS[active].caption}
        </p>
      </div>
    </div>
  );
}