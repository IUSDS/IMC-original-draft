import Image from "next/image";

// Add images to public/images/chauffeur-service/ as specified below
const OCCASIONS = [
  {
    label: "Corporate & Executive Travel",
    src: "/images/chauffeur-service/corporate.webp",
  },
  {
    label: "Airport Transfers And FBO Pickups",
    src: "/images/chauffeur-service/airport.webp",
  },
  {
    label: "Weddings, Galas, And Luxury Events",
    src: "/images/chauffeur-service/weddings.webp",
  },
  {
    label: "Evenings Out, Concerts Or Private Outings",
    src: "/images/chauffeur-service/events.webp",
  },
  {
    label: "Sightseeing And Tailored Itineraries",
    src: "/images/chauffeur-service/sightseeing.webp",
  },
];

function OccasionCard({ label, src, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden min-h-[240px] sm:min-h-0 ${className}`}
    >
      <Image
        src={src}
        alt={label}
        fill
        className="object-cover object-center"
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
        priority={false}
      />

      {/* Darker tint */}
      <div
        className="absolute inset-0 bg-black/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
        aria-hidden="true"
      />

      {/* Caption */}
      <div className="absolute bottom-0 left-0 p-4 md:p-5 lg:p-6">
        <span className="text-brand-white text-lg sm:text-xl lg:text-2xl font-medium leading-[1.1] drop-shadow-md max-w-[18ch] block">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function PerfectForOccasionSection() {
  return (
    <section className="bg-brand-white py-16 md:py-24">
      {/* Heading block */}
      <div className="text-center mb-8 md:mb-12 px-6 lg:px-10 xl:px-14">
        <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight mb-3">
          Perfect For Every Occasion
        </h2>
        <p className="text-brand-blue text-md md:text-lg">
          Our chauffeur services are ideal for:
        </p>
      </div>

      {/* Collage grid */}
      <div className="max-w-full mx-auto">
        {/* Desktop / tablet */}
        <div className="hidden sm:block">
          {/* Row 1 */}
          <div className="grid sm:grid-cols-3 h-[240px] md:h-[280px] lg:h-[320px]">
            {OCCASIONS.slice(0, 3).map(({ label, src }) => (
              <OccasionCard
                key={label}
                label={label}
                src={src}
                className="h-full"
              />
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid sm:grid-cols-2 h-[240px] md:h-[280px] lg:h-[320px]">
            {OCCASIONS.slice(3).map(({ label, src }) => (
              <OccasionCard
                key={label}
                label={label}
                src={src}
                className="h-full"
              />
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="grid grid-cols-1 sm:hidden">
          {OCCASIONS.map(({ label, src }) => (
            <OccasionCard
              key={label}
              label={label}
              src={src}
              className="aspect-[16/10]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}