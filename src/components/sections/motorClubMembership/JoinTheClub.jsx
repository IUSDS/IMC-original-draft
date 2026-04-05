import Image from "next/image";
import Link from "next/link";

export default function JoinTheClub() {
  return (
    <section className="bg-brand-white overflow-hidden">
      <div className="px-4 sm:px-6 lg:px-10 xl:px-14 pb-14 md:pb-20">

        {/* ── Mobile-only heading (shown above images on small screens) ── */}
        <div className="md:hidden pt-8 pb-10">
          <h2 className="text-center text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
            Join The Club
          </h2>
          <div className="h-[3px] w-54 mt-2 bg-brand-gold-gradient mx-auto" />
        </div>

        {/* ── Main grid: 45% images | 55% content ── */}
        <div className="grid md:grid-cols-[45%_55%] items-stretch">

          {/* ── Left: 3-image mosaic ──
              Left col = 1 tall image (row-span-2), Right col = 2 images (60/40) */}
          <div className="grid grid-cols-2 grid-rows-[2fr_3fr] min-h-[280px]">

            {/* Left — tall, spans both rows */}
            <div className="relative row-span-2 overflow-hidden group">
              <Image
                src="/images/motor-club-membership/club-vertical.webp"
                alt="Luxury sedan"
                fill
                className="object-cover object-center transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 50vw, 22vw"
              />
            </div>

            {/* Right top — 60% of height */}
            <div className="relative overflow-hidden group">
              <Image
                src="/images/motor-club-membership/club-2.webp"
                alt="Mercedes sedan"
                fill
                className="object-cover object-center transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 50vw, 22vw"
              />
            </div>

            {/* Right bottom — 40% of height */}
            <div className="relative overflow-hidden group">
              <Image
                src="/images/motor-club-membership/club-3.webp"
                alt="Mercedes G-Wagon"
                fill
                className="object-cover object-center transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 50vw, 22vw"
              />
            </div>

          </div>

          {/* ── Right: text + CTA ── */}
          <div className="flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-16 py-10 md:py-20">

            {/* Desktop-only heading */}
            <div className="hidden md:block mb-6">
              <h2 className="text-center text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
                Join The Club
              </h2>
              <div className="h-[3px] w-54 mt-3 bg-brand-gold-gradient mx-auto" />
            </div>

            <p className="text-center text-brand-blue text-md md:text-lg  leading-relaxed mb-10 max-w-full mx-auto">
              If you are passionate about automotive excellence and a refined lifestyle,
              we invite you to apply. Complete our online application to begin your
              journey with the Indian Motor Club.
            </p>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center bg-brand-blue text-brand-white text-[11px] lg:text-[14px] tracking-[0.22em] uppercase px-10 py-4 lg:py-6 lg:px-12 w-fit hover:opacity-90 transition-opacity duration-200 motion-reduce:transition-none mx-auto"
            >
              Apply for Membership
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
