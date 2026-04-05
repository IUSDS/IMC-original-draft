import Image from "next/image";

const OCCASIONS = [
  "CHAUFFEUR-DRIVEN LUXURY",
  "SELF-DRIVE EXPERIENCES",
  "WEDDINGS & CELEBRATIONS",
  "LIFESTYLE & EVENTS",
];

// Placeholder: replace with /images/home/tailored-occasion.webp once available
const SECTION_IMAGE = "/images/home/tailoredDesktop.webp";
const SECTION_IMAGE_MOBILE = "/images/home/tailoredMobile.webp";

export default function HomeTailoredOccasionSection() {
  return (
    <section aria-label="Tailored for every occasion" className="w-full">

      {/* ── Desktop: explicit CSS grid — heading overlaps image, list aligns to image edge ── */}
      <div className="hidden lg:grid grid-cols-[55%_45%]">

        {/*
          HEADING — col-start-1 col-span-2 row-start-1
          Spans full section width so OCCASION bleeds naturally over the image.
          z-10 + relative ensures text paints above the image layer.
        */}
        <div className="col-start-1 col-span-2 row-start-1 relative z-10 pl-16 lg:pl-24 pb-6">
          <h2
            className="font-bellefair uppercase text-brand-blue leading-none"
            aria-label="Tailored for every occasion"
          >
            {/* TAILORED — left anchor, large */}
            <span className="block text-[5rem] lg:text-[6.5rem]">
              TAILORED
            </span>

            {/*
              FOR — indented toward the end of TAILORED.
              pl-[30%] places it at ~30% of the full-width heading div
              which lands roughly under the second half of TAILORED.
            */}
            <span className="block text-[2.75rem] lg:text-[3.25rem]leading-tight pl-[28%] mt-1">
              FOR
            </span>

            {/*
              EVERY + OCCASION — EVERY at same indent as FOR, OCCASION large
              and overflows rightward into the image area.
            */}
            <span className="flex items-baseline gap-3 pl-[28%] leading-none -mt-8">
              <span className="text-[2.75rem] lg:text-[3.25rem]">
                EVERY
              </span>
              <span className="text-[5rem] lg:text-[6.5rem] whitespace-nowrap">
                OCCASION
              </span>
            </span>
          </h2>
        </div>

        {/*
          LIST — col-start-1 row-start-2
          Width = 55% column. border-b on each <li> spans exactly to the image edge.
          pl-16 on each <li> indents the text; the border itself starts from col left edge.
        */}
        <div className="col-start-1 row-start-2 lg:ml-20">
          <ul className="border-t border-brand-gray-100">
            {OCCASIONS.map((item) => (
              <li
                key={item}
                className="pl-16 lg:pl-8 py-6 lg:py-12 border-b border-brand-gray-100 text-base lg:text-2xl text-brand-blue"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/*
          IMAGE — col-start-2 row-start-1 row-span-2
          Spans both grid rows → height exactly equals heading row + list row.
          Never exceeds content height. fill + object-left focuses the car.
        */}
        <div className="col-start-2 row-start-1 row-span-2 relative">
          <Image
            src={SECTION_IMAGE}
            alt="Luxury automobile for every occasion"
            fill
            sizes="45vw"
            className="object-cover object-left"
          />
        </div>
      </div>

      {/* ── Mobile: flex-col — heading → image → list ─────────────────────────── */}
      <div className="flex flex-col lg:hidden">

        {/* 1. Heading */}
        <div className="px-6 pt-6 pb-8 text-center">
          <h2 className="font-bellefair text-3xl sm:text-4xl uppercase tracking- text-brand-blue leading-tight">
            TAILORED FOR
            <br />
            EVERY OCCASION
          </h2>
        </div>

        {/* 2. Image — aspect-ratio wrapper prevents CLS */}
        <div className="pb-2 relative w-full h-[200px]">
          <Image
            src={SECTION_IMAGE_MOBILE}
            alt="Luxury automobile for every occasion"
            fill
            sizes="100vw"
            className="object-cover px-6 object-center"
          />
        </div>

        {/* 3. Occasion list */}
        <ul className="border-t border-brand-gray-100 pb-14 text-center">
          {OCCASIONS.map((item) => (
            <li
              key={item}
              className="px-6 py-5 border-b border-brand-gray-100 text-sm tracking-[0.2em] text-brand-blue-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}
