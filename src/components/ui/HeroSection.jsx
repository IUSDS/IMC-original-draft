import Image from "next/image";

export default function HeroSection({
  heading = "Motor Club Membership",
  backgroundSrc = "/images/motor-club-membership/hero.webp",
}) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src={backgroundSrc}
        alt="Motor Club Membership — Luxury fleet"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Simple dark tint overlay */}
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />

      {/* Heading */}
      <div className="relative z-10 text-center px-6 sm:pb-[16rem] pb-[14rem]">
        <h1 className="font-bellefair text-brand-white text-5xl sm:text-7xl md:text-6xl lg:text-7xl uppercase leading-tight">
          {heading}
        </h1>
      </div>

      {/* Curvy bottom divider — white wave biting into hero from below */}
      {/* <div className="absolute bottom-0 left-0 right-0 z-10" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 md:h-14 lg:h-[72px] block"
        >
          <path d="M0,72 Q360,0 720,36 Q1080,72 1440,0 L1440,72 L0,72 Z" fill="white" />
        </svg>
      </div> */}
    </section>
  );
}