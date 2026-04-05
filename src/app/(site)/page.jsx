import HomeHeroSection from "@/components/sections/home/HomeHeroSection";
import HomeFeaturedFleetSection from "@/components/sections/home/HomeFeaturedFleetSection";
import HomeAboutSection from "@/components/sections/home/HomeAboutSection";
import HomeHowItWorksSection from "@/components/sections/home/HomeHowItWorksSection";
import HomeTailoredOccasionSection from "@/components/sections/home/HomeTailoredOccasionSection";
import HomeWhyChooseUsSection from "@/components/sections/home/HomeWhyChooseUsSection";
import HomeSignatureOfferingsSection from "@/components/sections/home/HomeSignatureOfferingsSection";

export const metadata = {
  title: "Indian Motor Club | IMC Rentals",
  description:
    "A signature collection of luxury and vintage automobiles curated precisely for your journey. Experience India's premier automotive lifestyle club.",
};

export default function HomePage() {
  return (
    <main>
      <HomeHeroSection />

      {/*
        pt-20 below is a spacer that clears the desktop booking bar, which
        overflows 50% of its height (~44 px) below the hero section.
        Remove / adjust this wrapper once subsequent sections are added —
        each new section should open with its own pt-20 sm:pt-24 equivalent.
      */}
      <div className="pt-20" />

      <HomeFeaturedFleetSection />

      <HomeAboutSection />

      <HomeHowItWorksSection />

      <HomeTailoredOccasionSection />

      <HomeWhyChooseUsSection />

      <HomeSignatureOfferingsSection />

    </main>
  );
}
