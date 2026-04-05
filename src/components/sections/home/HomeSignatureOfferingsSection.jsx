"use client";

import Image from "next/image";
import { useState } from "react";

const DEFAULT_CARDS = [
  {
    title: "Motor Club Membership",
    description:
      "Join an elite community designed for the true connoisseur. This tier offers more than a key; it provides entry into a private circle with access to social events, premium vehicle storage, and a refined lifestyle experience tailored for those who demand the exceptional.",
    image: "/images/home/signature-offerings/motor-club-membership.jpg",
    alt: "Luxury motor club membership lounge with premium vehicles on display",
  },
  {
    title: "Rental Membership",
    description:
      "A priority-first access model built for members who want recurring access to a curated collection of chauffeur-driven and self-drive luxury automobiles with a streamlined reservation experience.",
    image: "/images/home/signature-offerings/rental-membership.jpg",
    alt: "Premium rental membership offering",
  },
  {
    title: "Chauffeur Services",
    description:
      "Discreet, high-touch chauffeur service designed around airport transfers, executive movement, hospitality, and occasion-led travel with white-glove coordination from start to finish.",
    image: "/images/home/signature-offerings/chauffeur-services.jpg",
    alt: "Professional chauffeur service offering",
  },
  {
    title: "Vehicle Consignment Program",
    description:
      "An ownership-focused program for clients who want their vehicle professionally represented, stored, and positioned within a premium network while preserving brand presentation and service standards.",
    image: "/images/home/signature-offerings/vehicle-consignment-program.jpg",
    alt: "Luxury vehicle consignment program",
  },
];

export default function HomeSignatureOfferingsSection({
  id = "signature-offerings",
  heading = "OUR SIGNATURE OFFERINGS",
  cards = DEFAULT_CARDS,
}) {
  const [active, setActive] = useState(0);

  const onKey = (e, i) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(i);
    }
    if (e.key === "ArrowRight") {
      setActive((v) => Math.min(v + 1, cards.length - 1));
    }
    if (e.key === "ArrowLeft") {
      setActive((v) => Math.max(v - 1, 0));
    }
  };

  return (
    <section id={id} className="relative isolate">
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-brand-blue-gradient">
        <div className="mx-auto w-full px-4 py-4 text-center sm:px-6 sm:py-5 lg:px-8 lg:py-6">
          <h2 className="font-bellefair text-3xl uppercase tracking-[0.04em] text-brand-white sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
        </div>
      </div>

      <div className="mx-auto w-[92%] py-10 sm:w-[88%] sm:py-12 md:w-[80%] lg:py-14">
        <div
          className="mt-0 flex flex-col gap-3 sm:gap-4 md:flex-row md:gap-1"
          role="tablist"
          aria-label="Our Signature Offerings"
        >
          {cards.map((card, i) => {
            const isActive = active === i;
            const basis = isActive ? "md:basis-[58%]" : "md:basis-[14%]";
            const height = isActive
              ? "h-[420px] sm:h-[520px] md:h-[440px]"
              : "h-[88px] md:h-[440px]";

            return (
              <article
                key={card.title}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                aria-controls={`${id}-panel-${i}`}
                id={`${id}-tab-${i}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={[
                  "group relative w-full overflow-hidden rounded-2xl",
                  isActive ? "bg-transparent" : "bg-brand-blue",
                  "md:min-w-[72px]",
                  "motion-safe:transition-[flex-basis,max-height] duration-1500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  basis,
                  height,
                  "md:max-h-none cursor-pointer shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-white/50",
                ].join(" ")}
              >
                <Image
                  src={card.image}
                  alt={card.alt || ""}
                  fill
                  sizes="(max-width: 767px) 92vw, 52vw"
                  className={[
                    "absolute inset-0 h-full w-full select-none object-cover",
                    isActive ? "opacity-100" : "opacity-0",
                    "transition-opacity duration-400",
                  ].join(" ")}
                  priority={i === 0}
                  draggable={false}
                />

                <div
                  className={[
                    "absolute inset-0 bg-black/25 transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                  aria-hidden="true"
                />

                <div
                  className={[
                    "absolute inset-0 text-center motion-safe:transition-transform duration-400",
                    isActive
                      ? "flex flex-col items-center justify-between px-6 py-7 sm:px-8 sm:py-8 md:px-10 md:py-9 rotate-0"
                      : "flex items-center justify-center px-4 md:px-0 rotate-0 md:rotate-90",
                  ].join(" ")}
                >
                  <h3
                    style={{ color: "#FFFFFF" }}
                    className={[
                      "font-bellefair uppercase tracking-[0.04em]",
                      isActive
                        ? "max-w-full text-[1.9rem] leading-[1.05] sm:text-[2.15rem] md:text-[2.2rem] lg:text-[2.35rem]"
                        : "text-[1.05rem] leading-none sm:text-[1.15rem] md:text-[1.85rem]",
                    ].join(" ")}
                  >
                    {card.title}
                  </h3>

                  <p
                    role="tabpanel"
                    id={`${id}-panel-${i}`}
                    aria-labelledby={`${id}-tab-${i}`}
                    className={[
                      "mx-auto max-w-full text-sm leading-relaxed text-brand-white transition-[opacity,max-height,transform] duration-300 sm:text-base md:text-[1rem] lg:text-[1.05rem]",
                      isActive
                        ? "max-h-40 translate-y-0 opacity-100"
                        : "max-h-0 translate-y-2 overflow-hidden opacity-0",
                    ].join(" ")}
                  >
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}