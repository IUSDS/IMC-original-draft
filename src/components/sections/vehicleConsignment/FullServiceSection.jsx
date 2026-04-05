const BENEFITS = [
  "Verified Chauffeur Sourcing & Secure Booking Workflows",
  "Concierge-Level Service for Every High-Profile Engagement",
  "Full-Service Management Handled For You",
  "Monitored & Secure Climate-Controlled Storage",
  "Professional Detailing For All High End Vehicles",
  "Transparent Performance Reports & Breakdowns",
];

export default function FullServiceSection() {
  return (
    <section className="bg-brand-blue-gradient py-16 md:py-24">
      <div className="px-6 lg:px-10 xl:px-14">

        {/* Top row: heading left, blurb right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          <h2 className="font-bellefair text-center md:text-left text-brand-white text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
            Full-Service Consignment Handled For You
          </h2>
          <p className="text-center md:text-left text-brand-white/70 text-md md:text-lg leading-relaxed md:pt-2">
            Our complete management approach takes the work out of earning from your luxury
            or vintage vehicle. With a transparent profit-sharing model, you receive regular
            earnings while we manage the entire operational process for you.
          </p>
        </div>

        {/* Benefits: 2-column grid with top-border dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 mt-10 md:mt-14">
          {BENEFITS.map((benefit, i) => (
            <div
              key={benefit}
              className="border-t border-brand-white/15 py-5 flex items-center gap-5"
            >
              <span className="text-brand-white/30 text-xl font-light tabular-nums w-8 flex-shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-brand-white text-sm md:text-base uppercase tracking-wide">
                {benefit}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
