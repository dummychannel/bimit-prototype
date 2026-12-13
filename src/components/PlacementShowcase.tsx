"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Building, CheckCircle2, TrendingUp } from "lucide-react";
import { RECRUITERS } from "@/data/bimitData";
import { RevealText, ScrollReveal } from "./ScrollReveal";

const SECTORS = ["All", "BFSI", "IT & Tech", "FMCG & Telecom"] as const;

export default function PlacementShowcase() {
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("All");

  const filtered = useMemo(() => {
    if (sector === "All") return RECRUITERS;
    return RECRUITERS.filter((r) => r.sector === sector);
  }, [sector]);

  return (
    <section
      id="placements"
      className="py-16 sm:py-20 bg-gradient-to-br from-[#fffbeb] via-[#f8fafc] to-[#e9f2ff] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Corporate Relations & Placement Cell
            </p>
            <RevealText text="Placement Highlights & Top Recruiters" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1" />
          </div>

          <div className="flex flex-wrap gap-2">
            {SECTORS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSector(s)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  sector === s
                    ? "bg-blue-700 text-white shadow-xs"
                    : "bg-white hover:bg-blue-50 text-slate-700 border border-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Highlight Metrics Stack (Crisp Blue & Teal Palette) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-blue-800 text-white p-6 shadow-md flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                  Career Preparation
                </span>
                <TrendingUp className="w-5 h-5 text-sky-300" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-2">
                100% Assistance
              </div>
              <p className="text-xs text-sky-100 mt-1">
                Dedicated pre-placement talks, mock GD/PI & resume mentoring
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white p-6 shadow-md flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-100">
                  Recruiting Sectors
                </span>
                <Building className="w-5 h-5 text-amber-100" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-2">
                BFSI · IT · FMCG
              </div>
              <p className="text-xs text-amber-50 mt-1">
                Banking, consulting, telecom & consumer healthcare partners
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Alumni Footprint
                </span>
                <Briefcase className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-2 text-slate-900">
                30+ Cohorts
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Strong BIMIT alumni network mentoring graduating batches since 1995
              </p>
            </div>
          </div>

          {/* Right Recruiter Grid */}
          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 text-slate-900 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Prominent Recruiting Partners
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Includes heritage & contemporary corporate recruiters associated with BIMIT
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Active Placement Cell
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                <AnimatePresence mode="popLayout" initial={false}>
                  {filtered.map((recruiter, i) => (
                    <motion.div
                      layout
                      key={recruiter.name}
                      initial={{ opacity: 0, scale: 0.85, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.025 }}
                      className="group rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 hover:shadow-md transition-[background-color,border-color,box-shadow] p-4 flex flex-col items-center justify-center text-center min-h-[104px]"
                    >
                      <div
                        className="text-base sm:text-lg font-extrabold tracking-tight transition-transform group-hover:scale-105"
                        style={{ color: recruiter.accent }}
                      >
                        {recruiter.name}
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 mt-1.5">
                        {recruiter.tagline}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <span>
                Training includes aptitude drills, soft-skills finishing & corporate summer internships.
              </span>
              <a
                href="#programs"
                className="font-bold text-blue-700 hover:text-amber-600 transition-colors"
              >
                Explore MBA Specializations →
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
