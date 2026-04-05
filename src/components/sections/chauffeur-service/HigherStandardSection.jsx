import Image from "next/image";

const SERVICES = [
  {
    title: "DISCREET & REFINED",
    desc: "Professionalism from start to finish.",
    imgKey: "standard1",
  },
  {
    title: "STRESS-FREE TRAVEL",
    desc: "We handle the traffic, navigation, and parking.",
    imgKey: "standard2",
  },
  {
    title: "UNMATCHED RELIABILITY",
    desc: "A commitment to being on time, every time.",
    imgKey: "standard3",
  },
];

export default function HigherStandardSection() {
  return (
    <section className="bg-brand-white py-16 md:py-24">
      <div className="max-w-full mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16 px-6 lg:px-10 xl:px-14">
          <h2 className="font-bellefair text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight">
            A Higher Standard Of Service
          </h2>
        </div>

        {/* Full-width divider rows */}
        <div className="border-y border-brand-gray-100">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              className={
                index !== SERVICES.length - 1
                  ? "border-b border-brand-gray-100"
                  : ""
              }
            >
              {/* Desktop / tablet padded content */}
              {/* Desktop / tablet padded content */}
              <div className="hidden md:grid md:grid-cols-3 items-center gap-10 lg:gap-14 px-8 lg:px-12 xl:px-16 py-10 md:py-12">
                <div className="flex justify-center">
                  <div className="relative w-full max-w-[280px] lg:max-w-[320px] h-32 lg:h-36 overflow-hidden">
                    <Image
                      src={`/images/chauffeur-service/${service.imgKey}.webp`}
                      alt={service.title}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 1023px) 280px, 320px"
                    />
                  </div>
                </div>

                <div className="text-center flex justify-center">
                  <h3 className="font-bellefair text-brand-blue text-2xl md:text-3xl lg:text-[2rem] uppercase leading-[1.05] max-w-[12ch]">
                    {service.title}
                  </h3>
                </div>

                <div className="flex justify-center md:justify-start">
                  <p className="text-brand-blue/70 text-lg lg:text-[1.45rem] leading-relaxed max-w-[20ch]">
                    {service.desc}
                  </p>
                </div>
              </div>

              {/* Mobile */}
              <div className="md:hidden py-6">
                <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] aspect-[16/9] overflow-hidden">
                  <Image
                    src={`/images/chauffeur-service/${service.imgKey}.webp`}
                    alt={service.title}
                    fill
                    className="object-cover object-center"
                    sizes="100vw"
                  />
                </div>

                <div className="px-6 pt-5 text-center">
                  <h3 className="font-bellefair text-brand-blue text-2xl uppercase leading-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-brand-blue/70 text-base leading-relaxed max-w-md mx-auto">
                    {service.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
