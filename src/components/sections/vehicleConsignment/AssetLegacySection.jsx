export default function AssetLegacySection() {
  return (
    <section className="bg-brand-white py-16 md:py-24 overflow-hidden">
      <div className="px-6 lg:px-10 xl:px-14">

        {/* Mobile-only heading — above image on small screens */}
        <div className="md:hidden mb-6 flex flex-col items-center text-center">
          <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl uppercase leading-tight">
            Preserving Your Asset&apos;s Legacy and Value
          </h2>
          <div className="h-[3px] w-16 mt-4 bg-brand-gold-gradient" aria-hidden="true" />
        </div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: image — order-1 (first on both mobile and desktop) */}
          <div className="order-1 relative w-full max-w-[480px] mx-auto md:max-w-none aspect-[4/3] overflow-hidden flex md:block items-center justify-center">
            {/*
              TODO: add asset /images/vehicle-consignment-program/legacy.webp
              Replace placeholder with:
                <Image src="/images/vehicle-consignment-program/legacy.webp"
                       alt="Luxury vehicle in pristine condition"
                       fill className="object-cover object-center"
                       sizes="(max-width: 767px) 90vw, 50vw" />
            */}
            <div className="absolute inset-0 bg-brand-gray-100" aria-hidden="true" />
          </div>

          {/* Right: text — order-2 */}
          <div className="order-2 flex flex-col justify-center md:items-start md:text-left items-center text-center">

            {/* Desktop-only heading */}
            <div className="hidden md:block mb-6">
              <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
                Preserving Your Asset&apos;s Legacy and Value
              </h2>
              <div className="h-[3px] w-16 mt-4 bg-brand-gold-gradient" aria-hidden="true" />
            </div>

            <p className="text-brand-blue/70 text-md md:text-lg leading-relaxed mb-5">
              Your vehicle is more than an asset — it carries provenance, character, and
              investment value that demands careful stewardship. Every consigned vehicle in
              our program is stored in climate-controlled facilities, maintained to certified
              service standards, and returned in the same or better condition than received.
            </p>
            <p className="text-brand-blue/70 text-md md:text-lg leading-relaxed">
              Our operational protocols are designed to protect both the performance
              integrity and long-term resale value of every automobile we manage — so your
              vehicle grows in value alongside its earnings.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}
