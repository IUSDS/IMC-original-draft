import Image from "next/image";

// ─── Asset constants ──────────────────────────────────────────────────────────
// Using the homepage hero images; About section overlays make them look
// visually distinct from the hero above.
const DESKTOP_IMAGE = "/images/home/about.webp";
const MOBILE_IMAGE  = "/images/home/aboutMobile.webp";

const ABOUT_COPY =
  "Indian Motor Club Offers An Elite Fleet Of Exotic, Luxury, And Vintage Automobiles Across Delhi, Mumbai, Bangalore, Hyderabad, And Lucknow. From The Regal 1939 Rolls-Royce To The High-Octane Lamborghini Aventador, Our Collection Is Curated To Make The Extraordinary A Part Of Your Every Milestone. We Provide Seamless, White-Glove Delivery To India\u2019s Premier Hubs, Including IGI T3, Mumbai General Aviation Terminal, And Iconic Landmarks Like The Taj Mahal Palace And The Leela, Ensuring An Arrival That Defines Prestige.";

const ABOUT_COPY_MOBILE =
  "Indian Motor Club offers an elite fleet of exotic, luxury, and vintage automobiles across Delhi, Mumbai, Bangalore, Hyderabad, and Lucknow. We provide seamless, white-glove delivery to India\u2019s premier hubs, including IGI T3, Mumbai General Aviation Terminal, and iconic landmarks like The Taj Mahal Palace and The Leela, ensuring an arrival that defines prestige."

export default function HomeAboutSection() {
  return (
    <section
      aria-label="About Us"
      // Explicit, breakpoint-controlled heights — image fills these,
      // overlays frame it from top and bottom. Nothing content-driven.
      className="relative w-full overflow-hidden h-[600px] sm:h-[600px] md:h-[700px] lg:h-[800px]"
    >
      {/* ── Desktop image layer (hidden on mobile) ───────────────────────────── */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <Image
          src={DESKTOP_IMAGE}
          alt="A luxury automobile from the Indian Motor Club fleet"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* ── Mobile image layer (hidden on sm+) ───────────────────────────────── */}
      <div className="absolute inset-0 lg:hidden" aria-hidden="true">
        <Image
          src={MOBILE_IMAGE}
          alt="A luxury automobile from the Indian Motor Club fleet"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* ── TOP overlay zone — heading ────────────────────────────────────────
          Height is fixed so it never intrudes into the car's focal area.
          Gradient: #e2e2e2 solid at top → transparent at ~55%. ──────────────── */}
      <div
        className="bg-about-top-fade absolute top-0 left-0 right-0 z-10
        h-[30%] sm:h-[28%] lg:h-[26%]
        flex items-start justify-center
        pt-7 sm:pt-9 lg:pt-12"
      >
        {/* Heading + decorative flanking rules */}
        <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 px-6">
          
          <h2
            className="pt-20 sm:pt-12 md:pt-2 font-bellefair text-brand-blue sm:text-brand-white
            text-4xl sm:text-6xl lg:text-6xl
            uppercase  whitespace-nowrap"
          >
            ABOUT US
          </h2>
        </div>
      </div>

      {/* ── BOTTOM overlay zone — description ────────────────────────────────
          Height is fixed so it never creep into the car's key focal area.
          Gradient: transparent at top → near-black at 100%. ─────────────────── */}
      <div
        className="bg-about-bottom-fade absolute bottom-0 left-0 right-0 z-10
                   h-[44%] sm:h-[40%] lg:h-[38%]
                   flex items-end justify-center
                   pb-8 sm:pb-10 lg:pb-14"
      >
        <p
          className="hidden md:block text-white text-[15px] sm:text-[17px] md:text-lg
                     text-center max-w-full  lg:max-w-[90%]
                     px-6 sm:px-10 lg:px-20"
        >
          {ABOUT_COPY}
        </p>
        <p
          className="block md:hidden text-white text-md md:text-lg lg:text-xl
                     text-center max-w-full
                     px-6 sm:px-10 lg:px-20"
        >
          {ABOUT_COPY_MOBILE}
        </p>
      </div>
    </section>
  );
}
