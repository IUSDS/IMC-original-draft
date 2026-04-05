import HeroSection from "@/components/ui/HeroSection";
import EarningAssetSection from "@/components/sections/vehicleConsignment/EarningAssetSection";
import FullServiceSection from "@/components/sections/vehicleConsignment/FullServiceSection";
import HowItWorksSection from "@/components/sections/vehicleConsignment/HowItWorksSection";
import AssetLegacySection from "@/components/sections/vehicleConsignment/AssetLegacySection";
import OwnerRequirementsSection from "@/components/sections/vehicleConsignment/OwnerRequirementsSection";
import DocCalloutBar from "@/components/sections/vehicleConsignment/DocCalloutBar";

export const metadata = {
  title: "Vehicle Consignment | IMC Rentals",
  description:
    "Sell your luxury or exotic vehicle with confidence. Our expert team handles the entire process, ensuring you get the best possible price.",
};

export default function VehicleConsignmentPage() {
  return (
    <main>
      <HeroSection
        heading="Vehicle Consignment Program"
        backgroundSrc="/images/vehicle-consignment-program/hero.webp"
      />
      <EarningAssetSection />
      <FullServiceSection />
      <HowItWorksSection />
      <AssetLegacySection />
      <OwnerRequirementsSection />
      <DocCalloutBar />
    </main>
  );
}
