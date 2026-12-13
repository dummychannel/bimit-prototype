"use client";

import { useState } from "react";
import { Quote, Sparkles } from "lucide-react";
import { BIMIT_PILLARS } from "@/data/bimitData";
import { Parallax, RevealText, ScrollReveal } from "./ScrollReveal";

export default function PhilosophyPillars() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePillar = BIMIT_PILLARS[selectedIdx];

  return (
    <section id="philosophy" className="bg-[#faf8f4]">
      {/* Upper Section: Authentic BIMIT Heritage & "Education for Life" Quote */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Director&apos;s Foreword & Founding Philosophy
          </span>
          <RevealText text="Education for Life — Building Character with Competence" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" />
        </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Structured Head, Heart & Hand Crest */}
          <Parallax distance={70} minWidth={1024} className="lg:col-span-5">
          <ScrollReveal>
            <div className="rounded-2xl bg-gradient-to-br from-blue-50/80 via-white to-sky-50 border border-blue-200/80 p-5 sm:p-7 shadow-xs">
              <div className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-4">
                Holistic BIMIT Pedagogy
              </div>

              <div className="space-y-3.5">
                {[
                  {
                    title: "HEAD — Intellectual Mastery",
                    desc: "BPUT-aligned management theory, quantitative finance, and modern IT systems fluency.",
                    badge: "01",
                    color: "bg-blue-700",
                  },
                  {
                    title: "HEART — Ethical & Spiritual Values",
                    desc: "Inspired by the teachings of Bhagawan Sri Sathya Sai Baba for compassionate leadership.",
                    badge: "02",
                    color: "bg-sky-600",
                  },
                  {
                    title: "HAND — Practical Corporate Execution",
                    desc: "Hands-on computer labs, corporate internships, and real-world problem solving.",
                    badge: "03",
                    color: "bg-amber-600",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl bg-white p-4 border border-slate-200 shadow-xs"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg ${item.color} text-white font-extrabold text-xs flex items-center justify-center shrink-0`}
                    >
                      {item.badge}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
          </Parallax>

          {/* Right: Editorial Quote & Welcome */}
          <Parallax distance={-40} minWidth={1024} className="lg:col-span-7">
          <ScrollReveal delay={0.1} className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#0f295c] text-white p-7 sm:p-8 shadow-lg relative overflow-hidden">
              <Quote className="w-10 h-10 text-sky-300/25 absolute top-5 right-6" />
              <p className="text-xs font-bold uppercase tracking-widest text-sky-300 mb-3">
                The Need of the Hour
              </p>
              <blockquote className="font-editorial text-lg sm:text-xl leading-relaxed text-sky-50 italic">
                &ldquo;Education without character, commerce without morality, politics without
                principles, science without humanity, religion without love, culture without unity,
                administration without justice, knowledge without application, and patriotism
                without sacrifice are not only useless but positively dangerous.&rdquo;
              </blockquote>
            </div>

            <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
              <p>
                <strong>BIMIT</strong> is an intellectual community thoughtfully blended with
                spiritualism and strong traditions. Drawing inspiration from the education, values,
                and culture propounded by <strong>Sri Sathya Sai Baba</strong>, the institute is
                committed to excellence both in academic rigor and in shaping ethical professionals.
              </p>
              <p>
                The synergy of a well-structured academic curriculum from{" "}
                <strong>Biju Patnaik University of Technology (BPUT)</strong> and BIMIT&apos;s
                disciplined, conducive campus environment adds a distinctive dimension to management
                education, employability, and quality of life.
              </p>
            </div>
          </ScrollReveal>
          </Parallax>
        </div>
      </div>

      {/* Lower Band: Deep Navy Interactive B-I-M-I-T Acronym Explorer */}
      <div className="bg-gradient-to-r from-[#091a3e] via-[#132f6b] to-[#1e3a8a] text-white py-14 sm:py-16 border-y border-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Our Core Identity
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Catalyzing Leadership Through the BIMIT Ethos
              </h3>
              <p className="text-sm text-sky-100/90 leading-relaxed">
                Select any pillar to explore how BIMIT integrates business rigor, moral integrity,
                modern IT fluency, industry immersion, and transformative service.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-5 gap-2 sm:gap-3.5">
                {BIMIT_PILLARS.map((pillar, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={`${pillar.letter}-${pillar.word}`}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-xl py-3 px-1.5 sm:p-4 text-center transition-all cursor-pointer ${
                        pillar.color
                      } ${
                        active
                          ? "ring-4 ring-amber-300 shadow-xl -translate-y-1 scale-[1.03]"
                          : "opacity-85 hover:opacity-100"
                      }`}
                    >
                      <div className="text-xl sm:text-4xl font-extrabold text-white">
                        {pillar.letter}
                      </div>
                      <div className="hidden sm:block text-[10px] sm:text-xs font-bold text-white/95 mt-1 leading-tight">
                        {pillar.word}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-md p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base sm:text-lg font-extrabold text-amber-300">
                    {activePillar.word}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-sky-100 border border-white/20">
                    {activePillar.subtitle}
                  </span>
                </div>
                <p className="text-sm text-sky-50 mt-2 leading-relaxed">
                  {activePillar.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
