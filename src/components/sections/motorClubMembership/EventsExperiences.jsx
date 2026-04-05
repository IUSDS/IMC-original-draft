import EventsTabs from "./EventsTabs";
import MobileEventTabs from "./MobileEventTabs";

export default function EventsExperiences() {
  return (
    <section className="bg-brand-white py-16 md:py-20 overflow-hidden">
      <div className="mx-auto mb-10 max-w-full px-6 text-center md:mb-12">
        <h2 className="text-brand-blue text-3xl sm:text-4xl lg:text-5xl uppercase">
          Events &amp; Experiences
        </h2>

        <span
          className="block h-[2px] w-100 bg-brand-blue mx-auto mt-4 mb-6"
          aria-hidden="true"
        />

        <p className="text-brand-blue text-md md:text-xl leading-relaxed">
          Indian Motor Club hosts a dynamic calendar that blends automotive excellence
          with high-tier lifestyle and culture.
        </p>
      </div>

      <div className="hidden md:block">
        <EventsTabs />
      </div>

      <div className="md:hidden">
        <MobileEventTabs />
      </div>
    </section>
  );
}