"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  PlayCircle,
  GraduationCap,
  Award,
  CheckCircle2,
  Megaphone,
} from "lucide-react";
import dynamic from "next/dynamic";
import { ANNOUNCEMENTS, HERO_STEPS, INSTITUTE_INFO } from "@/data/bimitData";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

interface HeroSectionProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
  onOpenTour: () => void;
}

const STEP_GRADIENTS = [
  "from-blue-500 to-sky-500",
  "from-amber-500 to-amber-600",
  "from-indigo-500 to-blue-600",
];

export default function HeroSection({
  onOpenEnquiry,
  onOpenTour,
}: HeroSectionProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HERO_STEPS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentStep = HERO_STEPS[activeStep];

  // Scroll-linked parallax as the hero leaves the viewport
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const contentY = useTransform(progress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(progress, [0, 0.75], [1, 0]);
  const contentScale = useTransform(progress, [0, 1], [1, 0.94]);
  const cardY = useTransform(progress, [0, 1], [0, 90]);
  const canvasY = useTransform(progress, [0, 1], [0, 260]);
  const canvasScale = useTransform(progress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#071229] via-[#0e2148] to-[#172554] text-white"
    >
      {/* Subtle authoritative Navy & Gold radial atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(56,189,248,0.16),transparent_48%),radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.15),transparent_42%),radial-gradient(circle_at_65%_85%,rgba(37,99,235,0.16),transparent_45%)]"
      />

      {/* Full-Bleed Three.js 3D WebGL Animation */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
        style={reduce ? undefined : { y: canvasY, scale: canvasScale }}
      >
        <HeroCanvas activeStepIndex={activeStep} />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 origin-top max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-20"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Institute Identity & Main Call to Action */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/12 border border-white/20 backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-sm text-sky-100"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span className="font-semibold tracking-wide text-white">
                Est. {INSTITUTE_INFO.established} · JEE Code: {INSTITUTE_INFO.jeeCode}
              </span>
              <span className="text-white/40">|</span>
              <span className="text-sky-200">AICTE Approved · BPUT Affiliated</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.12] text-white"
            >
              Where{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">
                Management Rigor
              </span>{" "}
              Meets{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-200">
                Timeless Values
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-base sm:text-lg text-sky-100/90 max-w-2xl leading-relaxed"
            >
              <strong>{INSTITUTE_INFO.fullName} (BIMIT)</strong> combines BPUT&apos;s
              industry-aligned MBA curriculum, hands-on IT systems training, and holistic
              character education in the heart of Bhubaneswar.
            </motion.p>

            {/* Kinetic Animated Step Selector */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="pt-2 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {HERO_STEPS.map((item, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`group relative overflow-hidden rounded-xl px-4 py-2.5 text-left transition-all duration-300 border cursor-pointer ${
                        isActive
                          ? `bg-gradient-to-r ${STEP_GRADIENTS[idx]} border-white/45 shadow-lg shadow-blue-950/35 scale-[1.03]`
                          : "bg-white/10 hover:bg-white/16 border-white/20 text-sky-100"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-950/25 text-white">
                          {item.step}
                        </span>
                        <div>
                          <div className="text-sm sm:text-base font-extrabold tracking-wide text-white">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-sky-100/90 font-medium">
                            {item.sub}
                          </div>
                        </div>
                      </div>
                      {isActive && (
                        <motion.div
                          layoutId="heroRibbonGlow"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Animated Detail Panel */}
              <div className="min-h-[68px] rounded-xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                    <p className="text-sm text-sky-50 leading-relaxed">
                      <span className="font-bold text-sky-200">{currentStep.sub}: </span>
                      {currentStep.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Primary Royal Blue & White CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => onOpenEnquiry("MBA Full-Time (2 Years)")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-sky-50 text-[#0f295c] font-extrabold px-6 py-3.5 text-sm sm:text-base shadow-lg shadow-blue-950/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Apply / Enquire for MBA 2026
                <ArrowRight className="w-4 h-4 text-blue-700" />
              </button>

              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white font-semibold px-5 py-3.5 text-sm sm:text-base backdrop-blur-md transition-all"
              >
                <GraduationCap className="w-4 h-4 text-sky-200" />
                Explore Specializations
              </a>

              <button
                type="button"
                onClick={onOpenTour}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-transparent hover:bg-white/12 border border-white/20 text-sky-100 font-medium px-4 py-3.5 text-sm transition-all cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-amber-300" />
                Campus Tour
              </button>
            </motion.div>
          </div>

          {/* Right Column: Frosted Sapphire Glass Snapshot Card */}
          <motion.div className="lg:col-span-5" style={reduce ? undefined : { y: cardY }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative rounded-2xl bg-slate-950/60 border border-white/15 backdrop-blur-xl p-4 sm:p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-sky-300 font-bold">
                    2026–28 Academic Session
                  </p>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    BIMIT Admissions Snapshot
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  OJEE Active
                </span>
              </div>

              <div className="space-y-2.5">
                {HERO_STEPS.map((step, idx) => {
                  const active = idx === activeStep;
                  return (
                    <motion.div
                      key={step.id}
                      animate={{
                        x: active ? 6 : 0,
                        opacity: active ? 1 : 0.78,
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      onClick={() => setActiveStep(idx)}
                      className={`cursor-pointer rounded-xl p-3.5 border transition-colors ${
                        active
                          ? "bg-white/16 border-sky-300/50 shadow-md"
                          : "bg-white/6 border-white/12 hover:bg-white/12"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-lg bg-gradient-to-br ${STEP_GRADIENTS[idx]} flex items-center justify-center font-extrabold text-xs text-white shadow`}
                          >
                            {step.step}
                          </span>
                          <div>
                            <div className="text-sm font-extrabold tracking-wide text-white">
                              {step.label}
                            </div>
                            <div className="text-xs text-sky-100/85">{step.sub}</div>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform ${
                            active ? "text-amber-300 translate-x-0.5" : "text-sky-200/70"
                          }`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-sky-200 font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    OJEE Choice Code
                  </div>
                  <div className="text-xl font-extrabold text-white mt-1">BIM</div>
                  <div className="text-[11px] text-sky-100/80">Mancheswar, Bhubaneswar</div>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-amber-200 font-semibold">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Flagship Degree
                  </div>
                  <div className="text-xl font-extrabold text-white mt-1">2-Yr MBA</div>
                  <div className="text-[11px] text-sky-100/80">Finance · Mktg · HR · IT</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Smooth Continuous Announcements Ticker */}
      <div className="relative z-10 bg-slate-950/80 border-t border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 py-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-sky-400 text-slate-950 font-extrabold text-xs px-2.5 py-1 shrink-0 uppercase tracking-wider">
            <Megaphone className="w-3.5 h-3.5" />
            Updates
          </div>
          <div className="overflow-hidden flex-1">
            <div className="animate-ticker gap-12 text-xs sm:text-sm text-sky-100 font-medium">
              {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((msg, i) => (
                <span key={i} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                  {msg}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
