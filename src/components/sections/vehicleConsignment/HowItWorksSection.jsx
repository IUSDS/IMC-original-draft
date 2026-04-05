const STEPS = [
  {
    title: "Vehicle Inspection & Onboarding",
    desc: "Thorough condition check, full documentation, and tracking systems activated for transparent management.",
  },
  {
    title: "Premium Market Placement",
    desc: "Featured across exclusive channels reaching clients for weddings, corporate summits, and high-profile events.",
  },
  {
    title: "Fully Managed Chauffeur Oversight",
    desc: "Operated only by professional, verified chauffeurs with comprehensive insurance for every reservation.",
  },
  {
    title: "Monthly Income & Reporting",
    desc: "Detailed monthly statements for every booking — from luxury weddings to corporate hospitality movements.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-brand-white py-16 md:py-24 px-6 lg:px-10 xl:px-14">

      {/* Heading */}
      <div className="text-center mb-14 md:mb-20">
        <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase">
          How Does It Work?
        </h2>
      </div>

      {/* Steps grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">

        {/* Connector line — desktop only, spans between outer circle centers */}
        <div
          className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-brand-blue/15"
          aria-hidden="true"
        />

        {STEPS.map((step, i) => (
          <div key={step.title} className="flex flex-col items-center text-center">

            {/* Circle badge */}
            <div className="relative z-10 w-12 h-12 rounded-full border border-brand-blue/25 bg-brand-white flex items-center justify-center mb-5 flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-brand-blue" />
            </div>

            {/* Step label */}
            <span className="text-brand-blue/40 text-[10px] tracking-[0.2em] uppercase mb-2">
              Step {String(i + 1).padStart(2, "0")}
            </span>

            {/* Title */}
            <h3 className="text-brand-blue text-base md:text-lg font-medium uppercase leading-snug mb-3">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-brand-blue/60 text-sm leading-relaxed max-w-[220px]">
              {step.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}
