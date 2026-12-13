"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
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
          <section
            aria-label="BIMIT values"
            className="relative bg-[#071229] py-6 sm:py-8 border-y border-white/10"
          >
            <VelocityMarquee
              items={MARQUEE_VALUES}
              className="font-display font-extrabold uppercase tracking-tight text-3xl sm:text-5xl lg:text-6xl text-white/90"
            />
            <VelocityMarquee
              items={[...MARQUEE_VALUES].reverse()}
              baseVelocity={1.6}
              className="mt-2 sm:mt-3 font-editorial italic text-xl sm:text-3xl text-sky-200/45"
            />
          </section>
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
