const REQUIREMENTS = [
  "Deliver vehicles in showroom condition, fully fueled and professionally detailed.",
  "Provide spare keys, original manuals, and all factory accessories.",
  "Disclose all modifications, full service history, and previous maintenance records.",
  "Maintain active comprehensive insurance for the duration of the consignment period.",
];

export default function OwnerRequirementsSection() {
  return (
    <section className="bg-brand-blue-gradient py-16 md:py-24 overflow-hidden">
      <div className="px-6 lg:px-10 xl:px-14">

        {/* Mobile-only heading — above collage on small screens */}
        <div className="md:hidden mb-8">
          <h2 className="font-bellefair text-center text-brand-white text-3xl sm:text-4xl uppercase leading-tight">
            Owner Responsibilities And Entry Requirements
          </h2>
          <div className="h-[3px] w-16 mt-4 bg-brand-gold-gradient mx-auto" aria-hidden="true" />
        </div>

        <div className="flex flex-col md:grid md:grid-cols-[45%_55%] md:items-stretch gap-10 md:gap-8">

          {/* Left: 3-image mosaic — order-1 on both mobile and desktop */}
          <div className="order-1 w-full max-w-[480px] mx-auto md:max-w-none aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
            {/*
              TODO: add assets:
                Tall left col:   /images/vehicle-consignment-program/requirements-left.webp
                Top-right:       /images/vehicle-consignment-program/requirements-top.webp
                Bottom-right:    /images/vehicle-consignment-program/requirements-bottom.webp
              Replace each placeholder div with:
                <div className="relative overflow-hidden ...">
                  <Image src="..." alt="..." fill className="object-cover object-center"
                         sizes="(max-width: 767px) 50vw, 22vw" />
                </div>
            */}
            <div className="grid grid-cols-2 grid-rows-[2fr_3fr] h-full min-h-[300px]">
              {/* Tall left — spans both rows */}
              <div className="row-span-2 bg-brand-blue-700 overflow-hidden" />
              {/* Top-right */}
              <div className="bg-brand-blue-600 overflow-hidden" />
              {/* Bottom-right */}
              <div className="bg-brand-blue-700/70 overflow-hidden" />
            </div>
          </div>

          {/* Right: heading + intro + bullets — order-2 */}
          <div className="order-2 flex flex-col justify-center md:pl-4 lg:pl-8">

            {/* Desktop-only heading */}
            <div className="hidden md:block mb-6">
              <h2 className="font-bellefair text-brand-white text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
                Owner Responsibilities And Entry Requirements
              </h2>
              <div className="h-[3px] w-16 mt-4 bg-brand-gold-gradient" aria-hidden="true" />
            </div>

            <p className="text-brand-white/70 text-md md:text-lg leading-relaxed mb-6">
              To participate in this program, owners should:
            </p>

            <ul className="space-y-4">
              {REQUIREMENTS.map((req) => (
                <li key={req} className="flex items-start gap-3">
                  <span
                    className="mt-[7px] w-2 h-2 rounded-full bg-brand-gold-2 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-brand-white/80 text-md md:text-lg leading-relaxed">
                    {req}
                  </span>
                </li>
              ))}
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
}
