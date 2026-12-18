import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import WhoWeServe from "@/components/WhoWeServe";
import Difference from "@/components/Difference";
import GlobalOperations from "@/components/GlobalOperations";
import TradeExpertise from "@/components/TradeExpertise";
import Faqs from "@/components/Faqs";
import GlobalLogistics from "@/components/GlobalLogistics";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Header />
      <div className="relative w-full">
        <div className="h-fit overflow-hidden bg-black lg:sticky lg:top-0">
          <Hero />
        </div>
        <div className="relative z-40 w-full">
          <WhoWeAre />
          <WhoWeServe />
          <Difference />
          <GlobalOperations />
          <TradeExpertise />
          <Faqs />
          <GlobalLogistics />
          <Testimonial />
          <Contact />
        </div>
      </div>
      <FinalCta />
      <Footer />
    </main>
  );
}
