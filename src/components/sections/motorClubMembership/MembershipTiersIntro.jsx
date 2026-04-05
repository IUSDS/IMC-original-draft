export default function MembershipTiersIntro() {
  return (
    <section className="bg-brand-blue-gradient py-20 px-6">
      <div
        className="
          max-w-7xl mx-auto relative
          [--frameLeft:18px]
          [--frameRight:18px]
          [--gapH:72px]
          [--breakAt:clamp(120px,18vw,160px)]
          md:[--frameLeft:clamp(220px,26vw,200px)]
          md:[--frameRight:clamp(48px,26vw,200px)]
          md:[--gapH:96px]
          md:[--breakAt:50%]
        "
      >
        {/* Figma-style frame: two half-rectangles (verticals are split with a gap) */}
        <div className="hidden lg:block pointer-events-none absolute inset-1 " aria-hidden="true">
          {/* Top horizontal */}
          <span
            className="absolute top-0 h-px opacity-80"
            style={{
              left: "var(--frameLeft)",
              right: "var(--frameRight)",
              background: "var(--grad-brand-gold)",
            }}
          />
          {/* Bottom horizontal */}
          <span
            className="absolute bottom-0 h-px opacity-80"
            style={{
              left: "var(--frameLeft)",
              right: "var(--frameRight)",
              background: "var(--grad-brand-gold)",
            }}
          />

          {/* Left vertical — TOP segment */}
          <span
            className="absolute left-0 w-px opacity-80"
            style={{
              left: "var(--frameLeft)",
              top: 0,
              height: "calc(var(--breakAt) - (var(--gapH) / 2))",
              background: "var(--grad-brand-gold)",
            }}
          />
          {/* Left vertical — BOTTOM segment */}
          <span
            className="absolute left-0 w-px opacity-80"
            style={{
              left: "var(--frameLeft)",
              top: "calc(var(--breakAt) + (var(--gapH) / 2))",
              bottom: 0,
              background: "var(--grad-brand-gold)",
            }}
          />

          {/* Right vertical — TOP segment */}
          <span
            className="absolute w-px opacity-80"
            style={{
              right: "var(--frameRight)",
              top: 0,
              height: "calc(var(--breakAt) - (var(--gapH) / 1.2))",
              background: "var(--grad-brand-gold)",
            }}
          />
          {/* Right vertical — BOTTOM segment */}
          <span
            className="absolute w-px opacity-80"
            style={{
              right: "var(--frameRight)",
              top: "calc(var(--breakAt) + (var(--gapH) / 1.2))",
              bottom: 0,
              background: "var(--grad-brand-gold)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative lg:py-4 grid lg:grid-cols-[minmax(220px,545px)_1fr] items-center gap-10">
          {/* Left: heading */}
          <div className="py-2 lg:py-12">
            <h2 className="text-center text-brand-white text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
              Membership Tiers
            </h2>
          </div>

          <hr
            className="block lg:hidden border-0 h-1 w-full mx-2"
            style={{
              background: "var(--grad-brand-gold)",
              height: "1px",
              borderRadius: "2px"
            }}
          />

          {/* Right: centered copy (inside the framed area visually) */}
          <div className="py-2 lg:py-14">
            <p className="text-brand-white text-md md:text-lg text-center lg:max-w-[560px] lg:ml-auto">
              We offer two distinct levels of access designed to suit your lifestyle.
              Our tiers are built to meet your specific needs, providing full-service
              management for your own vehicle collection, priority access to our elite
              rental fleet, and entry into our social community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}