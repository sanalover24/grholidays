import HeroSection from "./components/HeroSection";
import GuestStories from "./components/GuestStories";
import Destinations from "./components/Destinations";
import SignatureExperiences from "./components/SignatureExperiences";
import OurFleet from "./components/OurFleet";
import LuxuryHotels from "./components/LuxuryHotels";
import Blog from "./components/Blog";
import FinalCTA from "./components/FinalCTA";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <GuestStories />
      <Destinations />
      <SignatureExperiences />
      <OurFleet />
      <LuxuryHotels />
      <Blog />
      <FinalCTA />
    </main>
  );
}
