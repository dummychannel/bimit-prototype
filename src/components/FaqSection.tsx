"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, PhoneCall } from "lucide-react";
import { FAQ_ITEMS, INSTITUTE_INFO } from "@/data/bimitData";
import { RevealText, ScrollReveal } from "./ScrollReveal";

interface FaqSectionProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
}

export default function FaqSection({ onOpenEnquiry }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              Admissions & Campus FAQ
            </span>
            <RevealText
              text="Frequently Asked Questions"
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            />
            <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
              Quick answers on OJEE choice code `BIM`, BPUT recognition, hostels, and placements.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen
                      ? "bg-[#f5f8ff] border-blue-300 shadow-xs"
                      : "bg-slate-50/70 border-slate-200 hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-700 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-8 rounded-2xl bg-[#0b1f47] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold">
                  Still have questions about OJEE Counseling or Campus Life?
                </div>
                <div className="text-xs text-sky-200 mt-0.5">
                  Call {INSTITUTE_INFO.phone} or book a direct callback from BIMIT Admissions Desk.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenEnquiry("Admissions Callback Request")}
              className="shrink-0 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-3 transition-colors cursor-pointer"
            >
              Book Free Counseling Call
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
