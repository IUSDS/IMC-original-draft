import Link from "next/link";

export default function IntroSection() {
  return (
    <section className="bg-brand-white py-20 lg:py-28 px-6">
      <div className="max-w-full mx-auto text-center">
        <h2 className="md:px-12 text-brand-blue text-3xl sm:text-4xl lg:text-[45px] uppercase tracking-wider leading-tight">
          Access India’s Finest Exotic and Luxury Vehicles
        </h2>
        <p className="max-w-3xl mx-auto mt-8 text-brand-blue/80 text-md sm:text-lg leading-relaxed mb-10">
          The Indian Motor Club Rental Membership is for those who want a world-class garage
          without the complexities of ownership. Get priority access to a well-maintained fleet
          across India&apos;s major hubs for high-performance weekend drives and refined city
          commutes. Enjoy premier vehicle access, priority reservations, and a service model
          tailored to your lifestyle.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-brand-blue text-brand-white text-[11px] sm:text-[14px] lg:text-[13px] tracking-[0.22em] uppercase px-10 py-4 lg:py-5 lg:px-14 hover:opacity-90 transition-opacity duration-200 motion-reduce:transition-none"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
