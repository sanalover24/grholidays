import HeroSection from "./components/HeroSection";
import GuestStories from "./components/GuestStories";
import Destinations from "./components/Destinations";
import SignatureExperiences from "./components/SignatureExperiences";
import MeetOurDriver from "./components/MeetOurDriver";
import HomeTours from "./components/HomeTours";
import Blog from "./components/Blog";
import FinalCTA from "./components/FinalCTA";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MeetOurDriver />
      <HomeTours />
      <GuestStories />
      <Destinations />
      <SignatureExperiences />
      <Blog />
      <FinalCTA />
    </main>
  );
}
