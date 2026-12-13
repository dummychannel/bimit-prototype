"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import { Award, Building2, CheckCircle2, ShieldCheck } from "lucide-react";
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
import FloatingActions from "@/components/FloatingActions";
import { ScrollProgressBar, ScrollReveal } from "@/components/ScrollReveal";

const EnquiryModal = dynamic(() => import("@/components/EnquiryModal"), {
  ssr: false,
});
const CampusTourModal = dynamic(() => import("@/components/CampusTourModal"), {
  ssr: false,
});

const TRUST_STRIP = [
  { label: "AICTE Approved", sub: "All India Council for Technical Education", Icon: ShieldCheck },
  { label: "BPUT Affiliated", sub: "Biju Patnaik University of Technology", Icon: Award },
  { label: "OJEE Code: BIM", sub: "State & National Entrance Counseling", Icon: CheckCircle2 },
  { label: "Est. 1995 · 30+ Yrs", sub: "Mancheswar Industrial Estate, BBSR", Icon: Building2 },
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
            aria-label="Institutional recognitions"
            className="bg-[#eff5ff] border-y border-blue-200/80 py-6 sm:py-7"
          >
            <ScrollReveal>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {TRUST_STRIP.map(({ label, sub, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-2xl bg-white border border-blue-200/70 px-4 py-3.5 shadow-xs"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                        {label}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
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

        {enquiryOpen && (
          <EnquiryModal
            isOpen={enquiryOpen}
            onClose={() => setEnquiryOpen(false)}
            initialProgram={preselectedProgram}
          />
        )}

        {tourOpen && (
          <CampusTourModal
            isOpen={tourOpen}
            onClose={() => setTourOpen(false)}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}
      </div>
    </MotionConfig>
  );
}
