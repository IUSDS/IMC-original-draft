import HeroSection from "@/components/ui/HeroSection";
import IntroLifestyleSection from "@/components/sections/chauffeur-service/IntroLifestyleSection";
import WhyChooseSection from "@/components/sections/chauffeur-service/WhyChooseSection";
import PerfectForOccasionSection from "@/components/sections/chauffeur-service/PerfectForOccasionSection";
import HigherStandardSection from "@/components/sections/chauffeur-service/HigherStandardSection";
import BookingConversionSection from "@/components/sections/chauffeur-service/BookingConversionSection";

export const metadata = {
  title: "Chauffeur Service | IMC Rentals",
  description:
    "Premium chauffeur services for corporate travel, airport transfers, weddings, and private events. Professional drivers, total discretion, and seamless integration with our luxury fleet.",
};

export default function ChauffeurServicePage() {
  return (
    <main>
      <HeroSection
        heading="Chauffeur Service"
        backgroundSrc="/images/chauffeur-service/hero.webp"
      />
      <IntroLifestyleSection />
      <WhyChooseSection />
      <PerfectForOccasionSection />
      <HigherStandardSection />
      <BookingConversionSection />
    </main>
  );
}
