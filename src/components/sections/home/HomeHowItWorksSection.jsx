const STEPS = [
  { n: "01", title: "SELECT YOUR ITINERARY" },
  { n: "02", title: "PERSONAL IDENTIFICATION" },
  { n: "03", title: "DEFINE YOUR REQUIREMENTS" },
  { n: "04", title: "SPECIFY LOGISTICS" },
  { n: "05", title: "DOCUMENTATION" },
  { n: "06", title: "FORMALIZE RESERVATION" },
];

export default function HomeHowItWorksSection() {
  return (
    <section
      className="w-full px-6 sm:px-12 lg:px-20 py-20 lg:py-28"
      aria-labelledby="how-it-works-heading"
    >
      <h2
        id="how-it-works-heading"
        className="font-bellefair text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[0.12em] text-brand-blue text-center mb-16 lg:mb-20"
      >
        How It Works
      </h2>

      {/* Desktop: 2-column grid — lg+ */}
      <div className="hidden md:block mx-auto  border-brand-blue">
        <div className="grid grid-cols-2">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              className={`flex items-center lg:gap-10 px-6 lg:px-10 py-12 border-b border-brand-blue${
                i % 2 === 0 ? " border-r border-brand-blue" : ""
              }`}
            >
              <span className="md:text-5xl lg:text-7xl leading-none text-brand-blue-600 w-28 shrink-0 tabular-nums">
                {step.n}
              </span>
              <span className="text-md sm:text-lg md:text-xl lg:text-2xl uppercase text-brand-blue">
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: single column — below lg */}
      <div className="md:hidden border-t border-brand-blue">
        {STEPS.map((step) => (
          <div
            key={step.n}
            className="flex items-center gap-6 sm:gap-12 py-8 border-b border-brand-blue"
          >
            <span className="text-5xl leading-none text-brand-blue-600 w-16 shrink-0 tabular-nums">
              {step.n}
            </span>
            <span className="text-[17px] sm:text-lg  uppercase text-brand-blue">
              {step.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
