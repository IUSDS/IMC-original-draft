import Image from "next/image";

// TODO: Replace with dedicated "Why Rental Membership" image once asset is provided
const WHY_IMG = "/images/rental-membership/whyRentalMembership.webp";

export default function WhyRentalMembershipSection() {
  return (
    <section className="bg-brand-white overflow-hidden pt-16 lg:pt-24 pb-8 lg:pb-12 px-6">
      <div className="max-w-full lg:px-14 mx-auto">

        {/* ── Mobile: heading rendered above image ── */}
        <div className="md:hidden mb-6">
          <h2 className="text-center text-brand-blue text-4xl sm:text-4xl uppercase leading-tight">
            Why Rental Membership?
          </h2>
          <div
            className="mx-auto h-px w-56 mt-2"
            style={{ background: "var(--grad-brand-gold)" }}
          />
        </div>

        {/* ── Mobile: image ── */}
        <div className="md:hidden relative w-full aspect-[16/9] mb-8 overflow-hidden">
          <Image
            src={WHY_IMG}
            alt="Why Rental Membership — luxury car"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        {/* ── Desktop layout: [text 55%] [image 45%] ── */}
        <div className="hidden md:flex md:flex-row md:items-center gap-12 lg:gap-16">

          {/* Left: text */}
          <div className="flex-1">
            <h2 className="text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight mb-3">
              Why Rental Membership?
            </h2>
            <div
              className="h-px w-56 mb-8"
              style={{ background: "var(--grad-brand-gold)" }}
            />
            <p className="text-brand-blue/80 text-lg md:text-lg  lg:text-[22px] leading-relaxed">
              A Rental Membership allows you to enjoy the thrill of the world&apos;s finest
              automobiles without the burdens of ownership. By replacing maintenance, insurance,
              and depreciation with a single annual investment, you can focus entirely on the joy
              of driving.
            </p>
          </div>

          {/* Right: image */}
          <div className="relative md:w-[44%] md:flex-shrink-0 aspect-[4/3] overflow-hidden">
            <Image
              src={WHY_IMG}
              alt="Why Rental Membership — luxury car"
              fill
              className="object-cover object-center"
              sizes="44vw"
            />
          </div>

        </div>

        {/* ── Mobile: body text ── */}
        <div className="md:hidden">
          <p className="text-center text-brand-blue/80 text-lg sm:text-xl leading-relaxed">
            A Rental Membership allows you to enjoy the thrill of the world&apos;s finest
            automobiles without the burdens of ownership. By replacing maintenance, insurance,
            and depreciation with a single annual investment, you can focus entirely on the joy
            of driving.
          </p>
        </div>

      </div>
    </section>
  );
}
