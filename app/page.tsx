import Navbar from "@/components/Navbar";
import AnimatedMarqueeHero from "@/components/AnimatedMarqueeHero";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import StoryOfTuratea from "@/components/StoryOfTuratea";
import CulturalGallery from "@/components/CulturalGallery";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <AnimatedMarqueeHero />
        <FeaturedDestinations />
        <StoryOfTuratea />
        <CulturalGallery />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
