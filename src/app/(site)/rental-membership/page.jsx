import HeroSection from "@/components/ui/HeroSection";
import IntroSection from "@/components/sections/rentalMembership/IntroSection";
import MembershipTiersIntroSection from "@/components/sections/rentalMembership/MembershipTiersIntroSection";
import GoldMembershipSection from "@/components/sections/rentalMembership/GoldMembershipSection";
import DiamondMembershipSection from "@/components/sections/rentalMembership/DiamondMembershipSection";
import BlackMembershipSection from "@/components/sections/rentalMembership/BlackMembershipSection";
import WhyRentalMembershipSection from "@/components/sections/rentalMembership/WhyRentalMembershipSection";
import JoinRentalMembershipSection from "@/components/sections/rentalMembership/JoinRentalMembershipSection";

export const metadata = {
  title: "Rental Membership | IMC Rentals",
  description:
    "Join the Indian Motor Club Rental Membership for priority access to a world-class luxury fleet across India's major hubs.",
};

export default function RentalMembershipPage() {
  return (
    <main>
      <HeroSection
        heading="Rental Membership"
        backgroundSrc="/images/rental-membership/hero.webp"
      />
      <IntroSection />
      <MembershipTiersIntroSection />
      <GoldMembershipSection />
      <DiamondMembershipSection />
      <BlackMembershipSection />
      <WhyRentalMembershipSection />
      <JoinRentalMembershipSection />
    </main>
  );
}
