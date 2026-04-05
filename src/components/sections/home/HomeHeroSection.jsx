import Image from "next/image";
import MobileBookingToggle from "./MobileBookingToggle";

// Desktop hero — landscape composite (car + gradient baked in)
const HERO_IMAGE_SRC = "/images/home/home-hero.webp";

// Mobile hero — portrait/vertical crop
// TODO: replace with /images/home/home-hero-mobile.webp when that asset is delivered
const MOBILE_HERO_IMAGE_SRC = "/images/home/home-hero-mobile.webp";

const CITIES = ["MUMBAI", "DELHI", "BENGALURU", "HYDERABAD", "LUCKNOW"];

export default function HomeHeroSection() {
  return (
    <section
      // min-h-screen on mobile; taller on md+ so the background image has more
      // vertical breathing room. Bump the md value (e.g. 115vh → 120vh) to
      // increase the hero height on desktop without touching anything else.
      className="relative w-full min-h-screen md:min-h-[112vh] bg-hero-gradient-light"
      aria-label="Indian Motor Club"
    >
      {/* ── Desktop background image (hidden on mobile) ─────────────────────── */}
      <div className="absolute inset-0 hidden sm:block" aria-hidden="true">
        <Image
          src={HERO_IMAGE_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-100"
        />
      </div>

      {/* ── Mobile background image (hidden on md+) ──────────────────────────
          TODO: swap src to /images/home/home-hero-mobile.webp when delivered  */}
      <div className="absolute inset-0 sm:hidden" aria-hidden="true">
        <Image
          src={MOBILE_HERO_IMAGE_SRC}
          alt=""
          fill
          priority
          sizes="120vw"
          className="object-cover object-top"
        />
      </div>

      {/* ── Content layer ────────────────────────────────────────────────────────
          flex-col + justify-between pins the heading block to the top and the
          city-strip block to the bottom, leaving the hero image in between.
          Adjust pt/pb values here to shift the two groups up or down per breakpoint. ── */}
      <div
        className="
          relative z-10
          flex flex-col justify-between
          min-h-screen md:min-h-[112vh]
          px-6
          pt-24 pb-6
          sm:pt-28 sm:pb-16
          lg:pt-30  lg:pb-20
        "
      >
        {/* ── TOP GROUP: heading + subheading ────────────────────────────────── */}
        <div className="flex flex-col items-center text-center">
          <h1 className="font-bellefair text-grad-hero-heading text-5xl sm:text-7xl lg:text-8xl xl:text-[6.5rem] uppercase leading-none tracking-[0.06em] animate-hero-reveal">
            INDIAN MOTOR CLUB
          </h1>

          <p className="mt-15 sm:mt-3 text-brand-blue-700 text-md md:text-2xl tracking-wide animate-hero-reveal-delay">
            A signature collection of luxury and vintage automobiles curated
            precisely for your journey.
          </p>
        </div>

        {/* ── BOTTOM GROUP: city strip + mobile booking toggle ─────────────────── */}
        <div className="flex flex-col items-center text-center">
          <p className="text-brand-blue font-semibold text-[11px] sm:text-[13px] tracking-[0.3em] uppercase animate-hero-reveal-delay2">
            {CITIES.join("\u00A0\u00A0|\u00A0\u00A0")}
          </p>

          {/* Mobile booking toggle (hidden ≥ md) */}
          <div className="md:hidden mt-5 w-full max-w-xs animate-hero-reveal-delay3">
            <MobileBookingToggle />
          </div>
        </div>
      </div>

      {/* ── Desktop booking bar ──────────────────────────────────────────────────
          Pinned to section bottom-0, translated 50% of its height downward so it
          straddles the hero / page boundary. Next section needs pt-16+ to clear it. ── */}
      <div
        id="search"
        className="hidden md:block absolute bottom-0 translate-y-1/2 left-0 right-0 z-20 px-6 lg:px-16 xl:px-24"
      >
        <div className="max-w-6xl mx-auto flex items-end gap-5 rounded-2xl border border-white/70 bg-white/[0.92] px-8 py-6 shadow-[0_8px_48px_rgba(14,44,78,0.10),0_1px_4px_rgba(14,44,78,0.06)] backdrop-blur-md">
          <BookingField label="Pick Your Location" />
          <BookingDivider />
          <BookingField label="Drop off Location" />
          <BookingDivider />
          <BookingField label="Pick Up Date" />
          <BookingDivider />
          <BookingField label="Drop off Date" />

          {/* TODO: connect to booking logic */}
          <button
            type="button"
            className="flex-shrink-0 rounded-xl bg-brand-blue px-9 py-3.5 text-brand-white text-[12px] tracking-[0.18em] uppercase hover:bg-brand-blue-700 transition-colors duration-200 motion-reduce:transition-none"
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Booking bar sub-components ─────────────────────────────────────────────── */

function BookingField({ label }) {
  return (
    <div className="flex-1 min-w-0">
      <span className="block text-[10px] text-brand-blue/50 tracking-[0.18em] uppercase mb-2.5 font-semibold">
        {label}
      </span>
      {/* Decorative field line — purely presentational */}
      <div className="h-5 border-b border-brand-blue/15" />
    </div>
  );
}

function BookingDivider() {
  return (
    <div
      className="w-px h-8 flex-shrink-0 self-center bg-brand-blue/10"
      aria-hidden="true"
    />
  );
}
