import BciDisclaimerModal from "@/components/BciDisclaimerModal";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InfiniteMarquee from "@/components/InfiniteMarquee";
import HomeSections from "@/components/HomeSections";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <BciDisclaimerModal />
      <Navbar />
      <main>
        <HeroSection />
        <InfiniteMarquee />
        <HomeSections />
      </main>
      <Footer />
    </>
  );
}