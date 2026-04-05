import Link from "next/link";

export default function EarningAssetSection() {
  return (
    <section className="bg-brand-white py-16 md:py-24 overflow-hidden">
      <div className="px-6 lg:px-10 xl:px-14">

        {/* Mobile-only heading — shown above collage on small screens */}
        <div className="md:hidden mb-6 flex flex-col items-center text-center">
          <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl uppercase leading-tight">
            Turn Your Luxury Vehicle Into An Earning Asset
          </h2>
          <div className="h-[3px] w-16 mt-4 bg-brand-gold-gradient" aria-hidden="true" />
        </div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Collage — order-1 on mobile (after mobile heading), right col on desktop */}
          <div className="order-1 md:order-2 relative w-full max-w-[480px] mx-auto md:max-w-none aspect-[4/3] flex md:block items-center justify-center">
            {/*
              TODO: replace placeholder divs with next/image once assets are added:
                Large top-right:    /images/vehicle-consignment-program/collage-main.webp
                Small bottom-left:  /images/vehicle-consignment-program/collage-secondary.webp
            */}
            <div
              className="absolute top-0 right-0 w-[72%] h-[65%] bg-brand-gray-100 overflow-hidden shadow-md"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-0 left-0 w-[58%] h-[58%] bg-brand-blue-700/20 overflow-hidden shadow-md z-10"
              aria-hidden="true"
            />
          </div>

          {/* Text block — order-2 on mobile, left col on desktop */}
          <div className="order-2 md:order-1 flex flex-col md:items-start md:text-left items-center text-center">

            {/* Desktop-only heading */}
            <div className="hidden md:block mb-6">
              <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
                Turn Your Luxury Vehicle Into An Earning Asset
              </h2>
              <div className="h-[3px] w-16 mt-4 bg-brand-gold-gradient" aria-hidden="true" />
            </div>

            <p className="text-brand-blue/70 text-md md:text-lg leading-relaxed mb-8 max-w-lg">
              In India, the finest automobiles often spend more time under covers than on
              the road. Our bespoke program transforms your luxury vehicle into a
              sophisticated revenue stream without the hassle of managing chauffeurs or
              bookings. Ranging from strict client vetting to full maintenance, we oversee
              every detail so you can enjoy a seamless and consistent income.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-brand-blue text-brand-white text-[11px] lg:text-[13px] tracking-[0.22em] uppercase px-10 py-4 lg:py-5 w-fit hover:opacity-90 transition-opacity duration-200 motion-reduce:transition-none"
            >
              Request a Quote
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}
