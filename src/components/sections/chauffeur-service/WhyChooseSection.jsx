import Image from "next/image";

const FEATURES = [
  {
    label: "Professional Drivers",
    desc: "VIP-trained chauffeurs who prioritize discretion and punctuality.",
  },
  {
    label: "Total Integration",
    desc: "Use our chauffeurs with any vehicle from our luxury and exotic fleet for a seamless experience.",
  },
  {
    label: "Complete Privacy",
    desc: "Travel in a quiet, sophisticated environment designed for your comfort.",
  },
  {
    label: "End-to-End Service",
    desc: "From the initial greeting to your final destination, we handle every detail of the journey.",
  },
];

const goldLine =
  "bg-[linear-gradient(180deg,rgba(214,181,84,0.95)_0%,rgba(157,118,27,0.95)_100%)]";

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a2b4c] px-6 py-16 md:py-24 lg:px-10 xl:px-14">
      <div className="absolute inset-0 opacity-[0.17]" aria-hidden="true">
        <Image
          src="/images/chauffeur-service/chauffeur-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority={false}
        />
      </div>

      <div className="absolute inset-0 bg-[#0a2b4c]/20" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,30,55,0.08)_0%,rgba(7,30,55,0.22)_100%)]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14 lg:gap-20">
          <div className="max-w-[34rem]">
            <h2 className="font-bellefair text-[2.35rem] italic uppercase leading-[1.08] tracking-[0.055em] text-white sm:text-[2.8rem] lg:text-[3.35rem]">
              Why Choose Our
              <br />
              Chauffeur Services
            </h2>
          </div>

          <div className="max-w-[42rem] md:pt-1 lg:pt-2">
            <p className="text-base leading-[1.75] text-white/80 sm:text-[1.08rem] lg:text-[1.16rem]">
              We offer curated membership levels designed to suit varying
              lifestyles. Whether you are primarily interested in access to
              exotic or premium assets and professionally managed movement
              solutions, our membership tiers are designed to cater to your
              specific needs.
            </p>
          </div>
        </div>

        <div className="relative mt-12 md:mt-16 lg:mt-18 [--spine-x:2.25rem] [--card-offset:3.8rem] md:[--spine-x:8.25rem] md:[--card-offset:11.3rem] lg:[--spine-x:8.8rem] lg:[--card-offset:12.2rem] xl:[--spine-x:9.1rem] xl:[--card-offset:12.8rem]">
          <div
            className={`absolute left-0 top-0 bottom-12 w-px md:hidden ${goldLine} opacity-90`}
            aria-hidden="true"
          />

          {/* <div
            className={`absolute left-0 top-[-5.9rem] hidden h-px w-[var(--spine-x)] md:block ${goldLine} opacity-90`}
            aria-hidden="true"
          /> */}
          <div
            className={`absolute left-[var(--spine-x)] top-[-5.9rem] bottom-12 hidden w-px md:block ${goldLine} opacity-90`}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6 md:gap-9 lg:gap-10">
            {FEATURES.map((item) => (
              <div
                key={item.label}
                className="relative pl-[var(--card-offset)]"
              >
                <div
                  className={`absolute left-0 top-1/2 h-px w-[var(--card-offset)] -translate-y-1/2 md:hidden ${goldLine} opacity-90`}
                  aria-hidden="true"
                />

                <div
                  className={`absolute left-[var(--spine-x)] top-1/2 hidden h-px w-[calc(var(--card-offset)-var(--spine-x))] -translate-y-1/2 md:block ${goldLine} opacity-90`}
                  aria-hidden="true"
                />

                <div className="ml-auto flex min-h-[78px] w-full items-center border border-white/10 bg-white/[0.13] px-5 py-4 shadow-[0_12px_34px_rgba(0,0,0,0.12)] backdrop-blur-[2px] md:min-h-[84px] md:px-8 md:py-5 lg:min-h-[88px] lg:px-9">
                  <p className="text-sm leading-[1.65] text-white/82 md:text-[1.08rem] lg:text-[1.14rem]">
                    <span className="font-semibold text-white">
                      {item.label}:
                    </span>{" "}
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-[1.8] text-white/55 md:mt-14 md:text-base">
          From the moment your chauffeur greets you to the minute you are
          delivered safely to your destination, every detail is handled with
          professionalism and refined service.
        </p>
      </div>
    </section>
  );
}