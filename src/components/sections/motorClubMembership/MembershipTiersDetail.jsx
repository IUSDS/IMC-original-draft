import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────

const EXECUTIVE_FEATURES = [
  {
    title: "Premium Vehicle Storage",
    desc: "Climate-controlled, 24/7 monitored facilities.",
  },
  {
    title: "Concierge Logistics",
    desc: "White-glove vehicle pickup and delivery.",
  },
  {
    title: "Private Club Access",
    desc: "Entry to our exclusive lounges and member-only social bars.",
  },
  {
    title: "Tier-One Priority",
    desc: "First-access bookings for our rarest exotic and vintage assets.",
  },
];

const SOCIAL_FEATURES = [
  {
    title: "Premium Vehicle Storage",
    desc: "Full access to our private lounges across major Indian hubs.",
  },
  {
    title: "Signature Events",
    desc: "Invitations to road rallies, social mixers, and luxury showcases.",
  },
  {
    title: "Priority Fleet Access",
    desc: "Preferred booking rates and VIP scheduling.",
  },
];

// ─── Shared content box ───────────────────────────────────────────────────────

function ContentBoxRight({ intro, features }) {
  return (
    <div className="flex rounded-xl md:rounded-l-xl md:rounded-r-none flex-col justify-center h-full py-10 bg-brand-blue-gradient">
      <p className="text-center px-2 md:px-12 md:text-left text-brand-white text-md lg:text-2xl leading-relaxed mb-5">
        {intro}
      </p>
      <ul className="divide-y px-8 md:px-12 divide-brand-white/15">
        {features.map((f) => (
          <li key={f.title} className="py-3">
            <span className="font-medium text-brand-white text-md lg:text-lg">
              {f.title}:{" "}
            </span>
            <span className="text-brand-white/70 text-md lg:text-lg">
              {f.desc}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContentBoxLeft({ intro, features }) {
  return (
    <div className="flex rounded-xl md:rounded-r-xl md:rounded-l-none flex-col justify-center h-full py-10 bg-brand-blue-gradient">
      <p className="text-center px-2 md:px-12 md:text-left text-brand-white text-md lg:text-2xl leading-relaxed mb-5">
        {intro}
      </p>
      <ul className="divide-y px-8 md:px-12 divide-brand-white/15">
        {features.map((f) => (
          <li key={f.title} className="py-3">
            <span className="font-medium text-brand-white text-md lg:text-lg">
              {f.title}:{" "}
            </span>
            <span className="text-brand-white/70 yext-md lgLtext-lg">
              {f.desc}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function MembershipTiersDetail() {
  return (
    <section className="bg-brand-white overflow-hidden py-14 lg:py-16">
      {/* ══ Executive Membership ══════════════════════════════════════════════ */}
      <div className="px-3 md:px-0">
        {/* Heading — Executive (underline behind text, ends at text end, starts off-screen left) */}
        {/* Heading — Executive (underline behind text, ends at text end, starts off-screen left) */}
        <div className="mb-8 md:mb-14 px-6 md:px-0 flex justify-center md:justify-start">
          <div className="relative inline-block md:pl-16 pb-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[100vw] bottom-0 h-[46px] sm:h-[52px] md:h-[56px] lg:h-[60px] z-0"
              style={{
                right: "clamp(-16px, -1.2vw, -32px)", // extend a bit past heading end
                backgroundImage:
                  "url(/images/motor-club-membership/left-heading-underline.webp)",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right bottom",
                backgroundSize: "auto 100%",
              }}
            />
            <h3 className="relative z-10 font-bellefair text-brand-blue text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-center md:text-left">
              Executive Membership
            </h3>
          </div>
        </div>

        {/* Two-col body:
            DOM order → [image] [content]
            Mobile  (flex-col): image ↓ content (both centered, off-edge)
            Desktop (flex-row): image flush-LEFT | content flush after gap */}
        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-4 lg:gap-5">
          {/* Image — mobile: centered, max-width; desktop: 40%, flush to left edge */}
          <div
            className="relative w-full max-w-[440px] mx-auto h-[280px] sm:h-[340px]
                          md:max-w-none md:mx-0 md:w-[40%] md:flex-shrink-0 md:h-auto md:min-h-[400px]
                          overflow-hidden group"
          >
            <Image
              src="/images/motor-club-membership/exec-membership.webp"
              alt="Executive Membership — luxury SUV"
              fill
              className="object-cover object-center rounded-xl md:rounded-r-xl md:rounded-l-none transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]"
              sizes="(max-width: 767px) 90vw, 40vw"
            />
          </div>

          {/* Content — mobile: centered, max-width; desktop: flex-1, flush to right of gap */}
          <div
            className="w-full max-w-[440px] mx-auto
                          md:max-w-none md:mx-0 md:flex-1"
          >
            <ContentBoxRight
              intro="Ideal for the collector and connoisseur who requires full-service asset management. Includes:"
              features={EXECUTIVE_FEATURES}
            />
          </div>
        </div>
      </div>

      {/* ══ Social Membership ════════════════════════════════════════════════ */}
      <div className="pt-14 lg:pt-16 px-3 md:px-0">
        {/* Heading — Social (underline behind text, starts at text start, runs off-screen right) */}
        {/* Heading — Social (underline behind text, starts at text start, runs off-screen right) */}
        <div className="mb-8 md:mb-14 px-6 md:px-0 flex justify-center md:justify-end">
          <div className="relative inline-block md:pr-16 pb-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[100vw] bottom-0 h-[46px] sm:h-[52px] md:h-[56px] lg:h-[60px] z-0"
              style={{
                left: "clamp(-16px, -1.2vw, -32px)", // extend a bit past heading start
                backgroundImage:
                  "url(/images/motor-club-membership/right-heading-underline.webp)",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "left bottom",
                backgroundSize: "auto 100%",
              }}
            />
            <h3 className="relative z-10 font-bellefair text-brand-blue text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-center md:text-right">
              Social Membership
            </h3>
          </div>
        </div>

        {/* Two-col body:
            DOM order → [image] [content]
            Mobile  (flex-col):          image ↓ content (both centered, off-edge)
            Desktop (flex-row-reverse):  content flush-LEFT | image flush-RIGHT */}
        <div className="flex flex-col md:flex-row-reverse items-center md:items-stretch gap-6 md:gap-4 lg:gap-5">
          {/* Image — mobile: centered; desktop: 40%, flush to RIGHT edge (first in reversed row) */}
          <div
            className="relative w-full max-w-[440px] mx-auto h-[280px] sm:h-[340px]
                          md:max-w-none md:mx-0 md:w-[40%] md:flex-shrink-0 md:h-auto md:min-h-[400px]
                          overflow-hidden group"
          >
            <Image
              src="/images/motor-club-membership/social-membership.webp"
              alt="Social Membership — Range Rover"
              fill
              className="object-cover object-center rounded-xl md:rounded-l-xl md:rounded-r-none transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]"
              sizes="(max-width: 767px) 90vw, 40vw"
            />
          </div>

          {/* Content — mobile: centered; desktop: flex-1, flush to LEFT edge (second in reversed row) */}
          <div
            className="w-full max-w-[440px] mx-auto
                          md:max-w-none md:mx-0 md:flex-1"
          >
            <ContentBoxLeft
              intro="Designed for those who value the community and the curated experience. Includes:"
              features={SOCIAL_FEATURES}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
