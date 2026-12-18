import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FinalCta from "@/components/FinalCta";
import Difference from "@/components/Difference";
import AboutHero from "@/components/about-us/AboutHero";
import PurposeMission from "@/components/about-us/PurposeMission";
import JourneyTimeline from "@/components/about-us/JourneyTimeline";
import OperatingLocations from "@/components/about-us/OperatingLocations";
import WhyWorkWithUs from "@/components/about-us/WhyWorkWithUs";
import LeadershipTeam from "@/components/about-us/LeadershipTeam";

export const metadata: Metadata = {
  title: "About Us | 3QNEXTGEN",
};

export default function AboutUsPage() {
  return (
    <main>
      <Header />
      <div className="relative w-full">
        <div className="h-fit overflow-hidden bg-black lg:sticky lg:top-0">
          <AboutHero />
        </div>
        <div className="relative z-40 w-full">
          <PurposeMission />
          <Difference variant="about" />
          <JourneyTimeline />
          <OperatingLocations />
          <WhyWorkWithUs />
          <LeadershipTeam />
        </div>
      </div>
      <FinalCta />
      <Footer />
    </main>
  );
}
