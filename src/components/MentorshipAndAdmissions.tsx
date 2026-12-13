"use client";

import {
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import {
  ADMISSION_STEPS,
  INSTITUTE_INFO,
  MENTORSHIP_PILLARS,
} from "@/data/bimitData";
import { Parallax, RevealText, ScrollReveal } from "./ScrollReveal";

interface MentorshipAndAdmissionsProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
}

const MENTOR_ICONS = [GraduationCap, Users, UserCheck];

export default function MentorshipAndAdmissions({
  onOpenEnquiry,
}: MentorshipAndAdmissionsProps) {
  return (
    <section
      id="admissions"
      className="py-16 sm:py-20 bg-gradient-to-br from-[#071229] via-[#0d1f47] to-[#132b5e] text-white border-y border-blue-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Faculty & Industry Mentorship Ecosystem */}
        <div>
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 bg-white/10 border border-white/15 px-3 py-1 rounded-full mb-3">
                <Users className="w-3.5 h-3.5" />
                Faculty & Career Coaching
              </span>
              <RevealText
                text="Learn From Scholars, Practitioners & Placement Coaches"
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
              />
              <p className="text-sky-100/85 mt-2.5 text-sm sm:text-base">
                Combining BPUT academic mentorship with corporate practitioners and 1:1 interview
                coaching throughout all four semesters.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {MENTORSHIP_PILLARS.map((item, idx) => {
              const Icon = MENTOR_ICONS[idx];
              return (
                <Parallax
                  key={item.role}
                  distance={idx === 1 ? 65 : 25}
                  minWidth={768}
                  className="h-full"
                >
                  <ScrollReveal delay={idx * 0.08} className="h-full">
                    <div className="h-full rounded-2xl bg-white/8 border border-white/15 backdrop-blur-md p-6 flex flex-col justify-between space-y-4 hover:bg-white/12 transition-colors">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/35">
                            {item.tag}
                          </span>
                          <div className="w-10 h-10 rounded-xl bg-blue-600/40 border border-sky-300/25 flex items-center justify-center text-sky-200">
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>
                        <h3 className="text-xl font-extrabold text-white">
                          {item.role}
                        </h3>
                        <p className="text-xs font-bold text-sky-300">
                          {item.highlight}
                        </p>
                        <p className="text-sm text-slate-200/90 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <ul className="space-y-2 border-t border-white/10 pt-3">
                        {item.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-center gap-2 text-xs text-sky-100"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                </Parallax>
              );
            })}
          </div>
        </div>

        {/* Part 2: 4-Step OJEE / MBA Admissions Process (SST & NST inspired conversion funnel) */}
        <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-10 shadow-2xl border border-blue-100">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
                  <Award className="w-3.5 h-3.5" />
                  Admissions Process · JEE Code: {INSTITUTE_INFO.jeeCode}
                </div>
                <RevealText
                  text="4-Step Path to Join BIMIT MBA 2026–28"
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
                />
                <p className="text-sm sm:text-base text-slate-600 mt-2">
                  Transparent OJEE & national-test admissions with dedicated document,
                  scholarship, and education-loan guidance.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenEnquiry("OJEE Choice Code BIM Counseling")}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-6 py-3.5 shadow-md transition-colors cursor-pointer"
              >
                Start OJEE Counseling
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ADMISSION_STEPS.map((st, idx) => (
              <ScrollReveal key={st.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between space-y-3 hover:border-blue-300 hover:shadow-md transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#0b1f47] text-amber-300 font-extrabold text-sm flex items-center justify-center">
                        {st.step}
                      </span>
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                        {st.subtitle}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      {st.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {st.detail}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-50 via-sky-50 to-amber-50 border border-blue-200/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-700">
                <strong className="text-slate-900">Eligibility & Financial Aid:</strong>{" "}
                Graduates (10+2+3/4) with min. 50% marks (45% for reserved categories) & valid
                OJEE/MAT/CAT/XAT score. Education loan & scholarship desk available.
              </div>
            </div>
            <span className="shrink-0 text-xs font-extrabold text-blue-800 whitespace-nowrap">
              Helpline: {INSTITUTE_INFO.phone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
