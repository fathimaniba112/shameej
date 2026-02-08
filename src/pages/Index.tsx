import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/proposal/LoadingScreen";
import HeroSection from "@/components/proposal/HeroSection";
import TimelineSection from "@/components/proposal/TimelineSection";
import WhyILoveYou from "@/components/proposal/WhyILoveYou";
import PhotoGallery from "@/components/proposal/PhotoGallery";
import LoveLetter from "@/components/proposal/LoveLetter";
import ProposalSection from "@/components/proposal/ProposalSection";
import FinalSection from "@/components/proposal/FinalSection";
import FloatingElements from "@/components/proposal/FloatingElements";
import MusicToggle from "@/components/proposal/MusicToggle";

const Index = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen bg-background overflow-x-hidden">
          <FloatingElements />
          <MusicToggle />

          <main>
            <HeroSection />
            <TimelineSection />
            <WhyILoveYou />
            <PhotoGallery />
            <LoveLetter />
            <ProposalSection />
            <FinalSection />
          </main>
        </div>
      )}
    </>
  );
};

export default Index;