import Image from "next/image";

const AMENITIES = [
  {
    title: "Member Amenities",
    desc: "Professional suites with dedicated concierge support.",
  },
  {
    title: "Private Lounges",
    desc: "Sophisticated social bars for member gatherings.",
  },
  {
    title: "Vehicle Care",
    desc: "On-demand detailing, battery maintenance, and transport assistance.",
  },
  {
    title: "Digital Portal",
    desc: "Seamless, 24/7 scheduling for rentals and event access.",
  },
];

export default function MemberAmenities() {
  return (
    <>
      {/* Announcement bar — outside section, with margin-y for separation */}
      <div className="relative z-10 bg-brand-blue-gradient py-6 px-6 text-center my-6 md:my-12">
        <p className="text-brand-white/90 text-4xl uppercase font-bellefair font-medium">
          All memberships are application-based and subject to approval
        </p>
      </div>

      <section className="relative overflow-hidden">
        {/* Background image + blue gradient overlay */}
        <Image
          src="/images/motor-club-membership/amenitiesBG.webp"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#102D4F] opacity-90" aria-hidden="true" />

        {/* Main content */}
        <div className="relative z-10 py-12 px-6">
          {/* Heading */}
          <div className="text-center mb-8 md:mb-18">
            <h2 className="text-brand-white text-4xl sm:text-4xl lg:text-5xl uppercase">
              Member Amenities
            </h2>
            <p className="mt-5 text-brand-white/70 text-md md:text-lg lg:text-xl leading-relaxed max-w-full mx-auto">
              Membership ensures your preferences are always prioritized for weekend drives, private galas,
              and every moment in between.
            </p>
          </div>

          {/* Two-column: layered images left, amenity list right */}
          <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 md:gap-6 lg:gap-10 items-stretch">
            {/* ── Left: image column (stretches to match text height) ── */}
            <div className="relative z-10 md:h-full md:pr-10 lg:pr-14">
              {/* This wrapper stretches to the SAME height as the text column on md+ */}
              <div className="relative mx-auto w-full max-w-md md:max-w-none aspect-[4/5] md:aspect-auto md:h-full">
                {/* Decorative square border outline — stays inside the column */}
                <div
                  className="absolute z-10"
                  style={{
                    top: "12%",
                    left: "6%",
                    right: "10%",
                    bottom: "12%",
                    border: "1px solid var(--color-brand-gold-2)",
                  }}
                  aria-hidden="true"
                />

                {/* Image 1 — anchored to top-right, kept INSIDE column (no text overlap) */}
                <div className="absolute top-0 right-0 w-[72%] h-[58%] z-25 overflow-hidden shadow-lg">
                  <Image
                    src="/images/motor-club-membership/amenities1.webp"
                    alt="Luxury sedan"
                    fill
                    className="object-cover object-center"
                    sizes="(min-width: 768px) 40vw, 90vw"
                  />
                </div>

                {/* Image 2 — anchored to bottom-left */}
                <div className="absolute bottom-0 left-0 w-[72%] h-[58%] z-20 overflow-hidden shadow-lg">
                  <Image
                    src="/images/motor-club-membership/amenities2.webp"
                    alt="Luxury vehicle interior"
                    fill
                    className="object-cover object-center"
                    sizes="(min-width: 768px) 40vw, 90vw"
                  />
                </div>
              </div>
            </div>

            {/* ── Right: amenity list (kept above, even if something ever overlaps) ── */}
            <div className="relative z-20 divide-y divide-brand-white/40 md:h-full">
              {AMENITIES.map((item) => (
                <div key={item.title} className="py-6 first:pt-0 last:pb-0">
                  <p className="text-brand-white text-center md:text-left text-xl sm:text-[25px] lg:text-2xl font-medium uppercase mb-1.5">
                    {item.title}
                  </p>
                  <p className="mt-3 text-center md:text-left text-brand-white/80 text-sm sm:text-md md:text-lg lg:text-lg leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}