"use client";

import { ArrowRight, Building2, Compass, HeartHandshake } from "lucide-react";
import { WHY_BIMIT_CARDS } from "@/data/bimitData";
import { Parallax, RevealText, ScrollReveal } from "./ScrollReveal";

const CARD_ICONS = [Building2, Compass, HeartHandshake];
const CARD_GRADIENTS = [
  "from-[#132b5e] via-[#1a3a7c] to-[#1e40af]",
  "from-[#0f3554] via-[#134c75] to-[#0369a1]",
  "from-[#1b284d] via-[#273869] to-[#312e81]",
];

export default function WhyBimitSection() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#08132b] via-[#0e1f44] to-[#0b1836] text-white border-y border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
              Institutional Advantage
            </p>
            <RevealText text="Why Choose BIMIT?" className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight" />
            <p className="text-sky-100/80 mt-2.5 text-sm sm:text-base">
              Authentic academic substance, disciplined mentorship, and corporate readiness—clear,
              transparent, and student-first.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {WHY_BIMIT_CARDS.map((card, idx) => {
            const Icon = CARD_ICONS[idx];
            return (
              <Parallax key={card.title} distance={idx === 1 ? 110 : 40} minWidth={768} className="h-full">
              <ScrollReveal delay={idx * 0.08} className="h-full">
                <div
                  className={`h-full group relative overflow-hidden rounded-2xl bg-gradient-to-br ${CARD_GRADIENTS[idx]} border border-white/15 p-6 sm:p-7 shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-white/8 blur-xl group-hover:scale-125 transition-transform duration-500"
                  />
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-amber-400/15 border border-amber-300/35 px-3 py-1 text-[11px] font-bold text-amber-200">
                        {card.badge}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white/12 border border-white/15 flex items-center justify-center text-sky-200 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs font-semibold text-sky-200 mt-1">
                        {card.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-200/90 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative z-10 pt-6">
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-amber-300 text-[#0b1b3b] font-extrabold text-xs sm:text-sm px-4 py-2.5 transition-colors"
                    >
                      {card.cta}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
              </Parallax>
            );
          })}
        </div>
      </div>
    </section>
  );
}
