import { Fragment } from "react";
import Image from "next/image";

const STEPS = [
  {
    title: "REQUEST ONLINE",
    desc: "Both through our portal or contact our concierge.",
    imgKey: "icon1",
  },
  {
    title: "SELECT YOUR VEHICLE",
    desc: "Choose the right car from our refined fleet.",
    imgKey: "icon2",
  },
  {
    title: "SET YOUR SCHEDULE",
    desc: "Available for hourly, full-day, or multi-day bookings.",
    imgKey: "icon3",
  },
];

function GoldArrow() {
  return (
    <div
      className="hidden md:flex items-center shrink-0 w-10 lg:w-14 text-brand-gold-1"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 56 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-auto"
      >
        {/* Line from left edge to just before arrowhead */}
        <path d="M0 7 H46" />
        {/* Arrowhead pointing right, tip at x=54 */}
        <path d="M44 2 L52 7 L44 12" />
      </svg>
    </div>
  );
}

export default function BookingConversionSection() {
  return (
    <section className="relative bg-brand-blue overflow-hidden">
      {/* ── Full-bleed statement banner — slightly different blue ── */}
      <div className="w-full bg-brand-blue-700 py-10 md:py-4 px-6 lg:px-10 xl:px-14 text-center">
        <p className="font-bellefair text-brand-white/85 text-xl sm:text-2xl lg:text-4xl leading-relaxed">
          Our Chauffeur Services Go Beyond Driving
          <br />
          We Focus On Making Your Journey As Smooth As The Cars We Manage.
        </p>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 px-6 lg:px-10 xl:px-14 pt-16 pb-32 md:pt-20 md:pb-44 lg:pb-52">

        {/* Conversion heading — underline matches heading width */}
        <div className="flex justify-center mb-4 md:mb-4">
          <div className="inline-block text-center max-w-full">
            <h2 className="font-bellefair text-brand-white text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
              Ready To Upgrade Your Travel With Our
              <br className="hidden md:block" />
              Professional Chauffeurs?
            </h2>
            {/* Gold rule: w-full of the inline heading block = heading width */}
            <div
              className="h-[2px] w-full mt-5 bg-brand-gold-gradient"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Mini label */}
        <p className="text-center font-bellefair text-brand-white text-xl sm:text-2xl lg:text-3xl uppercase mb-16 md:mb-20">
          Booking Is Effortless
        </p>

        {/* ── Step cards with gold arrow connectors ── */}
        {/*
          gap-0 ensures arrow divs butt directly against card borders.
          Arrow SVG path starts at x=0 (card right border) and ends near
          the right edge of the arrow div (card left border of next card).
        */}
        <div className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-0 mb-12 md:mb-16">
          {STEPS.map((step, i) => (
            <Fragment key={step.title}>
              {i > 0 && <GoldArrow />}

              {/* Card — uniform bg, icon + heading + text in a centered column */}
              <div className="flex-1 rounded-2xl flex flex-col items-center text-center bg-white/30 border px-8 py-10 md:py-12">
                {/* Icon — drop file at /images/chauffeur-service/{imgKey}.webp */}
                <div className="w-12 h-12 sm:w-20 sm:h-20 mb-6 shrink-0">
                  <Image
                    src={`/images/chauffeur-service/${step.imgKey}.webp`}
                    alt={step.title}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain"
                  />
                </div>

                <h3 className="text-brand-white text-lg sm:text-xl lg:text-[22px] uppercase tracking-widest mb-3">
                  {step.title}
                </h3>
                <p className="text-brand-white/65 text-sm md:text-base lg:text-[18px] leading-relaxed max-w-[16rem]">
                  {step.desc}
                </p>
              </div>
            </Fragment>
          ))}
        </div>

        {/* BOOK NOW button */}
        <div className="text-center">
          <a
            href="/contact"
            className="inline-block border border-brand-white text-brand-white text-xs tracking-[0.25em] uppercase px-14 py-4 hover:bg-brand-white hover:text-brand-blue transition-colors motion-reduce:transition-none"
          >
            Book Now
          </a>
        </div>

      </div>

      {/* ── White wave transition to footer ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14 lg:h-20 block"
        >
          <path d="M0,55 Q720,5 1440,55 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
