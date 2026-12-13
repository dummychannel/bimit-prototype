"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WorldTabsStats from "@/components/WorldTabsStats";
import CareerPathExplorer from "@/components/CareerPathExplorer";
import WhyBimitSection from "@/components/WhyBimitSection";
import PlacementShowcase from "@/components/PlacementShowcase";
import PhilosophyPillars from "@/components/PhilosophyPillars";
import EventsAndCampusGrid from "@/components/EventsAndCampusGrid";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import CampusTourModal from "@/components/CampusTourModal";
import FloatingActions from "@/components/FloatingActions";
import { ScrollProgressBar } from "@/components/ScrollReveal";

export default function HomePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [preselectedProgram, setPreselectedProgram] = useState<string | undefined>();
  const [tourOpen, setTourOpen] = useState(false);

  const handleOpenEnquiry = (program?: string) => {
    setPreselectedProgram(program);
    setEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <ScrollProgressBar />

        <Navbar
          onOpenEnquiry={handleOpenEnquiry}
          onOpenTour={() => setTourOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onOpenEnquiry={handleOpenEnquiry}
            onOpenTour={() => setTourOpen(true)}
          />
          <WorldTabsStats />
          <CareerPathExplorer onOpenEnquiry={handleOpenEnquiry} />
          <WhyBimitSection />
          <PlacementShowcase />
          <PhilosophyPillars />
          <EventsAndCampusGrid
            onOpenTour={() => setTourOpen(true)}
            onOpenEnquiry={handleOpenEnquiry}
          />
        </main>

        <Footer
          onOpenEnquiry={handleOpenEnquiry}
          onOpenTour={() => setTourOpen(true)}
        />

        <FloatingActions onOpenEnquiry={handleOpenEnquiry} />

        <EnquiryModal
          isOpen={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          initialProgram={preselectedProgram}
        />

        <CampusTourModal
          isOpen={tourOpen}
          onClose={() => setTourOpen(false)}
          onOpenEnquiry={handleOpenEnquiry}
        />
      </div>
    </MotionConfig>
  );
}
