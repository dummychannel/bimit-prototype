"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { BENCHMARK_STATS, WORLD_TABS } from "@/data/bimitData";
import { ScrollReveal } from "./ScrollReveal";

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {isInView ? display : value}
      {suffix}
    </span>
  );
}

export default function WorldTabsStats() {
  const [activeTabId, setActiveTabId] = useState(WORLD_TABS[0].id);
  const currentTab =
    WORLD_TABS.find((t) => t.id === activeTabId) ?? WORLD_TABS[0];

  return (
    <section id="about" className="relative bg-gradient-to-b from-[#eaf1ff] via-[#f5f8ff] to-white border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-12">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              The BIMIT Educational Model
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Built Around Head, Hand & Heart
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap justify-center gap-2.5 sm:gap-3 mb-8">
          {WORLD_TABS.map((tab, idx) => {
            const active = tab.id === activeTabId;
            const palette = [
              "bg-blue-700 text-white shadow-blue-700/20",
              "bg-amber-600 text-white shadow-amber-600/20",
              "bg-indigo-700 text-white shadow-indigo-700/20",
            ][idx];

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`rounded-xl px-5 py-3 text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? `${palette} shadow-md -translate-y-0.5`
                    : "bg-slate-100 hover:bg-blue-50 text-slate-700 border border-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="max-w-4xl mx-auto rounded-2xl bg-white border border-blue-200/80 shadow-md p-6 sm:p-8"
          >
            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-3">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {currentTab.headline}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {currentTab.body}
                </p>
              </div>
              <div className="md:col-span-5 space-y-2.5 bg-white rounded-xl p-4 border border-slate-200">
                {currentTab.points.map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </ScrollReveal>
      </div>

      {/* Crisp Royal Navy-Blue Benchmark Strip */}
      <div className="bg-gradient-to-r from-[#091b42] via-[#133273] to-[#1d4ed8] text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-center">
            {BENCHMARK_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`relative flex flex-col items-center text-center px-3 py-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm ${
                  i === BENCHMARK_STATS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 tracking-tight">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-xs sm:text-sm text-sky-100 font-medium mt-1">
                  {stat.label}
                </div>
                {i < BENCHMARK_STATS.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-sky-200/60 absolute -right-3 top-1/2 -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-sky-100/80 mt-5">
            *Representative institutional metrics reflecting BIMIT&apos;s legacy since 1995 and active corporate placement network.
          </p>
        </div>
      </div>
    </section>
  );
}
