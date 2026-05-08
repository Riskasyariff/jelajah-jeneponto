import Navbar from "@/components/Navbar";
import AnimatedMarqueeHero from "@/components/AnimatedMarqueeHero";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import StoryOfTuratea from "@/components/StoryOfTuratea";
import CulturalGallery from "@/components/CulturalGallery";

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

      </main>
      <Footer />
    </>
  );
}
