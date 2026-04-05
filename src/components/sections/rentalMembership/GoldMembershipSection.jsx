import Image from "next/image";

const TIER_IMG = "/images/rental-membership/goldMembership.webp";

const INCLUDES = [
  { label: "Usage", desc: "Up to 35 vehicle reservations per year." },
  { label: "Designated Drivers", desc: "Member plus Spouses." },
  { label: "Annual Limit", desc: "5,250 miles." },
  { label: "Logistics", desc: "Complimentary delivery and pickup within city limits." },
];

const BENEFITS = [
  "Includes All Gold Tier Benefits",
  "Priority Booking On High-Demand Assets",
  "White-Glove Concierge Scheduling",
  "No Fuel Charges",
  "Eligible For Tax Deduction",
  "Invitations To Private Member-Only Experiences",
];

const chunkArray = (items, size) => {
  const rows = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
};

export default function GoldMembershipSection() {
  const benefitRows = chunkArray(BENEFITS, 3);

  return (
    <section className="bg-brand-blue-gradient overflow-hidden">
      {/* Mobile heading */}
      <div className="md:hidden px-6 pt-14 pb-6">
        <h3 className="text-center md:text-left text-brand-white text-3xl sm:text-4xl uppercase leading-tight">
          Gold Membership
        </h3>
        <div
          className="mx-auto md:mx-none h-px w-40 mt-3"
          style={{ background: "var(--grad-brand-gold)" }}
        />
      </div>

      {/* Top layout: exact 40 / 60 */}
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] items-stretch">
        {/* Left image */}
        <div className="relative mx-6 md:mx-0 min-h-[280px] sm:min-h-[360px] md:min-h-[620px]">
          <Image
            src={TIER_IMG}
            alt="Gold Membership luxury vehicle"
            fill
            className="object-cover rounded-xl md:rounded-none object-center"
            sizes="(max-width: 767px) 100vw, 40vw"
            priority={false}
          />
        </div>

        {/* Right content */}
        <div className="flex flex-col justify-center px-6 md:px-10 lg:px-14 xl:px-16 py-10 md:py-14 lg:py-16">
          {/* Desktop heading */}
          <div className="hidden md:block mb-10 lg:mb-12">
            <h3 className="text-brand-white text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
              Gold Membership
            </h3>
            <div
              className="h-px w-40 mt-3"
              style={{ background: "var(--grad-brand-gold)" }}
            />
          </div>

          {/* Description */}
          <p className="text-center md:text-left text-brand-white/80 text-xl sm:text-2xl leading-relaxed mb-16 lg:mb-12 max-w-[52rem]">
            Designed for active drivers who require enhanced access and priority
            service.
          </p>

          {/* Includes */}
          <p className="text-brand-white text-2xl sm:text-[2rem] uppercase -ml-2 md:ml-0 leading-none mb-7 lg:mb-8">
            Includes
          </p>

          <div className="relative max-w-[860px]">
            <span
              className="absolute left-0 -top-[20px] bottom-[40px]  md:bottom-[29px] w-px"
              style={{ background: "var(--grad-brand-gold)" }}
              aria-hidden="true"
            />

            <div className="ml-10 md:ml-12 flex flex-col gap-4">
              {INCLUDES.map((item) => (
                <div key={item.label} className="relative">
                  <span
                    className="absolute -left-10 md:-left-12 top-1/2 -translate-y-1/2 h-px w-10 md:w-12"
                    style={{ background: "var(--grad-brand-gold)" }}
                    aria-hidden="true"
                  />

                  <div className="rounded-[10px] bg-white/18 px-5 md:px-6 py-3.5 md:py-4 text-brand-white text-md sm:text-lg leading-relaxed">
                    <span className="font-medium text-brand-white">
                      {item.label}:
                    </span>{" "}
                    <span className="text-brand-white/80">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="pt-5 md:pt-14 lg:pt-16 pb-10 md:pb-12">
        <h4 className="text-center text-brand-white text-3xl md:text-[2rem] lg:text-[2.2rem] uppercase tracking-[0.1em] mb-8 md:mb-10">
          Benefits
        </h4>

        <div className="flex flex-col gap-2 md:gap-8">
          {benefitRows.map((row, rowIndex) => (
            <div
              key={`benefit-row-${rowIndex}`}
              className="relative left-1/2 w-screen -translate-x-1/2 bg-[#7E90A6]/78"
            >
              <div className="flex flex-col sm:flex-row">
                {row.map((benefit, itemIndex) => {
                  const isLast = itemIndex === row.length - 1;

                  return (
                    <div
                      key={benefit}
                      className="relative flex-1 min-h-[72px] md:min-h-[78px] px-6 md:px-10 md:py-6 flex items-center justify-center text-center"
                    >
                      {!isLast && (
                        <>
                          {/* Desktop divider */}
                          <span
                            className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-[58%] bg-white/80"
                            aria-hidden="true"
                          />
                          {/* Mobile divider */}
                          <span
                            className="sm:hidden absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-[86%] bg-white/20"
                            aria-hidden="true"
                          />
                        </>
                      )}

                      <p className="max-w-[24rem] text-brand-white/95 text-md leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}