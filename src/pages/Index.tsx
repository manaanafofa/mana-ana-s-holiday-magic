import HeroSection from "@/components/HeroSection";
import FallingScorpions from "@/components/FallingScorpions";
import AnaPhotoBackground from "@/components/AnaPhotoBackground";
import Snowflakes from "@/components/Snowflakes";
import FloatingOrnaments from "@/components/FloatingOrnaments";
import ChristmasMusicPlayer from "@/components/ChristmasMusicPlayer";

const Index = () => {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <Snowflakes />
      <FloatingOrnaments />
      <HeroSection />
      <AnaPhotoBackground />
      <FallingScorpions />
      <ChristmasMusicPlayer />
    </main>
  );
};

export default Index;
