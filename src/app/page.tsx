"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WorldTabsStats from "@/components/WorldTabsStats";
import CareerPathExplorer from "@/components/CareerPathExplorer";
import WhyBimitSection from "@/components/WhyBimitSection";
import CurriculumRoadmap from "@/components/CurriculumRoadmap";
import PlacementShowcase from "@/components/PlacementShowcase";
import MentorshipAndAdmissions from "@/components/MentorshipAndAdmissions";
import PhilosophyPillars from "@/components/PhilosophyPillars";
import EventsAndCampusGrid from "@/components/EventsAndCampusGrid";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import CampusTourModal from "@/components/CampusTourModal";
import FloatingActions from "@/components/FloatingActions";
import { ScrollProgressBar, VelocityMarquee } from "@/components/ScrollReveal";

const MARQUEE_VALUES = [
  "Head",
  "Heart",
  "Hand",
  "Est. 1995",
  "AICTE Approved",
  "BPUT Affiliated",
  "Education for Life",
  "OJEE Code: BIM",
];

export default function HomePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [preselectedProgram, setPreselectedProgram] = useState<string | undefined>();
  const [tourOpen, setTourOpen] = useState(false);
  const lenis = useLenis();

  // Freeze the smooth-scrolled page behind any open modal
  useEffect(() => {
    if (!lenis) return;
    if (enquiryOpen || tourOpen) lenis.stop();
    else lenis.start();
  }, [lenis, enquiryOpen, tourOpen]);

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
          <CurriculumRoadmap onOpenEnquiry={handleOpenEnquiry} />
          <section
            aria-label="BIMIT values"
            className="relative bg-gradient-to-r from-[#132f6b] via-[#1d4ed8] to-[#132f6b] py-3.5 sm:py-4 border-y border-blue-800/70"
          >
            <VelocityMarquee
              items={MARQUEE_VALUES}
              baseVelocity={-1.8}
              className="font-display font-bold uppercase tracking-[0.14em] text-xs sm:text-sm lg:text-base text-sky-50"
            />
          </section>
          <WhyBimitSection />
          <PlacementShowcase />
          <MentorshipAndAdmissions onOpenEnquiry={handleOpenEnquiry} />
          <PhilosophyPillars />
          <EventsAndCampusGrid
            onOpenTour={() => setTourOpen(true)}
            onOpenEnquiry={handleOpenEnquiry}
          />
          <FaqSection onOpenEnquiry={handleOpenEnquiry} />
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
