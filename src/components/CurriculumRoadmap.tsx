"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Flag,
  Layers,
  ArrowRight,
} from "lucide-react";
import { SEMESTER_ROADMAP } from "@/data/bimitData";
import { RevealText, ScrollReveal } from "./ScrollReveal";

interface CurriculumRoadmapProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
}

export default function CurriculumRoadmap({
  onOpenEnquiry,
}: CurriculumRoadmapProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SEMESTER_ROADMAP[activeIdx];

  return (
    <section
      id="curriculum"
      className="py-16 sm:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
                <Layers className="w-3.5 h-3.5" />
                2-Year BPUT MBA Blueprint
              </span>
              <RevealText
                text="Semester-by-Semester Curriculum & Labs"
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
              />
              <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
                Inspired by modern industry-first tech schools: inspect how each semester builds
                from management foundations and IT labs to internships and final placement.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenEnquiry("MBA Syllabus & Curriculum Brochure")}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold text-sm px-5 py-3 transition-colors self-start cursor-pointer"
            >
              Request Full Syllabus
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>

        {/* Interactive Semester Selector Tabs */}
        <ScrollReveal delay={0.06}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {SEMESTER_ROADMAP.map((sem, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={sem.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#0b1f47] border-blue-900 text-white shadow-lg"
                      : "bg-slate-50 hover:bg-blue-50/70 border-slate-200 text-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        active
                          ? "bg-amber-400 text-slate-950"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {sem.semester}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        active ? "text-sky-300" : "text-slate-400"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="text-sm sm:text-base font-extrabold mt-2.5 leading-snug">
                    {sem.theme}
                  </div>
                  <div
                    className={`text-xs mt-1 line-clamp-1 ${
                      active ? "text-sky-200" : "text-slate-500"
                    }`}
                  >
                    {sem.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Detail Console */}
          <div className="rounded-3xl bg-gradient-to-br from-[#081633] via-[#0e2350] to-[#132f6b] text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-blue-900/70 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Overview */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-amber-300">
                    <Flag className="w-3.5 h-3.5" />
                    {current.semester} · {current.theme}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                    {current.title}
                  </h3>

                  <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed">
                    {current.summary}
                  </p>

                  <div className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                        Key Semester Outcome
                      </div>
                      <div className="text-sm sm:text-base font-extrabold text-amber-300 mt-0.5">
                        {current.milestone}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(`MBA ${current.semester}`)}
                      className="shrink-0 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>

                {/* Right Two Columns: Core Subjects & Practical Labs */}
                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/8 border border-white/15 p-5 space-y-3.5">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                      <BookOpen className="w-4 h-4" />
                      Core Academic Modules
                    </div>
                    <ul className="space-y-2.5">
                      {current.coreSubjects.map((subj) => (
                        <li
                          key={subj}
                          className="flex items-start gap-2.5 text-sm text-slate-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white/8 border border-white/15 p-5 space-y-3.5">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                      <FlaskConical className="w-4 h-4" />
                      Labs & Industry Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {current.practicalOutputs.map((lab) => (
                        <li
                          key={lab}
                          className="flex items-start gap-2.5 text-sm text-slate-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{lab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
