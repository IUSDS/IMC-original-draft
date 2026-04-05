import Link from "next/link";

export default function JoinRentalMembershipSection() {
  return (
    <section className="bg-brand-white py-16 lg:py-20 px-6">
      {/* Dark banner floats on the white canvas */}
      <div className="max-w-full mx-auto bg-brand-blue-gradient px-8 md:px-12 py-16 lg:py-20 text-center">
        <h2 className="text-brand-white text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
          Ready To Join?
        </h2>
        <div
          className="h-px w-32 mt-3 mb-8 mx-auto"
          style={{ background: "var(--grad-brand-gold)" }}
        />
        <p className="text-brand-white/80 text-lg md:text-lg lg:text-[22px] leading-relaxed mb-10 max-w-6xl mx-auto">
          Start your journey with the Rental Membership that matches your pace. Complete the
          inquiry form below to begin your application and gain priority access to the finest
          luxury car rentals in India.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center border border-brand-white text-brand-white text-[11px] sm:text-[14px] lg:text-[13px] tracking-[0.22em] uppercase px-10 py-4 lg:py-5 lg:px-14 hover:bg-brand-white hover:text-brand-blue transition-colors duration-200 motion-reduce:transition-none"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
