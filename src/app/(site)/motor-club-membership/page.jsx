import HeroSection from "@/components/ui/HeroSection";
import IntroSection from "@/components/sections/motorClubMembership/IntroSection";
import MembershipTiersIntro from "@/components/sections/motorClubMembership/MembershipTiersIntro";
import MembershipTiersDetail from "@/components/sections/motorClubMembership/MembershipTiersDetail";
import MemberAmenities from "@/components/sections/motorClubMembership/MemberAmenities";
import EventsExperiences from "@/components/sections/motorClubMembership/EventsExperiences";
import JoinTheClub from "@/components/sections/motorClubMembership/JoinTheClub";

export const metadata = {
  title: "Motor Club Membership | IMC Rentals",
  description:
    "Join India's premier luxury & exotic car motor club. Exclusive fleet access, curated events, and concierge services for those who demand the extraordinary.",
};

export default function MotorClubMembershipPage() {
  return (
    <main>
      <HeroSection
        heading="Motor Club Membership"
        backgroundSrc="/images/motor-club-membership/hero.webp"
      />
      <IntroSection />
      <MembershipTiersIntro />
      <MembershipTiersDetail />
      <MemberAmenities />
      <EventsExperiences />
      <JoinTheClub />
    </main>
  );
}